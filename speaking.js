(() => {
    const form = document.getElementById('pronunciation-form');
    const queryInput = document.getElementById('pronunciation-query');
    const status = document.getElementById('pronunciation-status');
    const result = document.getElementById('pronunciation-result');
    const speech = window.speechSynthesis;
    const cache = new Map();
    const recordingCache = new Map();
    const generatedAudio = new Map();
    let activeSearch;
    let utterance;
    let phoneticEnginePromise;
    let voiceWorker;
    let pendingVoice;
    let audioContext;
    let playingSource;
    let playback = 0;

    function loadPhoneticEngine() {
        phoneticEnginePromise ??= import('https://cdn.jsdelivr.net/npm/@spelling-creator/spellophone@0.2.1/dist/browser.js')
            .then(sdk => sdk.createEspeak({
                cdn: 'jsdelivr',
                wasmUrl: 'https://cdn.jsdelivr.net/npm/@spelling-creator/spellophone@0.2.1/wasm/espeak-ng.wasm'
            }))
            .catch(error => {
                phoneticEnginePromise = null;
                throw error;
            });
        return phoneticEnginePromise;
    }

    function rejectVoice(error) {
        if (!pendingVoice) return;
        const request = pendingVoice;
        pendingVoice = null;
        clearTimeout(request.timeout);
        request.reject(error);
    }

    function ensureVoiceWorker() {
        if (voiceWorker) return voiceWorker;
        const worker = new Worker(new URL('./speaking-voice.js?v=2', document.baseURI), { type: 'module' });
        worker.addEventListener('message', ({ data }) => {
            if (!pendingVoice || pendingVoice.id !== data.id) return;
            if (Number.isFinite(data.progress)) {
                pendingVoice.onProgress(data.progress);
                return;
            }
            if (data.failed) {
                rejectVoice(new Error('La voz natural no está disponible.'));
                return;
            }
            const request = pendingVoice;
            pendingVoice = null;
            clearTimeout(request.timeout);
            request.resolve(data);
        });
        worker.addEventListener('error', () => {
            worker.terminate();
            voiceWorker = null;
            rejectVoice(new Error('No se pudo cargar la voz generada.'));
        });
        voiceWorker = worker;
        return worker;
    }

    function deviceVoices(language) {
        return (speech?.getVoices() ?? []).filter(voice => voice.lang.replace('_', '-').toLowerCase() === language.toLowerCase());
    }

    function naturalDeviceVoice(voices) {
        const natural = voices.filter(voice => /natural|enhanced|premium|neural|siri|google/i.test(voice.name));
        return natural.find(voice => voice.localService) ?? natural[0];
    }

    function prepareVoice() {
        if (voiceWorker || ['en-US', 'en-GB'].every(language => naturalDeviceVoice(deviceVoices(language)))) return;
        try {
            ensureVoiceWorker().postMessage({ prepare: true });
        } catch {
            // Playback can still try the available device voice.
        }
    }

    function generateVoice(id, text, language, speed, onProgress) {
        const worker = ensureVoiceWorker();
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                worker.terminate();
                voiceWorker = null;
                rejectVoice(new Error('La descarga de la voz tardó demasiado.'));
            }, 75000);
            pendingVoice = { id, resolve, reject, timeout, onProgress };
            worker.postMessage({ id, text, language, speed });
        });
    }

    function element(tag, classes, content) {
        const node = document.createElement(tag);
        node.className = classes;
        if (content) node.textContent = content;
        return node;
    }

    function englishRecordings(markup) {
        const template = document.createElement('template');
        template.innerHTML = markup;
        const heading = template.content.querySelector('#English');
        const sectionStart = heading?.closest('.mw-heading2') ?? heading?.closest('h2');
        const clips = new Map();
        for (let section = sectionStart?.nextElementSibling; section && !section.matches('.mw-heading2, h2'); section = section.nextElementSibling) {
            for (const media of section.querySelectorAll('audio[data-mwprovider="wikimediacommons"]')) {
                const name = media.dataset.mwtitle;
                const location = media.querySelector('source[type="audio/mpeg"], source[src]')?.getAttribute('src');
                if (!name || !location || /(?:\btts\b|synthe[st]|computer.generated)/i.test(name)) continue;
                const url = new URL(location, 'https://en.wiktionary.org');
                if (url.protocol !== 'https:' || url.hostname !== 'upload.wikimedia.org') continue;
                const accent = /^en[-_](us|uk|gb|au|ca)[-_]/i.exec(name)?.[1]?.toLowerCase();
                const labels = { us: 'EE. UU.', uk: 'Reino Unido', gb: 'Reino Unido', au: 'Australia', ca: 'Canadá' };
                clips.set(name, { url: url.href, name, accent: labels[accent] });
                if (clips.size === 4) return [...clips.values()];
            }
        }
        return [...clips.values()];
    }

    async function lookupRecordings(term, signal) {
        if (recordingCache.has(term)) return recordingCache.get(term);
        const url = new URL('https://en.wiktionary.org/w/api.php');
        url.search = new URLSearchParams({
            action: 'parse', page: term, prop: 'text', redirects: '1', format: 'json', formatversion: '2', origin: '*'
        });
        const response = await fetch(url, {
            credentials: 'omit',
            signal: AbortSignal.any([signal, AbortSignal.timeout(6000)]),
            referrerPolicy: 'no-referrer'
        });
        if (!response.ok) throw new Error('No se pudo consultar Wiktionary.');
        const result = await response.json();
        if (result.error && result.error.code !== 'missingtitle') throw new Error('Error de Wiktionary.');
        const recordings = englishRecordings(result.parse?.text ?? '');
        if (recordingCache.size >= 64) recordingCache.delete(recordingCache.keys().next().value);
        recordingCache.set(term, recordings);
        return recordings;
    }

    async function lookup(word, signal) {
        if (cache.has(word)) return cache.get(word);
        const requestSignal = AbortSignal.any([signal, AbortSignal.timeout(6500)]);
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, {
            signal: requestSignal,
            referrerPolicy: 'no-referrer'
        });
        if (response.status === 404) return [];
        if (!response.ok) throw new Error('Error de diccionario');
        const entries = await response.json();
        const pronunciations = new Set();
        for (const entry of entries) {
            for (const variant of entry.phonetics ?? []) {
                const ipa = variant.text?.trim() ?? '';
                if (ipa) pronunciations.add(ipa);
            }
            const ipa = entry.phonetic?.trim();
            if (ipa) pronunciations.add(ipa);
        }
        const variants = [...pronunciations];
        cache.set(word, variants);
        return variants;
    }

    function stopGeneratedAudio() {
        playback++;
        rejectVoice(new DOMException('Reproducción cancelada', 'AbortError'));
        playingSource?.stop();
        playingSource = null;
        speech?.cancel();
        utterance = null;
    }

    function stopAudio() {
        stopGeneratedAudio();
        result.querySelectorAll('audio').forEach(player => player.pause());
    }

    function voiceControls(text) {
        const panel = element('div', 'space-y-2');
        const controls = element('div', 'flex flex-wrap items-center gap-2');
        const accent = element('select', 'rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-white');
        accent.setAttribute('aria-label', 'Acento de la voz');
        accent.add(new Option('Inglés de EE. UU.', 'en-US'));
        accent.add(new Option('Inglés británico', 'en-GB'));
        const feedback = element('p', 'empty:hidden text-sm text-slate-600 dark:text-slate-300');
        feedback.setAttribute('role', 'status');

        async function playVoice(rate) {
            stopAudio();
            const request = playback;
            const language = accent.value;
            const voices = deviceVoices(language);
            const enhanced = naturalDeviceVoice(voices);
            feedback.textContent = '';

            // Begin resuming audio during the click, before waiting for the voice model.
            const resumeAudio = (async () => {
                audioContext ??= new AudioContext();
                await audioContext.resume();
            })();
            resumeAudio.catch(() => {});

            function playDeviceVoice(voice, onError) {
                const current = new SpeechSynthesisUtterance(text);
                current.voice = voice;
                current.lang = language;
                current.rate = rate;
                current.onstart = () => {
                    if (request === playback) feedback.textContent = 'Reproduciendo voz generada.';
                };
                current.onend = () => {
                    if (request === playback) feedback.textContent = 'Audio listo para repetir.';
                };
                current.onerror = event => {
                    if (utterance === current && !['canceled', 'interrupted'].includes(event.error)) onError();
                };
                utterance = current;
                speech.speak(current);
            }

            async function playNaturalAudio() {
                if (request !== playback) return;
                try {
                    await resumeAudio;
                    if (request !== playback) return;
                    const key = JSON.stringify([text, language, rate]);
                    let buffer = generatedAudio.get(key);
                    if (!buffer) {
                        feedback.textContent = 'Preparando la voz generada…';
                        const { samples, sampleRate } = await generateVoice(request, text, language, rate, progress => {
                            feedback.textContent = progress < 100
                                ? `Descargando la voz generada… ${progress} %`
                                : 'Preparando la voz generada…';
                        });
                        if (request !== playback) return;
                        buffer = audioContext.createBuffer(1, samples.length, sampleRate);
                        buffer.copyToChannel(samples, 0);
                        if (generatedAudio.size >= 16) generatedAudio.delete(generatedAudio.keys().next().value);
                        generatedAudio.set(key, buffer);
                    }
                    const source = audioContext.createBufferSource();
                    source.buffer = buffer;
                    source.connect(audioContext.destination);
                    playingSource = source;
                    source.onended = () => {
                        if (playingSource !== source) return;
                        playingSource = null;
                        feedback.textContent = 'Audio listo para repetir.';
                    };
                    source.start();
                    feedback.textContent = 'Reproduciendo voz generada.';
                } catch {
                    if (request !== playback) return;
                    feedback.textContent = 'No se pudo cargar la voz generada. Vuelve a intentarlo.';
                }
            }

            if (enhanced && typeof SpeechSynthesisUtterance === 'function') {
                playDeviceVoice(enhanced, playNaturalAudio);
            } else {
                await playNaturalAudio();
            }
        }

        for (const [caption, rate] of [['Escuchar', 1.12], ['Escuchar despacio', 0.78]]) {
            const button = element('button', 'rounded-lg bg-violet-100 px-3 py-2 text-sm font-bold text-violet-900 hover:bg-violet-200 dark:bg-violet-950 dark:text-violet-200', caption);
            button.type = 'button';
            button.addEventListener('click', () => playVoice(rate));
            controls.append(button);
        }
        controls.prepend(accent);
        panel.append(controls, feedback);
        return panel;
    }

    function appendRecording(panel, label, recording, onError) {
        const row = element('div', 'space-y-1');
        const title = recording.accent ? label + ' · ' + recording.accent : label;
        const player = element('audio', 'w-full max-w-sm');
        player.controls = true;
        player.preload = 'metadata';
        player.setAttribute('aria-label', 'Grabación humana · ' + title);
        const source = element('a', 'text-xs text-slate-600 underline dark:text-slate-300', 'Fuente y licencia');
        source.href = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(recording.name);
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        player.addEventListener('error', () => {
            row.remove();
            onError();
        }, { once: true });
        player.addEventListener('play', () => {
            result.querySelectorAll('audio').forEach(other => {
                if (other !== player) other.pause();
            });
            stopGeneratedAudio();
        });
        const caption = element('p', 'text-sm font-bold text-slate-800 dark:text-slate-100', title);
        row.append(caption, player, source);
        panel.append(row);
        player.src = recording.url;
    }

    async function showRecordings(panel, message, text, words, signal) {
        let groups;
        try {
            const exact = words.join(' ');
            const clips = await lookupRecordings(exact, signal);
            groups = [{ label: text, clips }];
            if (!clips.length && words.length > 1) {
                const distinct = [...new Set(words)];
                groups = await Promise.all(distinct.map(async word => ({
                    label: word,
                    clips: await lookupRecordings(word, signal).catch(() => [])
                })));
            }
        } catch {
            if (!signal.aborted) message.textContent = 'No se pudieron consultar las grabaciones. Puedes usar la voz generada.';
            return;
        }
        if (signal.aborted) return;
        const updateMessage = () => {
            message.textContent = panel.querySelector('audio') ? '' : 'No hay una grabación humana disponible. Puedes usar la voz generada.';
        };
        for (const { label, clips } of groups) {
            for (const clip of clips) appendRecording(panel, label, clip, updateMessage);
        }
        updateMessage();
    }

    function renderDictionary(parts, forPhrase) {
        if (forPhrase) {
            result.append(element('p', 'text-sm text-slate-600 dark:text-slate-300', 'Transcripción de cada palabra por separado.'));
        }

        for (const { word, variants } of parts) {
            const row = element('div', 'space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800');
            if (forPhrase) {
                const heading = element('h3', 'font-bold text-slate-900 dark:text-white', word);
                heading.lang = 'en';
                row.append(heading);
            }
            const phoneticLine = element('p', 'text-lg font-semibold text-violet-800 dark:text-violet-200', variants.join(' · ') || 'Transcripción no disponible');
            if (!variants.length) phoneticLine.dataset.approximation = word;
            row.append(phoneticLine);
            result.append(row);
        }
    }

    form.addEventListener('submit', async event => {
        event.preventDefault();
        const text = queryInput.value.trim().replace(/\s+/g, ' ');
        activeSearch?.abort();
        stopAudio();
        result.replaceChildren();
        const words = text.toLowerCase().replace(/’/g, "'").match(/[a-z]+(?:['-][a-z]+)*/g) ?? [];
        if (words.length === 0 || words.length > 8 || /[^a-z\s'’.,!?;:-]/i.test(text)) {
            status.textContent = 'Escribe una palabra o una frase en inglés de hasta ocho palabras.';
            return;
        }

        const search = new AbortController();
        activeSearch = search;
        const title = element('h2', 'text-xl font-bold text-slate-900 dark:text-white', text);
        title.lang = 'en';
        const recordings = element('section', 'space-y-2');
        recordings.append(element('h3', 'font-bold text-slate-900 dark:text-slate-100', 'Grabaciones humanas'));
        const message = element('p', 'empty:hidden text-sm text-slate-600 dark:text-slate-300', 'Buscando grabaciones humanas…');
        message.setAttribute('role', 'status');
        recordings.append(message);
        const generated = element('details', 'space-y-2');
        generated.append(element('summary', 'cursor-pointer font-bold text-violet-800 dark:text-violet-200', 'Voz generada'), voiceControls(text));
        generated.addEventListener('toggle', () => { if (generated.open) prepareVoice(); });
        result.append(title, recordings, generated);
        showRecordings(recordings, message, text, words, search.signal);
        status.textContent = 'Buscando la pronunciación…';

        let failed = false;
        const parts = await Promise.all(Array.from(new Set(words), async word => {
            try {
                return { word, variants: await lookup(word, search.signal) };
            } catch {
                failed = true;
                return { word, variants: [] };
            }
        }));
        if (search.signal.aborted) return;

        status.textContent = failed ? 'No se pudo consultar todo el diccionario.' : '';
        renderDictionary(parts, words.length > 1);

        const missing = parts.filter(part => !part.variants.length);
        if (missing.length) {
            try {
                const engine = await loadPhoneticEngine();
                if (search.signal.aborted) return;
                for (const part of missing) {
                    const ipa = engine.phonemes(part.word, { voice: 'en-us' }).trim();
                    if (!ipa) continue;
                    const line = Array.from(result.querySelectorAll('[data-approximation]'))
                        .find(node => node.dataset.approximation === part.word);
                    if (!line) continue;
                    line.textContent = `[${ipa}]`;
                    line.after(element('p', 'text-xs text-slate-600 dark:text-slate-300', 'AFI aproximado · Inglés de EE. UU.'));
                }
            } catch {
                // Keep the dictionary results and any available browser voice.
            }
        }
    });

    form.addEventListener('stop-pronunciation', stopAudio);
    window.addEventListener('pagehide', stopAudio);
})();

(() => {
    const form = document.getElementById('pronunciation-form');
    const queryInput = document.getElementById('pronunciation-query');
    const status = document.getElementById('pronunciation-status');
    const result = document.getElementById('pronunciation-result');
    const speech = window.speechSynthesis;
    const cache = new Map();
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
            rejectVoice(new Error('No se pudo cargar la voz natural.'));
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

    function audioUrl(value) {
        if (!value) return '';
        try {
            const url = new URL(value, 'https://api.dictionaryapi.dev');
            return url.protocol === 'https:' ? url.href : '';
        } catch {
            return '';
        }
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
        const pronunciations = new Map();
        for (const entry of entries) {
            for (const variant of entry.phonetics ?? []) {
                const ipa = variant.text?.trim() ?? '';
                const audio = audioUrl(variant.audio);
                if (ipa || audio) pronunciations.set(`${ipa}|${audio}`, { ipa, audio });
            }
            const ipa = entry.phonetic?.trim();
            if (ipa && !Array.from(pronunciations.values()).some(item => item.ipa === ipa)) {
                pronunciations.set(ipa, { ipa, audio: '' });
            }
        }
        const variants = Array.from(pronunciations.values())
            .filter((item, _, items) => item.audio || !items.some(other => other.audio && other.ipa === item.ipa));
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
        panel.append(element('p', 'text-xs font-bold text-slate-600 dark:text-slate-300', 'Voz natural'));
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

            function playDeviceVoice(voice, onError, fallback = false) {
                const current = new SpeechSynthesisUtterance(text);
                current.voice = voice;
                current.lang = language;
                current.rate = rate;
                current.onstart = () => {
                    if (request === playback) feedback.textContent = fallback
                        ? 'Reproduciendo con la voz del dispositivo.'
                        : 'Reproduciendo voz natural.';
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
                        feedback.textContent = 'Preparando la voz natural…';
                        const { samples, sampleRate } = await generateVoice(request, text, language, rate, progress => {
                            feedback.textContent = progress < 100
                                ? `Descargando la voz natural… ${progress} %`
                                : 'Preparando la voz natural…';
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
                    feedback.textContent = 'Reproduciendo voz natural.';
                } catch {
                    if (request !== playback) return;
                    const fallback = voices.find(voice => voice !== enhanced);
                    const showError = () => {
                        feedback.textContent = 'No se pudo cargar la voz. Vuelve a intentarlo o usa la grabación si está disponible.';
                    };
                    if (fallback && typeof SpeechSynthesisUtterance === 'function') {
                        playDeviceVoice(fallback, showError, true);
                    } else {
                        showError();
                    }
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

    function renderDictionary(parts, forPhrase) {
        if (forPhrase) {
            result.append(element('p', 'text-sm text-slate-600 dark:text-slate-300', 'Transcripción de cada palabra por separado.'));
        }

        const usedAudio = new Set();
        for (const { word, variants } of parts) {
            const row = element('div', 'space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800');
            if (forPhrase) {
                const heading = element('h3', 'font-bold text-slate-900 dark:text-white', word);
                heading.lang = 'en';
                row.append(heading);
            }
            const ipa = Array.from(new Set(variants.map(item => item.ipa).filter(Boolean)));
            const phoneticLine = element('p', 'text-lg font-semibold text-violet-800 dark:text-violet-200', ipa.join(' · ') || 'Transcripción no disponible');
            if (!ipa.length) phoneticLine.dataset.approximation = word;
            row.append(phoneticLine);

            for (const variant of variants) {
                if (!variant.audio || usedAudio.has(variant.audio)) continue;
                usedAudio.add(variant.audio);
                const player = element('audio', 'w-full max-w-sm');
                player.controls = true;
                player.preload = 'none';
                player.src = variant.audio;
                player.setAttribute('aria-label', `Grabación de ${word} ${variant.ipa}`.trim());
                if (variant.ipa && ipa.length > 1) {
                    row.append(element('p', 'text-sm text-slate-600 dark:text-slate-300', variant.ipa));
                }
                const audioError = element('p', 'empty:hidden text-sm text-slate-600 dark:text-slate-300');
                audioError.setAttribute('role', 'status');
                player.addEventListener('error', () => {
                    audioError.textContent = 'Esta grabación no se pudo cargar.';
                });
                player.addEventListener('play', () => {
                    result.querySelectorAll('audio').forEach(other => {
                        if (other !== player) other.pause();
                    });
                    stopGeneratedAudio();
                });
                row.append(player, audioError);
            }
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
        prepareVoice();
        const title = element('h2', 'text-xl font-bold text-slate-900 dark:text-white', text);
        title.lang = 'en';
        result.append(title, voiceControls(text));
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

        const missing = parts.filter(part => !part.variants.some(variant => variant.ipa));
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

    form.addEventListener('prepare-pronunciation', prepareVoice);
    form.addEventListener('stop-pronunciation', stopAudio);
    window.addEventListener('pagehide', stopAudio);
})();

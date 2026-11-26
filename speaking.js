(() => {
    const form = document.getElementById('pronunciation-form');
    const queryInput = document.getElementById('pronunciation-query');
    const status = document.getElementById('pronunciation-status');
    const result = document.getElementById('pronunciation-result');
    const speech = window.speechSynthesis;
    const cache = new Map();
    let activeSearch;
    let utterance;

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

    function stopAudio() {
        result.querySelectorAll('audio').forEach(player => player.pause());
        speech?.cancel();
        utterance = null;
    }

    function voiceControls(text, hasRecording) {
        const panel = element('div', 'space-y-2');
        const label = 'Voz del navegador';
        if (!speech || typeof SpeechSynthesisUtterance !== 'function') {
            if (!hasRecording) panel.textContent = 'El navegador no dispone de voz para leer este texto.';
            return panel;
        }
        panel.append(element('p', 'text-xs font-bold text-slate-600 dark:text-slate-300', label));
        const controls = element('div', 'flex flex-wrap items-center gap-2');
        const accent = element('select', 'rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-white');
        accent.setAttribute('aria-label', 'Acento de la voz');
        accent.add(new Option('Inglés de EE. UU.', 'en-US'));
        accent.add(new Option('Inglés británico', 'en-GB'));
        const feedback = element('p', 'empty:hidden text-sm text-slate-600 dark:text-slate-300');
        feedback.setAttribute('role', 'status');

        for (const [caption, rate] of [['Escuchar', 1], ['Escuchar despacio', 0.7]]) {
            const button = element('button', 'rounded-lg bg-violet-100 px-3 py-2 text-sm font-bold text-violet-900 hover:bg-violet-200 dark:bg-violet-950 dark:text-violet-200', caption);
            button.type = 'button';
            button.addEventListener('click', () => {
                stopAudio();
                feedback.textContent = '';
                const voices = speech.getVoices();
                const voice = voices.find(item => item.lang.toLowerCase() === accent.value.toLowerCase());
                if (voices.length && !voice) {
                    feedback.textContent = 'El navegador no ofrece una voz para este acento.';
                    return;
                }
                const current = new SpeechSynthesisUtterance(text);
                current.lang = accent.value;
                current.rate = rate;
                if (voice) current.voice = voice;
                current.onerror = event => {
                    if (utterance === current && !['canceled', 'interrupted'].includes(event.error)) {
                        feedback.textContent = 'No se pudo reproducir la voz en este dispositivo.';
                    }
                };
                utterance = current;
                speech.speak(current);
            });
            controls.append(button);
        }
        controls.prepend(accent);
        panel.append(controls, feedback);
        return panel;
    }

    function renderResult(text, parts, forPhrase) {
        const title = element('h2', 'text-xl font-bold text-slate-900 dark:text-white', text);
        title.lang = 'en';
        result.append(title);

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
            row.append(element('p', 'text-lg font-semibold text-violet-800 dark:text-violet-200', ipa.join(' · ') || 'Transcripción no disponible'));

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
                    speech?.cancel();
                });
                row.append(player, audioError);
            }
            result.append(row);
        }
        result.append(voiceControls(text, usedAudio.size > 0));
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

        status.textContent = failed ? 'No se pudo consultar todo el diccionario. Puedes volver a buscar o probar la voz del navegador.' : '';
        renderResult(text, parts, words.length > 1);
    });

    form.addEventListener('stop-pronunciation', stopAudio);
    window.addEventListener('pagehide', stopAudio);
})();

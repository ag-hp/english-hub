import { KokoroTTS } from 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';

const modelId = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const voices = { 'en-US': 'af_heart', 'en-GB': 'bf_emma' };
let model;
let latestRequest;
let queue = Promise.resolve();

function loadModel() {
    model ??= KokoroTTS.from_pretrained(modelId, {
        dtype: 'q8',
        device: 'wasm',
        progress_callback: progress => {
            if (progress.status === 'progress' && progress.file?.endsWith('.onnx')) {
                self.postMessage({ id: latestRequest, progress: Math.floor(progress.progress) });
            }
        }
    }).catch(error => {
        model = null;
        throw error;
    });
    return model;
}

self.addEventListener('message', ({ data: request }) => {
    if (request.prepare) {
        // Share the download and initialization with the first playback request.
        loadModel().catch(() => {});
        return;
    }
    latestRequest = request.id;
    queue = queue.then(async () => {
        if (request.id !== latestRequest) return;
        try {
            const engine = await loadModel();
            if (request.id !== latestRequest) return;
            const audio = await engine.generate(request.text, {
                voice: voices[request.language],
                speed: request.speed
            });
            if (request.id === latestRequest) {
                self.postMessage({
                    id: request.id,
                    samples: audio.audio,
                    sampleRate: audio.sampling_rate
                }, [audio.audio.buffer]);
            }
        } catch (error) {
            console.warn('No se pudo generar la voz de Speaking.', error);
            self.postMessage({ id: request.id, failed: true });
        }
    });
});

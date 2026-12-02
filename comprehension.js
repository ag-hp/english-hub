import { writingLevels } from './writing-topics.js?v=2';
import { tenseIssues } from './writing-review.js?v=2';
import { markComprehension } from './comprehension-questions.js';

const isListening = new URLSearchParams(location.search).get('skill') === 'listening';
const lessons = isListening
    ? (await import('./listening-lessons.js?v=2')).listeningLessons
    : (await import('./reading-lessons.js')).readingLessons;
const title = isListening ? 'Listening' : 'Reading';

const byId = id => document.getElementById(id);
const level = byId('skill-level');
const picker = byId('skill-lesson');
const audio = byId('lesson-audio');
const embed = byId('lesson-embed');
const speed = byId('audio-speed');
const transcript = byId('transcript');
const video = byId('lesson-video');
const videoPlayer = byId('lesson-video-player');
const form = byId('exercise');
const questions = byId('questions');
const finish = byId('finish');
const review = byId('review');
const drafts = new Map();
let selected;
let audioFailed = false;

function item(tag, text, classes = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = classes;
    return node;
}

function readAnswers() {
    const fields = new FormData(form);
    return selected.questions.map((_, index) => String(fields.get('answer-' + index) ?? '').trim());
}

function renderQuestion(question, index, answer) {
    const wrapper = item('li', '', 'question');
    const name = 'answer-' + index;
    const prompt = (index + 1) + '. ' + question.prompt;
    if (question.type === 'choice') {
        const fieldset = document.createElement('fieldset');
        fieldset.append(item('legend', prompt));
        question.options.forEach((option, value) => {
            const label = item('label', '', 'option');
            const control = document.createElement('input');
            control.type = 'radio';
            control.name = name;
            control.value = value;
            control.checked = String(value) === answer;
            label.append(control, document.createTextNode(option));
            fieldset.append(label);
        });
        wrapper.append(fieldset);
    } else {
        const label = item('label', prompt);
        const control = document.createElement(question.type === 'gap' ? 'input' : 'textarea');
        control.name = name;
        control.value = answer;
        control.maxLength = question.type === 'gap' ? 100 : 600;
        control.lang = 'en';
        control.autocapitalize = 'off';
        control.spellcheck = question.type === 'written';
        label.append(control);
        wrapper.append(label);
    }
    return wrapper;
}

function updateCompletion() {
    const answers = readAnswers();
    const answered = answers.filter(Boolean).length;
    byId('completion').textContent = answered + ' / ' + selected.questions.length + ' respondidas';
    finish.disabled = answered === 0;
    return answers;
}

function showAudioError() {
    audioFailed = true;
    audio.hidden = true;
    byId('speed-control').hidden = true;
    byId('audio-message').textContent = 'Si el reproductor no carga, abre la grabación en ELLLO.';
    transcript.hidden = false;
}

function loadLessonMedia(lesson) {
    audioFailed = false;
    audio.pause();
    audio.hidden = !lesson.audio;
    byId('speed-control').hidden = !lesson.audio;
    if (lesson.audio) {
        audio.src = lesson.audio;
        setAudioSpeed();
    } else {
        audio.removeAttribute('src');
        audio.load();
    }
    embed.hidden = !lesson.embed;
    if (lesson.embed) embed.src = lesson.embed;
    else embed.removeAttribute('src');
    video.open = false;
    video.hidden = !lesson.video;
    videoPlayer.replaceChildren();
    byId('audio-message').textContent = '';
    byId('lesson-source').href = lesson.source;
    byId('transcript-source').href = lesson.source;
}

function toggleVideo() {
    if (!selected?.video || !video.open) {
        videoPlayer.replaceChildren();
        if (selected?.embed && embed.hidden) {
            embed.src = selected.embed;
            embed.hidden = false;
        }
        return;
    }
    audio.pause();
    if (selected.embed) {
        embed.removeAttribute('src');
        embed.hidden = true;
    }
    const player = document.createElement('iframe');
    player.title = 'Vídeo · ' + selected.title;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = 'https://www.youtube-nocookie.com/embed/' + selected.video;
    player.allowFullscreen = true;
    videoPlayer.replaceChildren(player);
}

function setAudioSpeed() {
    audio.defaultPlaybackRate = Number(speed.value);
    audio.playbackRate = audio.defaultPlaybackRate;
}

function showLesson() {
    selected = lessons.find(lesson => lesson.id === picker.value);
    byId('material-title').textContent = selected.title;
    byId('material-meta').textContent = selected.level + ' · ' + selected.format + (isListening ? ' · Grabación humana' : '');
    if (isListening) {
        transcript.hidden = true;
        transcript.open = false;
        byId('material-copy').replaceChildren(item('p', selected.context));
        byId('transcript-copy').replaceChildren(item('p', selected.summary));
        loadLessonMedia(selected);
    } else {
        byId('material-copy').replaceChildren(...selected.text.map(text => item('p', text)));
    }
    const saved = drafts.get(selected.id) ?? [];
    questions.replaceChildren(...selected.questions.map((question, index) => renderQuestion(question, index, saved[index] ?? '')));
    review.hidden = true;
    updateCompletion();
}

function showLevel() {
    picker.replaceChildren(...lessons.filter(lesson => lesson.level === level.value)
        .map(lesson => new Option(lesson.title, lesson.id)));
    showLesson();
}

function renderFeedback({ question, response, points, max }, index) {
    const wrapper = item('li', '', 'review-item');
    const state = points === max ? 'Correcta' : !response ? 'Sin responder' : points ? 'Parcial' : 'Por revisar';
    const result = item('p', state + ' · ' + points + ' / ' + max, 'review-state');
    if (points !== max) result.dataset.state = 'check';
    const prompt = item('h3', (index + 1) + '. ' + question.prompt);
    prompt.lang = 'en';
    const model = question.type === 'choice' ? question.options[question.answer] : question.answer;
    const explanation = item('p', model + ' ' + question.explanation, 'muted');
    explanation.lang = 'en';
    wrapper.append(prompt, result, explanation);
    if (question.type === 'written' && response) {
        for (const issue of tenseIssues(response).slice(0, 2)) {
            const feedback = item('p', 'Revisa el tiempo verbal: “' + issue.original + '” → “' + issue.replacement + '”. ' + issue.explanation, 'muted');
            wrapper.append(feedback);
        }
    }
    return wrapper;
}

document.body.dataset.skill = isListening ? 'listening' : 'reading';
document.title = title + ' · English Hub';
byId('skill-title').textContent = title;
byId('book-icon').toggleAttribute('hidden', isListening);
byId('headphones-icon').toggleAttribute('hidden', !isListening);
byId('listen-tools').hidden = !isListening;
level.replaceChildren(...Object.entries(writingLevels).map(([code, label]) => new Option(label, code)));
level.addEventListener('change', showLevel);
picker.addEventListener('change', showLesson);
speed.addEventListener('change', setAudioSpeed);
video.addEventListener('toggle', toggleVideo);
audio.addEventListener('play', () => { video.open = false; });
audio.addEventListener('error', () => {
    if (audio.error) showAudioError();
});
form.addEventListener('input', () => {
    drafts.set(selected.id, updateCompletion());
    review.hidden = true;
    transcript.hidden = !audioFailed;
});
form.addEventListener('submit', event => {
    event.preventDefault();
    if (finish.disabled) return;
    const assessment = markComprehension(selected.questions, readAnswers());
    byId('review-score').textContent = assessment.score.toLocaleString('es-ES') + ' / 10';
    byId('review-list').replaceChildren(...assessment.results.map(renderFeedback));
    review.hidden = false;
    if (isListening) transcript.hidden = false;
    byId('review-title').focus();
});
showLevel();

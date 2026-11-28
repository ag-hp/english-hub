import { writingLevels, writingTopics } from './writing-topics.js?v=2';
import { assessWriting, countWords } from './writing-review.js?v=2';

const byId = id => document.getElementById(id);
const level = byId('writing-level');
const kind = byId('writing-kind');
const topicPicker = byId('writing-topic');
const editor = byId('writing-text');
const wordLimit = byId('writing-max');
const resetLimit = byId('writing-max-reset');
const finish = byId('writing-finish');
const status = byId('writing-status');
const results = byId('writing-results');
const drafts = new Map();
const wordLimits = new Map();
const formats = {
    email: 'Correo o nota',
    story: 'Historia',
    person: 'Descripción de una persona',
    place: 'Descripción de un lugar',
    article: 'Artículo',
    essay: 'Ensayo',
    proposal: 'Propuesta',
    review: 'Reseña',
    report: 'Informe'
};
let topic;
let reviewRun = 0;
let reviewing = false;
let proofreader;

function element(tag, classes, text) {
    const node = document.createElement(tag);
    node.className = classes;
    if (text) node.textContent = text;
    return node;
}

function readSession(key) {
    try {
        return sessionStorage.getItem('english-hub-writing-' + key);
    } catch {
        return null;
    }
}

function writeSession(key, value) {
    try {
        sessionStorage.setItem('english-hub-writing-' + key, value);
    } catch {
        // Keep the draft and word limit in memory if session storage is unavailable.
    }
}

function updateControls() {
    const words = countWords(editor.value);
    const max = wordLimit.valueAsNumber;
    const over = words > max;
    byId('writing-max-value').textContent = max + ' palabras';
    resetLimit.disabled = max === topic.format.max;
    byId('writing-count').textContent = words + ' / ' + max + ' palabras';
    byId('writing-count').classList.toggle('text-rose-700', over);
    byId('writing-count').classList.toggle('dark:text-rose-300', over);
    byId('writing-limit-message').textContent = over
        ? 'Reduce el texto en ' + (words - max) + (words - max === 1 ? ' palabra para corregirlo.' : ' palabras para corregirlo.')
        : '';
    editor.setAttribute('aria-invalid', String(over));
    finish.disabled = reviewing || words === 0 || over;
}

function invalidateReview(message = '') {
    reviewRun++;
    reviewing = false;
    results.hidden = true;
    status.textContent = message;
}

function updateDraft() {
    drafts.set(topic.id, editor.value);
    writeSession('draft-' + topic.id, editor.value);
    const wasReviewed = !results.hidden || reviewing;
    invalidateReview(wasReviewed ? 'Texto actualizado. Pulsa Terminado para volver a corregirlo.' : '');
    updateControls();
}

function updateWordLimit() {
    const max = wordLimit.valueAsNumber;
    wordLimits.set(topic.id, max);
    writeSession('max-' + topic.id, String(max));
    const wasReviewed = !results.hidden || reviewing;
    invalidateReview(wasReviewed ? 'Límite actualizado. Pulsa Terminado para volver a corregirlo.' : '');
    updateControls();
}

function showTopic(id) {
    const next = writingTopics.find(item => item.id === id);
    if (!next || next === topic) return;
    topic = next;
    writeSession('selected', topic.id);

    const { format, focus } = topic;
    byId('writing-meta').textContent = format.level + ' · ' + format.type + (format.part ? ' · Parte ' + format.part : '');
    byId('topic-title').textContent = topic.title;
    byId('topic-context').textContent = topic.context;
    byId('topic-source-section').hidden = !topic.sources.length;
    byId('topic-sources').replaceChildren(...topic.sources.map(([title, text]) => {
        const details = element('details', 'rounded-xl border border-amber-200 bg-white/70 p-3 dark:border-amber-900 dark:bg-slate-900');
        details.open = true;
        details.append(
            element('summary', 'cursor-pointer font-bold text-amber-950 dark:text-amber-100', title),
            element('p', 'mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200', text)
        );
        return details;
    }));
    byId('topic-requirements').replaceChildren(...topic.requirements.map(([label]) => element('li', '', label)));
    byId('topic-limit').textContent = 'Extensión recomendada de ' + format.min + ' a ' + format.max + ' palabras.';
    byId('topic-reference').textContent = format.extra ? 'Práctica complementaria de descripción.' : (format.target ?? 'Rango de ' + writingLevels[format.level] + ' Writing.');
    byId('topic-tense').textContent = focus.label;
    byId('topic-tip').textContent = focus.tip;
    byId('topic-example').textContent = focus.example;
    byId('writing-hint').open = false;
    editor.value = drafts.get(topic.id) ?? readSession('draft-' + topic.id) ?? '';
    wordLimit.value = wordLimits.get(topic.id) ?? readSession('max-' + topic.id) ?? format.max;
    invalidateReview();
    updateControls();
}

function updateTopics(preferred = topic?.id) {
    const leveled = writingTopics.filter(item => !level.value || item.format.level === level.value);
    const permitted = new Set(leveled.map(item => item.format.group));
    const previousKind = kind.value;
    kind.replaceChildren(new Option('Todos los tipos', ''));
    for (const [value, label] of Object.entries(formats)) {
        if (permitted.has(value)) kind.add(new Option(label, value));
    }
    kind.value = permitted.has(previousKind) ? previousKind : '';

    const selected = leveled.filter(item => !kind.value || item.format.group === kind.value);
    topicPicker.replaceChildren();
    for (const [code, label] of Object.entries(writingLevels)) {
        const items = selected.filter(item => item.format.level === code);
        if (!items.length) continue;
        const group = document.createElement('optgroup');
        group.label = label;
        group.append(...items.map(item => new Option(item.title, item.id)));
        topicPicker.append(group);
    }
    if (selected.some(item => item.id === preferred)) topicPicker.value = preferred;
    showTopic(topicPicker.value);
}

async function loadProofreader() {
    proofreader ??= Promise.all([
        import('https://unpkg.com/harper.js@2.4.0/dist/index.js'),
        import('https://unpkg.com/harper.js@2.4.0/dist/binaryInlined.js')
    ]).then(([harper, { binaryInlined }]) => ({
        linter: new harper.WorkerLinter({ binary: binaryInlined, dialect: harper.Dialect.British }),
        remove: harper.SuggestionKind.Remove
    })).catch(error => {
        proofreader = null;
        throw error;
    });
    return proofreader;
}

async function proofreading(text) {
    const { linter, remove } = await loadProofreader();
    const lints = await linter.lint(text);
    const points = [...text];
    const offsets = [0];
    for (const point of points) offsets.push(offsets.at(-1) + point.length);
    const notes = [];
    for (const lint of lints) {
        const span = lint.span();
        const start = offsets[span.start];
        const end = offsets[span.end];
        const type = lint.lint_kind_pretty();
        const explanation = lint.message();
        const suggestions = lint.suggestions();
        const first = suggestions[0];
        const raw = first ? first.get_replacement_text() : null;
        const replacement = first && first.kind() === remove ? '' : raw;
        const time = /tense|participle|verb form|past participle|subject.verb agreement/i.test(explanation);
        const typeKey = type.toLowerCase();
        const original = Number.isInteger(start) && Number.isInteger(end) ? text.slice(start, end) : null;
        // An English first name in a greeting or signature can also be an acronym in Harper.
        const capitalizedName = original && /^[A-Z][a-z]+$/.test(original) &&
            replacement === original.toUpperCase() && /canonical spelling is all-caps/i.test(explanation);
        if (original !== null && !capitalizedName) {
            const advice = /spelling|typography|punctuation|style|readability|word choice|capitalization|formatting/i.test(typeKey);
            const category = time ? 'Tiempos verbales' :
                typeKey.includes('spelling') ? 'Ortografía' :
                    typeKey.includes('punctuation') ? 'Puntuación' : advice ? 'Estilo y claridad' : 'Lengua';
            notes.push({ start, end, original, replacement, explanation, category, advice, english: true });
        }
        span.free?.();
        suggestions.forEach(suggestion => suggestion.free?.());
        lint.free?.();
    }
    return notes;
}

function withinTime(promise, ms) {
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('Tiempo de revisión agotado')), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function applyIssue(issue, originalText) {
    if (editor.value !== originalText) return;
    editor.setRangeText(issue.replacement, issue.start, issue.end, 'select');
    editor.focus();
    updateDraft();
}

function showAssessment(assessment, originalText, fullReview) {
    byId('result-score').textContent = assessment.score + ' / 10';
    const factors = assessment.factors.map(({ label, points, tip }) => {
        const row = element('div', 'rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800');
        row.append(element('dt', 'font-bold', label + ' · ' + points.toLocaleString('es-ES') + ' / 5'),
            element('dd', 'mt-1 text-sm text-slate-600 dark:text-slate-300', tip));
        return row;
    });
    byId('result-factors').replaceChildren(...factors);
    byId('result-checklist').replaceChildren(...assessment.checklist.map(({ label, found }) => {
        const li = element('li', '', found ? 'Indicio encontrado · ' : 'Comprueba si lo incluiste · ');
        const point = element('span', '', label);
        point.lang = 'en';
        li.append(point);
        return li;
    }));

    const summary = [];
    if (!assessment.inEnglish) summary.push('La revisión necesita un texto en inglés con frases completas y variadas.');
    if (!fullReview) summary.push('Se aplicó la revisión básica de tiempos verbales. La revisión ampliada no estuvo disponible.');
    if (!assessment.issues.length) summary.push('Las comprobaciones disponibles no han señalado errores en el texto.');
    byId('result-summary').textContent = summary.join(' ');

    const notes = assessment.issues.map(issue => {
        const item = element('li', 'rounded-xl border border-slate-200 p-3 dark:border-slate-700');
        const label = issue.category + (issue.advice ? ' · sugerencia' : '');
        item.append(element('p', 'text-xs font-extrabold text-amber-900 dark:text-amber-200', label));
        const changes = element('p', 'mt-1 break-words text-sm font-semibold text-slate-900 dark:text-slate-100');
        changes.lang = 'en';
        if (issue.original) changes.append(element('span', 'text-rose-700 dark:text-rose-300', '“' + issue.original + '”'));
        if (issue.replacement) {
            if (issue.original) changes.append(' → ');
            changes.append(element('span', 'text-emerald-800 dark:text-emerald-300', '“' + issue.replacement + '”'));
        }
        if (changes.hasChildNodes()) item.append(changes);
        const explanation = element('p', 'mt-1 text-sm text-slate-600 dark:text-slate-300', issue.explanation);
        if (issue.english) explanation.lang = 'en';
        item.append(explanation);
        if (issue.replacement !== null && issue.replacement !== issue.original) {
            const apply = element('button', 'mt-2 min-h-[44px] rounded-lg border border-slate-200 px-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50 dark:border-slate-600 dark:text-indigo-300 dark:hover:bg-slate-800', issue.replacement ? 'Aplicar corrección' : 'Quitar fragmento');
            apply.type = 'button';
            apply.addEventListener('click', () => applyIssue(issue, originalText));
            item.append(apply);
        }
        return item;
    });
    byId('result-issues').replaceChildren(...notes);
    byId('result-guide').href = './guia-gramatica.html?tiempo=' + topic.focus.guide;
    results.hidden = false;
    byId('results-title').focus();
}

byId('writing-form').addEventListener('submit', async event => {
    event.preventDefault();
    if (finish.disabled) return;
    const text = editor.value;
    const max = wordLimit.valueAsNumber;
    const selectedTopic = { ...topic, format: { ...topic.format, min: Math.min(topic.format.min, max), max } };
    const request = ++reviewRun;
    reviewing = true;
    status.textContent = 'Revisando tu texto…';
    results.hidden = true;
    updateControls();
    let extra = [];
    let fullReview = false;
    try {
        extra = await withinTime(proofreading(text), 12000);
        fullReview = true;
    } catch {
        // The scoring and tense checks still run without the optional proofreader.
    }
    if (request !== reviewRun) return;
    reviewing = false;
    status.textContent = '';
    updateControls();
    showAssessment(assessWriting(text, selectedTopic, extra), text, fullReview);
});

level.addEventListener('change', () => updateTopics());
kind.addEventListener('change', () => updateTopics());
topicPicker.addEventListener('change', () => showTopic(topicPicker.value));
editor.addEventListener('input', updateDraft);
const wordLimitToggle = byId('writing-max-toggle');
const wordLimitPanel = byId('writing-max-panel');
wordLimitToggle.addEventListener('click', () => {
    const open = wordLimitPanel.hidden;
    wordLimitPanel.hidden = !open;
    wordLimitToggle.setAttribute('aria-expanded', String(open));
});
wordLimit.addEventListener('input', updateWordLimit);
resetLimit.addEventListener('click', () => {
    wordLimit.value = topic.format.max;
    wordLimit.focus();
    updateWordLimit();
});
for (const [code, label] of Object.entries(writingLevels)) level.add(new Option(label, code));
updateTopics(readSession('selected'));

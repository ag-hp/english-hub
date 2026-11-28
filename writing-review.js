import { VERB_BANK } from './verb-bank.js';

const extraVerbs = 'accept add answer arrive ask believe call change clean close cook dance decide enjoy explain finish help improve join learn like listen live look love move need open paint play prefer prepare rain receive recommend repair return start stay study suggest talk travel try use visit wait walk want watch work';
const verbs = new Map(VERB_BANK.map(({ v1, v2, v3 }) => [v1, { base: v1, past: v2, participle: v3 }]));
const common = new Set('arrive buy call choose come cook describe do eat explain finish get give go help join know leave like live look make meet need play prefer read run say see sleep speak start study take tell travel try use visit wait walk want watch work write'.split(' '));
for (const base of extraVerbs.split(' ')) {
    const past = /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ied' :
        base.endsWith('e') ? base + 'd' :
        base === 'prefer' ? 'preferred' : base + 'ed';
    verbs.set(base, { base, past, participle: past });
}
verbs.set('have', { base: 'have', past: 'had', participle: 'had' });
verbs.set('travel', { base: 'travel', past: 'travelled / traveled', participle: 'travelled / traveled' });
verbs.set('learn', { base: 'learn', past: 'learned / learnt', participle: 'learned / learnt' });
const alternatives = form => form.split(/\s*\/\s*/);
const firstForm = form => alternatives(form)[0];

function thirdPerson(base) {
    if (base === 'have') return 'has';
    if (/[^aeiou]y$/.test(base)) return base.slice(0, -1) + 'ies';
    return /(?:s|x|z|ch|sh|o)$/.test(base) ? base + 'es' : base + 's';
}

function continuous(base) {
    const doubled = { run: 'running', sit: 'sitting', get: 'getting', swim: 'swimming', stop: 'stopping' };
    if (doubled[base]) return doubled[base];
    if (base.endsWith('ie')) return base.slice(0, -2) + 'ying';
    return (base.endsWith('e') && !base.endsWith('ee') ? base.slice(0, -1) : base) + 'ing';
}

const irregularOrPast = new Map();
const inflected = new Map();
for (const verb of verbs.values()) {
    for (const form of [...alternatives(verb.past), ...alternatives(verb.participle)]) {
        if (!verbs.has(form)) {
            irregularOrPast.set(form, verb);
            inflected.set(form, verb);
        }
    }
    inflected.set(thirdPerson(verb.base), verb);
}
inflected.set('was', verbs.get('be'));
inflected.set('were', verbs.get('be'));
inflected.set('am', verbs.get('be'));
inflected.set('is', verbs.get('be'));
inflected.set('are', verbs.get('be'));

const pronoun = '(?:i|you|he|she|it|we|they)';
const optionalNot = '(?:\\s+(?:not|never|already|just|still|always|really))?';
const word = '([a-z]+)';
const start = '(?:^|[.!?]\\s*|\\n\\s*)';

export function countWords(text) {
    return (text.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu) ?? []).length;
}

export function tenseIssues(text) {
    const normalized = text.replaceAll('’', "'");
    const issues = [];
    const run = (pattern, check) => {
        for (const match of normalized.matchAll(new RegExp(pattern, 'gdi'))) {
            check(match, (group, replacement, explanation) => {
                const [startIndex, end] = match.indices[group];
                const original = text.slice(startIndex, end);
                const corrected = /^[A-Z]/.test(original)
                    ? replacement[0].toUpperCase() + replacement.slice(1) : replacement;
                if (original.toLowerCase() === corrected.toLowerCase()) return;
                if (issues.some(issue => startIndex < issue.end && end > issue.start)) return;
                issues.push({ category: 'Tiempos verbales', start: startIndex, end, original, replacement: corrected, explanation });
            });
        }
    };

    // Start-of-sentence time markers avoid flagging valid tense changes in subordinate clauses.
    run(start + "\\s*(?:yesterday|last (?:night|week|month|year|monday|summer|winter))[,]?\\s+" +
        pronoun + "\\s+((?:(?:have|has)" + optionalNot + "\\s+)?[a-z]+)\\b", (match, add) => {
        const forms = match[1].toLowerCase().split(/\s+/);
        const last = forms.at(-1);
        const verb = forms.length > 1 ? irregularOrPast.get(last) || verbs.get(last) : verbs.get(last) || inflected.get(last);
        if (!verb || !common.has(verb.base) || /^(?:not|never|still|always|really|just)$/.test(forms[1] ?? '') ||
            (forms.length === 1 && /^(?:read|run|come|get|put|cut|let|set|hit|hurt|have|do|be)$/.test(last))) return;
        add(1, firstForm(verb.past), 'Con ese marcador de tiempo terminado, usa Past Simple.');
    });

    run('\\b(?:' + pronoun + "\\s+(?:did(?:n't)?|do(?:n't)?|does(?:n't)?)" +
        "|(?:did|do|does)\\s+" + pronoun + ')' + optionalNot + '\\s+' + word + '\\b', (match, add) => {
        const form = match[1].toLowerCase();
        const verb = !verbs.has(form) && inflected.get(form);
        if (verb && !/^(?:am|is|are|was|were)$/.test(form)) {
            add(1, verb.base, 'Después de do, does o did, escribe el verbo principal en forma base.');
        }
    });

    run('\\b(?:' + pronoun + "\\s+(?:have(?:n't)?|has(?:n't)?|had(?:n't)?|(?:will(?: not)?|won't)\\s+have)|" +
        '(?:have|has|had)\\s+' + pronoun + ')' + optionalNot + '\\s+' + word + '\\b', (match, add) => {
        const form = match[1].toLowerCase();
        const verb = irregularOrPast.get(form);
        if (verb && !alternatives(verb.participle).includes(form)) {
            add(1, firstForm(verb.participle), 'Después de have, has o had, el tiempo perfecto requiere el participio.');
        }
    });

    run('\\b(?:' + pronoun + "\\s+(?:will|won't)|will\\s+" + pronoun + ')' + optionalNot + '\\s+' + word + '\\b',
        (match, add) => {
            const form = match[1].toLowerCase();
            const verb = !verbs.has(form) && inflected.get(form);
            if (verb) add(1, verb.base, 'Después de will, usa la forma base del verbo.');
        });

    run('\\b' + pronoun + "\\s+(?:(?:am|is|are|was|were)(?:n't)?|(?:have|has|had)(?:n't)?\\s+been|" +
        "(?:will(?: not)?|won't)\\s+(?:be|have been))" + optionalNot + '\\s+' + word + '\\b', (match, add) => {
        const form = match[1].toLowerCase();
        const nominal = /^it\s/i.test(match[0]) && /^(?:look|play|watch|work)$/.test(form);
        if (!nominal && /^(?:arrive|come|cook|go|join|listen|look|play|sit|study|travel|try|wait|walk|watch|work|write)$/.test(form) &&
            !alternatives(verbs.get(form)?.participle ?? '').includes(form)) {
            add(1, continuous(form), 'En una forma continua, el verbo principal termina en -ing.');
        }
    });

    run("\\b(" + pronoun + ")\\s+((am|is|are|was|were|has|have|do|does)(n't)?)\\b", (match, add) => {
        const subject = match[1].toLowerCase();
        const auxiliary = match[3].toLowerCase();
        const singular = /^(?:he|she|it)$/.test(subject);
        const plural = /^(?:you|we|they)$/.test(subject);
        const negative = match[4] ?? '';
        let replacement = auxiliary;
        if (/^(?:am|is|are)$/.test(auxiliary)) replacement = subject === 'i' ? 'am' : singular ? 'is' : 'are';
        if (/^(?:was|were)$/.test(auxiliary)) {
            // "If I/he were" and "I wish I were" are valid.
            if (auxiliary === 'was' && plural) replacement = 'were';
            if (auxiliary === 'were' && singular && !/\b(?:if|wish)\b[^.!?\n]*$/i.test(normalized.slice(0, match.index))) replacement = 'was';
        }
        if (/^(?:has|have)$/.test(auxiliary)) replacement = singular ? 'has' : 'have';
        if (/^(?:do|does)$/.test(auxiliary)) replacement = singular ? 'does' : 'do';
        if (negative && replacement === 'am') return; // Avoid suggesting the invalid contraction "amn't".
        if (replacement !== auxiliary) {
            const suffix = /’/.test(text.slice(...match.indices[2])) ? negative.replace("'", '’') : negative;
            add(2, replacement + suffix, 'El auxiliar debe concordar con el sujeto ' + match[1] + '.');
        }
    });

    run(start + '\\s*(?:he|she|it)\\s+(?:(?:usually|often|always|sometimes)\\s+)?' + word + '\\b', (match, add) => {
        const base = match[1].toLowerCase();
        if (common.has(base) && base !== 'read' && verbs.has(base)) {
            add(1, thirdPerson(base), 'En Present Simple afirmativo, he, she e it llevan la forma de tercera persona.');
        }
    });

    return issues.sort((a, b) => a.start - b.start);
}

const scoreRange = score => Math.max(0, Math.min(5, Math.round(score * 10) / 10));
const linkers = /\b(?:because|however|although|therefore|for example|first|finally|then|also|in addition|as a result|overall|in the end|so|when|while)\b/gi;
const englishWords = new Set('the a an this these that i you he she we they it to in at on for with from but because is are was were have has had can will should would what when how which where my your their his her our its of and or then not as by after before about do did so very more there some who if'.split(' '));

export function assessWriting(text, topic, additionalIssues = []) {
    const { min, max, level, group, formal, part } = topic.format;
    const words = countWords(text);
    const lengthRatio = Math.min(1, words / min);
    const checklist = topic.requirements.map(([label, cue]) => ({ label, found: cue.test(text) }));
    const covered = checklist.filter(item => item.found).length;
    const specific = tenseIssues(text);
    const issues = [...specific, ...additionalIssues.filter(item =>
        !specific.some(verbIssue => item.start < verbIssue.end && item.end > verbIssue.start))];
    issues.sort((a, b) => Number(b.category === 'Tiempos verbales') - Number(a.category === 'Tiempos verbales') || a.start - b.start);

    const plain = text.toLowerCase().match(/[a-z]+/g) ?? [];
    const english = plain.filter(word => englishWords.has(word)).length;
    const repetitive = plain.length > 12 && new Set(plain).size / plain.length < 0.25;
    const inEnglish = english >= Math.min(4, Math.ceil(words * 0.1)) && !repetitive;

    const contentScore = (1.25 + 3.75 * covered / checklist.length) * lengthRatio;
    const contentTip = words < min
        ? 'Desarrolla más la respuesta. Te faltan ' + (min - words) + ' palabras para el mínimo recomendado.'
        : covered < checklist.length ? 'Comprueba que has desarrollado todos los puntos del enunciado.'
            : 'Aparecen indicios de todos los puntos. Comprueba que cada uno queda explicado con un detalle concreto.';

    let formatScore = 5;
    let formatTip;
    if (group === 'email') {
        const greeting = /^\s*(?:subject:[^\n]*\n\s*)?(?:dear|hi|hello|hey|good (?:morning|afternoon))\b/im.test(text);
        const closing = /(?:^|\n)\s*(?:best(?: wishes| regards)?|regards|kind regards|yours (?:sincerely|faithfully)|thanks|thank you|see you|take care|love|all the best|bye|cheers)\b[,.! ]*(?:\W*\n[\p{L} .'-]+)?\s*$/imu.test(text);
        if (!greeting) formatScore -= 0.9;
        if (!closing) formatScore -= 0.9;
        const informal = formal && /\b(?:hey|wanna|gonna|lol|cheers)\b/i.test(text);
        if (informal) formatScore -= 0.7;
        formatTip = !greeting || !closing ? 'Comprueba el saludo y la despedida en líneas separadas para que se reconozca como correo.' :
            informal ? 'Usa un registro formal y fórmulas de cortesía para dirigirte al destinatario.' :
            'Revisa que la petición o el propósito del correo quede claro para el destinatario.';
    } else if (group === 'review' || group === 'report' || group === 'proposal') {
        const recommendation = /\b(?:recommend|suggest|should|worth|ideal|suitable|would (?:be|benefit))\b/i.test(text);
        if (!recommendation) formatScore -= 1.2;
        formatTip = group === 'proposal' ? 'Formula un plan que el destinatario pueda evaluar. Indica qué se hará, cómo se aplicará y qué resultado esperas.' :
            recommendation ? 'Comprueba que tu recomendación se apoya en un motivo concreto.' :
                'Cierra con una recomendación concreta y explica por qué la haces.';
    } else if (group === 'essay') {
        const position = /\b(?:in my view|i (?:think|believe|argue)|overall|therefore|in conclusion|on balance|should)\b/i.test(text);
        if (!position) formatScore -= 1.1;
        formatTip = level === 'C2' && part === 1
            ? 'Sintetiza los dos textos con tus propias palabras, evalúa sus argumentos e incorpora una idea propia.'
            : level === 'C1' && part === 1
                ? 'Compara dos opciones con el mismo criterio y explica por qué darías prioridad a una de ellas.'
                : 'Presenta tu postura con claridad. Apoya cada argumento y recupera tu idea principal al cerrar.';
    } else if (group === 'story') {
        formatTip = 'Dale a la historia un principio, un acontecimiento y un desenlace. Revisa el orden de los hechos.';
    } else {
        formatTip = group === 'article' ? 'Piensa en el lector y usa un título que anticipe el tema.' :
            'Incluye detalles concretos y explica por qué son importantes para quien lee.';
    }

    const paragraphs = text.trim().split(/\n\s*\n/).filter(part => countWords(part) >= 12).length;
    const connectors = new Set((text.toLowerCase().match(linkers) ?? []));
    const sections = { A2: 1, B1: 2, B2: 3, C1: 3, C2: 4 }[level];
    const sentenceCount = (text.match(/[.!?](?:["”')]*)(?=\s|$)/g) ?? []).length;
    const organisation = (1.7 + Math.min(1, paragraphs / sections) * 1.4 +
        Math.min(1, connectors.size / (level === 'A2' ? 1 : 3)) +
        Math.min(1, sentenceCount / (level === 'A2' ? 3 : 5)) * 0.9) * Math.sqrt(lengthRatio);
    const organisationTip = paragraphs < sections && sections > 1
        ? 'Separa las ideas en párrafos. Deja una línea en blanco para empezar cada párrafo.'
        : connectors.size < (level === 'A2' ? 1 : 2)
            ? 'Prueba un conector como because, however o then cuando exprese la relación entre las ideas.'
            : 'Relee los párrafos seguidos y comprueba que cada uno desarrolla una idea principal.';

    const penalized = issues.filter(issue => !issue.advice).length;
    const language = (5 - Math.min(4.5, penalized * (level === 'A2' ? 0.65 : 0.55))) * Math.sqrt(lengthRatio);
    const languageTip = specific.length ? 'Empieza por los tiempos verbales señalados y compara cada alternativa con tu frase.' :
        penalized ? 'Revisa los fragmentos señalados y vuelve a corregir después de editar.' :
            'Comprueba si puedes usar el tiempo recomendado cuando encaja con el contexto.';
    const factors = [
        ['Contenido', contentScore, contentTip],
        ['Adecuación al formato', formatScore * Math.sqrt(lengthRatio), formatTip],
        ['Organización', organisation, organisationTip],
        ['Lengua', language, languageTip]
    ].map(([label, points, tip]) => ({ label, points: scoreRange(inEnglish ? points : Math.min(points, 1.5)), tip }));
    const score = Math.max(1, Math.min(10, Math.round(factors.reduce((sum, factor) => sum + factor.points, 0) / 2)));
    return { score, factors, checklist, issues, words, inEnglish, withinLimit: words <= max };
}

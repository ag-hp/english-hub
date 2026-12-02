import { vocabularyCategories, vocabularyEntries, wordTypes } from './vocabulary-data.js';

const byId = id => document.getElementById(id);
const search = byId('word-search');
const category = byId('word-category');
const type = byId('word-type');
const order = byId('word-order');
const count = byId('word-count');
const list = byId('word-list');
const more = byId('word-more');
const batch = 36;
let matches = [];
let shown = 0;

const normalise = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const entries = vocabularyEntries.map(entry => ({ ...entry, searchable: normalise(entry.english + ' ' + entry.spanish) }));
const byLanguage = {
    english: new Intl.Collator('en'),
    spanish: new Intl.Collator('es')
};

function renderWord({ english, spanish, category, type }) {
    const card = document.createElement('li');
    card.className = 'word';
    const term = document.createElement('strong');
    term.lang = 'en';
    term.textContent = english;
    const translation = document.createElement('p');
    translation.textContent = spanish;
    const meta = document.createElement('small');
    meta.textContent = category + ' · ' + wordTypes[type];
    card.append(term, translation, meta);
    return card;
}

function appendBatch(moveFocus = false) {
    const cards = matches.slice(shown, shown + batch).map(renderWord);
    list.append(...cards);
    shown += cards.length;
    count.textContent = matches.length
        ? shown + ' de ' + matches.length + (matches.length === 1 ? ' entrada' : ' entradas')
        : 'No encontramos palabras. Prueba otra búsqueda o cambia los filtros.';
    more.hidden = shown >= matches.length;
    if (moveFocus && cards.length) {
        cards[0].tabIndex = -1;
        cards[0].focus();
    }
}

function updateMatches() {
    const query = normalise(search.value.trim()).split(/\s+/);
    const key = order.value;
    matches = entries.filter(entry =>
        (!category.value || entry.category === category.value) &&
        (!type.value || entry.type === type.value) &&
        query.every(word => entry.searchable.includes(word))
    ).sort((a, b) => byLanguage[key].compare(a[key], b[key]));
    shown = 0;
    list.replaceChildren();
    appendBatch();
}

for (const name of vocabularyCategories) category.add(new Option(name, name));
for (const [value, label] of Object.entries(wordTypes)) type.add(new Option(label, value));
search.addEventListener('input', updateMatches);
for (const filter of [category, type, order]) filter.addEventListener('change', updateMatches);
more.addEventListener('click', () => appendBatch(true));
updateMatches();

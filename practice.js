// Practice page. Uses WORDS (words.js) and convert, toKatakana, parseRows, BASIC, VOICED (index.html).
const STORE_KEY = 'kana-practice-v1';
const LEARNED_STREAK = 2;   // right this many times in a row = learned
const MISS_WEIGHT = 3;      // how much one miss adds to a sign
const RECENT_GAP = 4;       // a word cannot come back sooner than this
const RETRY_AFTER = 5;      // a missed word returns after this many cards

const isKatakana = text => /[\u30a1-\u30fa]/.test(text);
const signsOf = text => [...text].filter(c => /[\u3041-\u3096\u30a1-\u30fa\u30fc]/.test(c));
const squash = text => text.toLowerCase().replace(/[^a-z]/g, '');

// Marks which characters of each list belong to their longest common subsequence.
function matchSigns(expected, typed) {
  const table = Array.from({ length: expected.length + 1 }, () => new Array(typed.length + 1).fill(0));
  for (let i = expected.length - 1; i >= 0; i--) {
    for (let j = typed.length - 1; j >= 0; j--) {
      table[i][j] = expected[i] === typed[j]
        ? table[i + 1][j + 1] + 1
        : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const expectedOk = expected.map(() => false);
  const typedOk = typed.map(() => false);
  for (let i = 0, j = 0; i < expected.length && j < typed.length;) {
    if (expected[i] === typed[j]) { expectedOk[i++] = true; typedOk[j++] = true; }
    else if (table[i + 1][j] >= table[i][j + 1]) i++;
    else j++;
  }
  return { expectedOk, typedOk };
}

// Returns what was typed as kana, and whether the answer is right.
function grade(item, answer, direction) {
  const expected = signsOf(item.kana);
  if (direction === 'write') {
    const typed = signsOf(answer);
    return { expected, typed, correct: typed.join('') === expected.join('') };
  }
  if (squash(answer) === squash(item.romaji)) return { expected, typed: expected, correct: true };
  const script = isKatakana(item.kana) ? 'katakana' : 'hiragana';
  const typed = signsOf(convert(answer.replace(/\s+/g, ' '), script, true));
  return { expected, typed, correct: typed.join('') === expected.join('') };
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && saved.signs && saved.words) return saved;
  } catch { /* storage blocked or damaged: start fresh */ }
  return { signs: {}, words: {} };
}

let progress = loadProgress();
let direction = 'write';
let filter = 'both';
let current = null;
let checked = false;
let recent = [];
let retries = [];
let turn = 0;

const el = id => document.getElementById(id);
const keyFor = text => `${direction}:${text}`;
const pool = () => WORDS.filter(w => filter === 'both' || isKatakana(w.kana) === (filter === 'katakana'));
const isLearned = item => (progress.words[keyFor(item.kana)]?.streak || 0) >= LEARNED_STREAK;

function weightOf(item) {
  const signWeight = signsOf(item.kana).reduce((sum, s) => sum + (progress.signs[keyFor(s)] || 0), 0);
  return (isLearned(item) ? 0.1 : 1) + signWeight;
}

function pickNext() {
  turn++;
  const items = pool();
  const due = retries.find(r => r.turn <= turn && items.includes(r.item));
  if (due) {
    retries = retries.filter(r => r !== due);
    return due.item;
  }
  const fresh = items.filter(w => !recent.includes(w));
  let roll = Math.random() * fresh.reduce((sum, w) => sum + weightOf(w), 0);
  return fresh.find(w => (roll -= weightOf(w)) <= 0) || fresh[fresh.length - 1];
}

function record(item, result) {
  const { expectedOk } = matchSigns(result.expected, result.typed);
  const signs = { ...progress.signs };
  result.expected.forEach((sign, i) => {
    const before = signs[keyFor(sign)] || 0;
    signs[keyFor(sign)] = expectedOk[i] ? Math.max(0, before - 1) : before + MISS_WEIGHT;
  });
  const streak = result.correct ? (progress.words[keyFor(item.kana)]?.streak || 0) + 1 : 0;
  progress = { signs, words: { ...progress.words, [keyFor(item.kana)]: { streak } } };
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); }
  catch { el('saveNote').textContent = 'This browser is not saving your progress.'; }
  if (!result.correct) retries = [...retries.filter(r => r.item !== item), { item, turn: turn + RETRY_AFTER }];
}

const paint = (signs, ok) => signs.map((s, i) => `<span class="${ok[i] ? 'good' : 'bad'}">${s}</span>`).join('');

function showStats() {
  const items = pool();
  const weak = Object.entries(progress.signs)
    .filter(([key, weight]) => weight > 0 && key.startsWith(direction + ':'))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([key]) => key.split(':')[1]);
  el('stats').textContent = `Learned ${items.filter(isLearned).length} of ${items.length}` +
    (weak.length ? ` · practising most: ${weak.join(' ')}` : '');
}

function show(item) {
  current = item;
  checked = false;
  recent = [...recent, item].slice(-RECENT_GAP);
  const writing = direction === 'write';
  el('prompt').textContent = writing ? item.romaji : item.kana;
  el('prompt').lang = writing ? 'en' : 'ja';
  el('meaning').textContent = writing ? item.english : '';
  el('answer').value = '';
  el('answer').placeholder = writing
    ? `Write it in ${isKatakana(item.kana) ? 'katakana' : 'hiragana'}`
    : 'Write it in romaji';
  el('feedback').innerHTML = '';
  el('check').textContent = 'Check';
  el('keyboard').hidden = !writing;
  buildKeyboard(isKatakana(item.kana));
  showStats();
}

function check() {
  if (checked) { show(pickNext()); return; }
  const answer = el('answer').value.trim();
  if (!answer) return;
  checked = true;
  const result = grade(current, answer, direction);
  record(current, result);
  const { expectedOk, typedOk } = matchSigns(result.expected, result.typed);
  const verdict = `<p class="${result.correct ? 'good' : 'bad'}">${result.correct ? 'Correct' : 'Not quite'}</p>`;
  const yours = direction === 'write' && !result.correct
    ? `<p>You wrote: <span class="big" lang="ja">${paint(result.typed, typedOk)}</span></p>` : '';
  el('feedback').innerHTML = verdict + yours +
    `<p>Answer: <span class="big" lang="ja">${paint(result.expected, expectedOk)}</span> ${current.romaji}</p><p>Meaning: <strong>${current.english}</strong></p>`;
  el('meaning').textContent = current.english;
  el('check').textContent = 'Next';
  showStats();
}

let keyboardScript = null;
function buildKeyboard(katakana) {
  if (keyboardScript === katakana) return;
  keyboardScript = katakana;
  const sign = k => (katakana ? toKatakana(k) : k);
  const key = k => (k ? `<button type="button" data-key="${sign(k)}" lang="ja">${sign(k)}</button>` : '<span></span>');
  const columns = data => parseRows(data)
    .flatMap(row => Array.from({ length: 5 }, (_, i) => key(row[i]?.kana))).join('');
  const small = [...'ゃゅょっぁぃぅぇぉ'].map(key).join('') + '<button type="button" data-key="ー">ー</button>';
  el('keyboard').innerHTML = `<div class="keys">${columns(BASIC)}</div><div class="keys">${columns(VOICED)}</div>` +
    `<div class="row">${small}<button type="button" data-delete>⌫ Delete</button></div>`;
}

function choose(attribute, button) {
  document.querySelectorAll(`[${attribute}]`).forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  recent = [];
  show(pickNext());
}

document.querySelectorAll('[data-direction]').forEach(b => b.addEventListener('click', () => {
  direction = b.dataset.direction;
  choose('data-direction', b);
}));
document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
  filter = b.dataset.filter;
  choose('data-filter', b);
}));
el('keyboard').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || checked) return;
  const input = el('answer');
  input.value = 'delete' in button.dataset ? input.value.slice(0, -1) : input.value + button.dataset.key;
});
el('check').addEventListener('click', check);
el('skip').addEventListener('click', () => show(pickNext()));
el('answer').addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) check();
});
el('reset').addEventListener('click', () => {
  if (!confirm('Forget all practice progress?')) return;
  progress = { signs: {}, words: {} };
  retries = [];
  try { localStorage.removeItem(STORE_KEY); } catch { /* nothing was stored */ }
  show(pickNext());
});

show(pickNext());

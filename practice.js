// Practice page. Uses WORDS (words.js), KANJI_WORDS and KANJI_MIXED (kanji-words.js) and convert, toKatakana, parseRows, BASIC, VOICED (index.html).
const STORE_KEY = 'kana-practice-v1';
const KNOWN_STREAK = 3;        // a sign is known after this many right in a row
const MISS_WEIGHT = 3;         // how much one miss adds to a sign
const MAX_WEIGHT = 9;
const HISTORY_SIZE = 500;      // words shown recently are not shown again
const LOANWORD_WEIGHT = 0.3;   // katakana loanwords come up less often than native words

const isKatakana = text => /[\u30a1-\u30fa]/.test(text);
const signsOf = text => [...text].filter(c => /[\u3041-\u3096\u30a1-\u30fa\u30fc]/.test(c));
const squash = text => text.toLowerCase().replace(/[^a-z]/g, '');
const kanjiOf = text => [...text].filter(c => /[\u4e00-\u9fff]/.test(c));
const KANJI_SETS = { words: KANJI_WORDS, mixed: KANJI_MIXED };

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

const emptyProgress = () => ({ signs: {}, runs: {}, words: {}, seen: [], days: {}, custom: {} });

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && saved.signs && saved.words) return { ...emptyProgress(), ...saved };
  } catch { /* storage blocked or damaged: start fresh */ }
  return emptyProgress();
}

let progress = loadProgress();
let direction = 'write';
let filter = 'both';
let current = null;
let checked = false;

const el = id => document.getElementById(id);
const keyFor = text => `${direction}:${text}`;
const isKanjiMode = () => direction in KANJI_SETS;
const pool = () => KANJI_SETS[direction] ||
  WORDS.filter(w => filter === 'both' || isKatakana(w.kana) === (filter === 'katakana'));
// What is tracked as weak or known: the kanji in kanji modes, otherwise the kana.
const unitsOf = item => (isKanjiMode() ? kanjiOf(item.kanji) : signsOf(item.kana));
const idOf = item => item.kanji || item.kana;
const today = () => new Date().toLocaleDateString('sv');

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); }
  catch { el('saveNote').textContent = 'This browser is not saving your progress.'; }
  document.dispatchEvent?.(new Event('progress-saved'));
}

// Words with weak signs come up more; the same word does not come back for a long time.
function weightOf(item) {
  const weak = [...new Set(unitsOf(item))]
    .reduce((sum, s) => sum + Math.min(progress.signs[keyFor(s)] || 0, MAX_WEIGHT), 0);
  return (isKatakana(item.kana) ? LOANWORD_WEIGHT : 1) * (1 + weak);
}

function pickNext() {
  const items = pool();
  const gap = Math.min(HISTORY_SIZE, Math.floor(items.length / 2));
  const seen = new Set(progress.seen.slice(-gap));
  const fresh = items.filter(w => !seen.has(idOf(w)));
  const weights = fresh.map(weightOf);
  let roll = Math.random() * weights.reduce((sum, w) => sum + w, 0);
  return fresh[weights.findIndex(w => (roll -= w) <= 0)] || fresh[fresh.length - 1];
}

function record(item, result) {
  const { expectedOk } = matchSigns(result.expected, result.typed);
  const signs = { ...progress.signs };
  const runs = { ...progress.runs };
  const units = unitsOf(item);
  const unitOk = isKanjiMode() ? units.map(() => result.correct) : expectedOk;
  units.forEach((sign, i) => {
    const key = keyFor(sign);
    signs[key] = unitOk[i] ? Math.max(0, (signs[key] || 0) - 1) : (signs[key] || 0) + MISS_WEIGHT;
    runs[key] = unitOk[i] ? (runs[key] || 0) + 1 : 0;
  });
  const day = progress.days[today()] || { answered: 0, correct: 0 };
  const right = result.correct ? 1 : 0;
  progress = {
    ...progress,
    signs,
    runs,
    words: result.correct ? { ...progress.words, [keyFor(idOf(item))]: { right: true } } : progress.words,
    days: { ...progress.days, [today()]: { answered: day.answered + 1, correct: day.correct + right } },
  };
  save();
}

const paint = (signs, ok) => signs.map((s, i) => `<span class="${ok[i] ? 'good' : 'bad'}">${s}</span>`).join('');

function showStats() {
  const signs = [...new Set(pool().flatMap(unitsOf))];
  const known = signs.filter(s => (progress.runs[keyFor(s)] || 0) >= KNOWN_STREAK).length;
  const wordsRight = Object.keys(progress.words)
    .filter(key => key.startsWith(direction + ':') && progress.words[key].right !== false).length;
  const weak = Object.entries(progress.signs)
    .filter(([key, weight]) => weight > 0 && key.startsWith(direction + ':'))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([key]) => key.split(':')[1]);
  const days = Object.values(progress.days);
  const total = days.reduce((sum, d) => sum + d.answered, 0);
  const correct = days.reduce((sum, d) => sum + d.correct, 0);
  const now = progress.days[today()] || { answered: 0, correct: 0 };
  const percent = (part, whole) => (whole ? Math.round((100 * part) / whole) : 0);
  el('stats').textContent = [
    `Today: ${now.answered} answers, ${percent(now.correct, now.answered)}% right`,
    `All time: ${total} answers, ${percent(correct, total)}% right, ${days.length} days practised`,
    `${isKanjiMode() ? 'Kanji' : 'Signs'} you know: ${known} of ${signs.length} · words you got right: ${wordsRight}`,
    weak.length ? `Practising most: ${weak.join(' ')}` : '',
  ].filter(Boolean).join('\n');
}

function show(item) {
  current = item;
  checked = false;
  progress = { ...progress, seen: [...progress.seen, idOf(item)].slice(-HISTORY_SIZE) };
  save();
  const writing = direction === 'write';
  el('prompt').textContent = writing ? item.romaji : idOf(item);
  el('prompt').lang = writing ? 'en' : 'ja';
  el('meaning').textContent = writing ? item.english : '';
  el('answer').value = '';
  el('answer').placeholder = writing
    ? `Write it in ${isKatakana(item.kana) ? 'katakana' : 'hiragana'}`
    : isKanjiMode() ? 'Reading in romaji or kana' : 'Write it in romaji';
  el('scripts').hidden = isKanjiMode();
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
  if (!confirm('Forget all practice progress? Your dictionary words are kept.')) return;
  progress = { ...emptyProgress(), custom: progress.custom, resetAt: Date.now() }; // your words stay
  save();
  show(pickNext());
});

show(pickNext());

// Used by sync.js. Setting does not announce a save, so it cannot loop.
if (typeof window !== 'undefined') {
  window.kanaProgress = {
    get: () => progress,
    set(next) {
      progress = next;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch { /* already reported */ }
      showStats();
      document.dispatchEvent?.(new Event('progress-loaded'));
    },
    saveWord(id, entry) {
      progress = { ...progress, custom: { ...progress.custom, [id]: entry } };
      save();
    },
  };
}

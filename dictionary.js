// Dictionary tab: built-in words plus your own. Needs convert, toKatakana (index.html),
// WORDS, KANJI_WORDS, KANJI_MIXED and window.kanaProgress (practice.js).
(() => {
  const RESULT_LIMIT = 100;
  const SUGGEST_DELAY_MS = 700;
  const TRANSLATE_URL = 'https://api.mymemory.translated.net/get';
  const $ = id => document.getElementById(id);
  const section = $('page-dictionary');

  section.innerHTML = `
    <div class="row">
      <button type="button" data-view="mine" aria-pressed="true">My words</button>
      <button type="button" data-view="builtin" aria-pressed="false">Built-in</button>
    </div>
    <form id="wordForm" autocomplete="off">
      <input id="newWord" placeholder="Word: romaji, kana or kanji" autocapitalize="off" spellcheck="false" aria-label="Word">
      <label class="row"><input type="checkbox" id="newKatakana"> Romaji is katakana</label>
      <input id="newReading" placeholder="Reading in kana" spellcheck="false" aria-label="Reading in kana">
      <input id="newEnglish" placeholder="English translation" aria-label="English translation">
      <p id="suggestNote" class="hint" aria-live="polite"></p>
      <div class="row"><button type="submit" id="saveWord">Add word</button><button type="button" id="cancelEdit">Clear</button></div>
      <p class="hint">Built-in words are suggested first. Anything else is sent to the free MyMemory translator, so check what it suggests.</p>
    </form>
    <input id="search" placeholder="Search" autocapitalize="off" spellcheck="false" aria-label="Search words">
    <p id="count" class="hint"></p>
    <ul id="entries"></ul>`;

  const builtin = [...WORDS, ...KANJI_WORDS, ...KANJI_MIXED]
    .map(w => ({ word: w.kanji || w.kana, kana: w.kana, romaji: w.romaji, english: w.english }));
  let view = 'mine';
  let editing = null;
  let englishTouched = false;
  let readingTouched = false;
  let request = 0;
  let timer = null;

  const myWords = () => Object.entries(window.kanaProgress.get().custom || {})
    .filter(([, entry]) => !entry.deleted)
    .map(([id, entry]) => ({ ...entry, id }))
    .sort((a, b) => b.updated - a.updated);

  const plain = text => text.toLowerCase().replace(/[\s'\-]/g, '');
  const isRomaji = text => /^[a-zāīūēō\s'\-]+$/i.test(text);
  const readingOf = word => {
    if (isRomaji(word)) return convert(word, $('newKatakana').checked ? 'katakana' : 'hiragana', true);
    return /[\u4e00-\u9fff]/.test(word) ? '' : word;
  };

  function make(tag, text, attributes = {}) {
    const node = document.createElement(tag);
    node.textContent = text;
    Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
    return node;
  }

  function row(entry) {
    const item = make('li', '');
    const text = make('div', '');
    text.append(make('span', entry.word, { class: 'kana word', lang: 'ja' }));
    const reading = [entry.kana !== entry.word ? entry.kana : '', entry.romaji || ''].filter(Boolean).join(' · ');
    text.append(make('span', reading, { class: 'hint' }), make('div', entry.english));
    item.append(text);
    if (entry.id) {
      const buttons = make('div', '', { class: 'row' });
      buttons.append(
        make('button', 'Edit', { type: 'button', 'data-edit': entry.id }),
        make('button', 'Delete', { type: 'button', 'data-remove': entry.id }));
      item.append(buttons);
    }
    return item;
  }

  function render() {
    const all = view === 'mine' ? myWords() : builtin;
    const query = plain($('search').value);
    const found = query
      ? all.filter(e => [e.word, e.kana, e.romaji || '', e.english].some(v => plain(v).includes(query)))
      : all;
    $('wordForm').hidden = view !== 'mine';
    $('entries').replaceChildren(...found.slice(0, RESULT_LIMIT).map(row));
    $('count').textContent = found.length > RESULT_LIMIT
      ? `Showing ${RESULT_LIMIT} of ${found.length}. Search to narrow it down.`
      : found.length ? `${found.length} words` : view === 'mine' && !query ? 'No words of yours yet.' : 'Nothing found.';
  }

  async function translate(text) {
    const response = await fetch(`${TRANSLATE_URL}?q=${encodeURIComponent(text)}&langpair=ja%7Cen`);
    const data = await response.json();
    if (!response.ok || Number(data.responseStatus) !== 200) throw new Error(data.responseDetails || response.status);
    return data.responseData.translatedText;
  }

  async function suggest() {
    const word = $('newWord').value.trim();
    const ticket = ++request;
    if (!word || englishTouched) return;
    const reading = $('newReading').value.trim();
    const match = builtin.find(e => e.word === word || e.kana === word || e.kana === reading ||
      (isRomaji(word) && plain(e.romaji) === plain(word)));
    if (match) {
      $('newEnglish').value = match.english;
      if (!readingTouched) $('newReading').value = match.kana;
      $('suggestNote').textContent = 'Suggested from the built-in words. Change it if it is wrong.';
      return;
    }
    $('suggestNote').textContent = 'Looking up a translation…';
    try {
      const english = await translate(isRomaji(word) ? reading : word);
      if (ticket !== request || englishTouched) return;
      $('newEnglish').value = english;
      $('suggestNote').textContent = 'Machine suggestion. Change it if it is wrong.';
    } catch (error) {
      console.error('Translation failed', error);
      if (ticket === request) $('suggestNote').textContent = 'No suggestion available, type your own translation.';
    }
  }

  function wordChanged() {
    const word = $('newWord').value.trim();
    request++;
    if (!readingTouched) $('newReading').value = readingOf(word);
    if (!englishTouched) $('newEnglish').value = '';
    $('suggestNote').textContent = '';
    clearTimeout(timer);
    timer = setTimeout(suggest, SUGGEST_DELAY_MS);
  }

  function clearForm() {
    clearTimeout(timer);
    request++;
    editing = null;
    englishTouched = readingTouched = false;
    $('wordForm').reset();
    $('suggestNote').textContent = '';
    $('saveWord').textContent = 'Add word';
  }

  $('newWord').addEventListener('input', wordChanged);
  $('newKatakana').addEventListener('change', wordChanged);
  $('newReading').addEventListener('input', () => { readingTouched = $('newReading').value !== ''; });
  $('newEnglish').addEventListener('input', () => { englishTouched = $('newEnglish').value !== ''; });
  $('search').addEventListener('input', render);
  $('cancelEdit').addEventListener('click', clearForm);

  $('wordForm').addEventListener('submit', event => {
    event.preventDefault();
    const typed = $('newWord').value.trim();
    const kana = $('newReading').value.trim() || typed;
    const english = $('newEnglish').value.trim();
    if (!typed || !english) {
      $('suggestNote').textContent = 'A word and a translation are both needed.';
      return;
    }
    const word = isRomaji(typed) ? kana : typed;
    const same = myWords().find(e => e.word === word && e.kana === kana);
    const id = editing || same?.id || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    window.kanaProgress.saveWord(id, { word, kana, romaji: isRomaji(typed) ? typed : '', english, updated: Date.now() });
    clearForm();
    render();
  });

  section.addEventListener('click', event => {
    const data = event.target.closest('button')?.dataset;
    if (!data) return;
    if (data.view) {
      view = data.view;
      section.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
      render();
      return;
    }
    const entry = myWords().find(e => e.id === (data.edit || data.remove));
    if (!entry) return;
    if (data.edit) {
      clearForm();
      editing = entry.id;
      englishTouched = readingTouched = true;
      $('newWord').value = entry.romaji || entry.word;
      $('newReading').value = entry.kana;
      $('newEnglish').value = entry.english;
      $('saveWord').textContent = 'Save changes';
      $('wordForm').scrollIntoView();
    } else if (confirm(`Delete ${entry.word}?`)) {
      window.kanaProgress.saveWord(entry.id, { deleted: true, updated: Date.now() });
      render();
    }
  });

  document.addEventListener('progress-loaded', render);
  render();
})();

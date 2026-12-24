// Turns the compact vocabulary lists into practice words. Needs convert (index.html) and WORDS.
(() => {
  const taken = new Set(WORDS.map(w => w.kana.replace(/\s/g, '')));
  const add = (list, script) => {
    list.split(/[;\n]/).filter(line => line.includes('=')).forEach(line => {
      const [spelling, english] = line.split('=');
      const kana = spelling.split(' ').map(part => convert(part, script, true)).join('');
      if (taken.has(kana)) return;
      taken.add(kana);
      // thi, dhi, du are typing spellings; show the usual romaji instead
      const romaji = spelling.replace(/thi/g, 'ti').replace(/dhi/g, 'di').replace(/du/g, 'zu');
      WORDS.push({ romaji, kana, english });
    });
  };
  add(NATIVE_VOCAB, 'hiragana');
  add(HIRAGANA_VOCAB, 'hiragana');
  add(KATAKANA_VOCAB, 'katakana');
})();

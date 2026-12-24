// Kanji tab: 100 beginner kanji. Needs convert (index.html). Format: kanji|readings|meaning
(() => {
  const KANJI = `
一|ichi, hito|one
二|ni, futa|two
三|san, mi|three
四|shi, yon|four
五|go, itsu|five
六|roku, mu|six
七|shichi, nana|seven
八|hachi, ya|eight
九|kyuu, kokono|nine
十|juu, too|ten
百|hyaku|hundred
千|sen, chi|thousand
万|man|ten thousand
円|en, maru|yen, circle
日|nichi, hi|day, sun
月|getsu, tsuki|month, moon
火|ka, hi|fire
水|sui, mizu|water
木|moku, ki|tree, wood
金|kin, kane|gold, money
土|do, tsuchi|earth, soil
年|nen, toshi|year
時|ji, toki|time, hour
分|fun, waku|minute, to understand
半|han|half
今|kon, ima|now
先|sen, saki|previous, ahead
毎|mai|every
週|shuu|week
午|go|noon
前|zen, mae|before, front
後|go, ato|after, behind
何|nani, nan|what
人|jin, hito|person
男|dan, otoko|man
女|jo, onna|woman
子|shi, ko|child
父|fu, chichi|father
母|bo, haha|mother
友|yuu, tomo|friend
名|mei, na|name
私|shi, watashi|I, private
上|jou, ue|up, above
下|ka, shita|down, below
中|chuu, naka|middle, inside
外|gai, soto|outside
右|u, migi|right
左|sa, hidari|left
東|tou, higashi|east
西|sei, nishi|west
南|nan, minami|south
北|hoku, kita|north
山|san, yama|mountain
川|sen, kawa|river
田|den, ta|rice field
天|ten, ama|heaven, sky
気|ki, ke|spirit, air
雨|u, ame|rain
花|ka, hana|flower
空|kuu, sora|sky, empty
海|kai, umi|sea
大|dai, oo|big
小|shou, chii|small
高|kou, taka|high, expensive
安|an, yasu|cheap, calm
新|shin, atara|new
古|ko, furu|old
長|chou, naga|long, chief
白|haku, shiro|white
学|gaku, mana|study
校|kou|school
生|sei, i|life, to be born
本|hon, moto|book, origin
語|go, kata|language
文|bun, fumi|writing, sentence
字|ji, aza|character
書|sho, ka|to write
読|doku, yo|to read
話|wa, hana|to talk
聞|bun, ki|to hear, to ask
見|ken, mi|to see
行|kou, i|to go
来|rai, ku|to come
帰|ki, kae|to return
食|shoku, ta|to eat
飲|in, no|to drink
買|bai, ka|to buy
出|shutsu, de|to go out
入|nyuu, hai|to enter
立|ritsu, ta|to stand
休|kyuu, yasu|to rest
会|kai, a|to meet
言|gen, i|to say
国|koku, kuni|country
車|sha, kuruma|car
駅|eki|station
電|den|electricity
店|ten, mise|shop
道|dou, michi|road, way
口|kou, kuchi|mouth
目|moku, me|eye
手|shu, te|hand
`.trim().split('\n').map(line => line.split('|'));

  const section = document.getElementById('page-kanji');
  section.innerHTML =
    '<div class="row"><button type="button" data-all="show">Show all</button><button type="button" data-all="hide">Hide all</button></div>' +
    `<p class="hint">${KANJI.length} beginner kanji. Say the reading and meaning, then tap to check. Readings are Chinese-style first, then Japanese; some Japanese ones are only the stem.</p>` +
    '<div class="grid three">' + KANJI.map(([kanji, romaji, meaning]) =>
      `<button type="button" class="tile"><span class="kana" lang="ja">${kanji}</span>` +
      `<small><span lang="ja">${convert(romaji, 'hiragana', false)}</span><br>${romaji}<br><strong>${meaning}</strong></small></button>`).join('') + '</div>';

  section.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const tiles = button.dataset.all ? section.querySelectorAll('.tile') : [button];
    tiles.forEach(tile => tile.classList.toggle('open', button.dataset.all ? button.dataset.all === 'show' : !tile.classList.contains('open')));
  });
})();

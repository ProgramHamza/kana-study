// One entry per line: romaji|kana|English. Entries written in katakana are practised as katakana.
const WORDS = `
sakana|さかな|fish
neko|ねこ|cat
inu|いぬ|dog
tori|とり|bird
hana|はな|flower
ki|き|tree
mori|もり|forest
umi|うみ|sea
kawa|かわ|river
yama|やま|mountain
shizen|しぜん|nature
keshiki|けしき|scenery
ame|あめ|rain
hare|はれ|sunny weather
atama|あたま|head
te|て|hand
me|め|eye
kazoku|かぞく|family
ane|あね|older sister
otouto|おとうと|younger brother
tomodachi|ともだち|friend
yume|ゆめ|dream
mirai|みらい|future
jinsei|じんせい|life
mokuhyou|もくひょう|goal
seikou|せいこう|success
shippai|しっぱい|failure
doryoku|どりょく|effort
jiyuu|じゆう|freedom
kenkyuu|けんきゅう|research
ryuugaku|りゅうがく|study abroad
shigoto|しごと|job
kaisha|かいしゃ|company
yasumi|やすみ|holiday, break
shashin|しゃしん|photo
ongaku|おんがく|music
uta|うた|song
ima|いま|now
kyou|きょう|today
ashita|あした|tomorrow
kinou|きのう|yesterday
raishuu|らいしゅう|next week
kotoshi|ことし|this year
itsumo|いつも|always
tokidoki|ときどき|sometimes
takusan|たくさん|a lot
sukoshi|すこし|a little
chotto|ちょっと|a bit
zenbu|ぜんぶ|all
minna|みんな|everyone
yasui|やすい|cheap
takai|たかい|expensive
atsui|あつい|hot
samui|さむい|cold (weather)
tsumetai|つめたい|cold (to the touch)
nagai|ながい|long
mijikai|みじかい|short
tsuyoi|つよい|strong
yowai|よわい|weak
kirei|きれい|beautiful
omoshiroi|おもしろい|interesting, funny
tanoshii|たのしい|fun
muzukashii|むずかしい|difficult
oishii|おいしい|delicious
nemui|ねむい|sleepy
sugoi|すごい|amazing
mizu|みず|water
gohan|ごはん|rice, meal
yasai|やさい|vegetables
kudamono|くだもの|fruit
niku|にく|meat
tamago|たまご|egg
ocha|おちゃ|tea
eki|えき|station
densha|でんしゃ|train
kuruma|くるま|car
jitensha|じてんしゃ|bicycle
hikouki|ひこうき|aeroplane
gakkou|がっこう|school
daigaku|だいがく|university
sensei|せんせい|teacher
gakusei|がくせい|student
hon|ほん|book
denwa|でんわ|telephone
okane|おかね|money
heya|へや|room
asa|あさ|morning
yoru|よる|night
ohayou gozaimasu|おはようございます|good morning
konnichiwa|こんにちは|hello
konbanwa|こんばんは|good evening
oyasumi nasai|おやすみなさい|good night
arigatou gozaimasu|ありがとうございます|thank you
sumimasen|すみません|excuse me, sorry
onegai shimasu|おねがいします|please
otsukaresama|おつかれさま|good work
mou ikkai itte|もう いっかい いって|say it again
onaka ga suita|おなか が すいた|I am hungry
kore wa nan desu ka|これ は なん です か|what is this?
ikura desu ka|いくら です か|how much is it?
eki wa doko desu ka|えき は どこ です か|where is the station?
shumi wa nan desu ka|しゅみ は なん です か|what is your hobby?
doko shusshin desu ka|どこ しゅっしん です か|where are you from?
nihon ni itta koto ga arimasu|にほん に いった こと が あります|I have been to Japan
nihongo wo benkyou shite imasu|にほんご を べんきょう して います|I am studying Japanese
kyou wa ii tenki desu ne|きょう は いい てんき です ね|nice weather today
issho ni ikimashou|いっしょ に いきましょう|let's go together
shashin wo torimashou|しゃしん を とりましょう|let's take a photo
keshiki ga kirei datta|けしき が きれい だった|the scenery was beautiful
robotto|ロボット|robot
kamera|カメラ|camera
konpyuutaa|コンピューター|computer
terebi|テレビ|television
pasupooto|パスポート|passport
hoteru|ホテル|hotel
resutoran|レストラン|restaurant
koohii|コーヒー|coffee
biiru|ビール|beer
juusu|ジュース|juice
keeki|ケーキ|cake
pan|パン|bread
raamen|ラーメン|ramen
basu|バス|bus
takushii|タクシー|taxi
toire|トイレ|toilet
konbini|コンビニ|convenience store
suupaa|スーパー|supermarket
depaato|デパート|department store
erebeetaa|エレベーター|lift
sumaho|スマホ|smartphone
intaanetto|インターネット|internet
purezento|プレゼント|present
supootsu|スポーツ|sport
sakkaa|サッカー|football
piano|ピアノ|piano
jazu|ジャズ|jazz
toranpetto|トランペット|trumpet
karaoke|カラオケ|karaoke
amerika|アメリカ|America
surobakia|スロバキア|Slovakia
kontesuto|コンテスト|competition
aidia|アイディア|idea
chiketto|チケット|ticket
shawaa|シャワー|shower
`.trim().split('\n').map(line => {
  const [romaji, kana, english] = line.split('|');
  return { romaji, kana, english };
});

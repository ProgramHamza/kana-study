// Practice lists with kanji. Format: written|romaji|English. Particles are typed as written (ha, he, wo).
// Needs convert (index.html).
const toKanjiItems = list => list.trim().split('\n').map(line => {
  const [kanji, typed, english] = line.split('|');
  const kana = typed.split(' ').map(part => convert(part, 'hiragana', false)).join('');
  return { kanji, kana, romaji: typed.replace(/\bha\b/g, 'wa').replace(/\bhe\b/g, 'e'), english };
});

// Words written only in kanji.
const KANJI_WORDS = toKanjiItems(`
日本|nihon|Japan
日本人|nihonjin|Japanese person
日本語|nihongo|Japanese language
学生|gakusei|student
先生|sensei|teacher
学校|gakkou|school
大学|daigaku|university
大学生|daigakusei|university student
小学校|shougakkou|primary school
中学校|chuugakkou|junior high school
高校|koukou|high school
毎日|mainichi|every day
毎週|maishuu|every week
毎月|maitsuki|every month
毎年|maitoshi|every year
今日|kyou|today
今年|kotoshi|this year
今月|kongetsu|this month
今週|konshuu|this week
先週|senshuu|last week
先月|sengetsu|last month
来週|raishuu|next week
来月|raigetsu|next month
来年|rainen|next year
午前|gozen|a.m.
午後|gogo|p.m.
時間|jikan|time, hours
半分|hanbun|half
一人|hitori|one person
二人|futari|two people
三人|sannin|three people
大人|otona|adult
男子|danshi|boy
女子|joshi|girl
男女|danjo|men and women
父母|fubo|father and mother
友人|yuujin|friend
人生|jinsei|life
名前|namae|name
上下|jouge|up and down
左右|sayuu|left and right
前後|zengo|before and after
中心|chuushin|centre
外国|gaikoku|foreign country
外国人|gaikokujin|foreigner
外国語|gaikokugo|foreign language
東京|toukyou|Tokyo
京都|kyouto|Kyoto
大阪|oosaka|Osaka
北海道|hokkaidou|Hokkaido
九州|kyuushuu|Kyushu
東西|touzai|east and west
南北|nanboku|north and south
火山|kazan|volcano
天気|tenki|weather
電気|denki|electricity
電車|densha|train
電話|denwa|telephone
車道|shadou|roadway
道路|douro|road
入口|iriguchi|entrance
出口|deguchi|exit
人口|jinkou|population
花火|hanabi|fireworks
青空|aozora|blue sky
青年|seinen|youth
海外|kaigai|overseas
大小|daishou|large and small
安心|anshin|relief
安全|anzen|safety
新聞|shinbun|newspaper
中古|chuuko|second hand
会社|kaisha|company
社会|shakai|society
会話|kaiwa|conversation
文学|bungaku|literature
文字|moji|character
漢字|kanji|Chinese characters
読書|dokusho|reading books
見学|kengaku|study visit
旅行|ryokou|trip
帰国|kikoku|returning home
食事|shokuji|meal
外食|gaishoku|eating out
飲食|inshoku|food and drink
売店|baiten|kiosk
出発|shuppatsu|departure
入学|nyuugaku|school entry
休日|kyuujitsu|day off
国語|kokugo|national language
国会|kokkai|parliament
王国|oukoku|kingdom
発電|hatsuden|power generation
駅前|ekimae|in front of the station
店員|ten'in|shop clerk
本屋|honya|book shop
手紙|tegami|letter
目的|mokuteki|purpose
上手|jouzu|skilful
下手|heta|unskilful
一番|ichiban|number one, the most
大切|taisetsu|precious
元気|genki|energy, well
勉強|benkyou|study
研究|kenkyuu|research
世界|sekai|world
時計|tokei|clock
部屋|heya|room
料理|ryouri|cooking
音楽|ongaku|music
映画|eiga|film
写真|shashin|photograph
自然|shizen|nature
季節|kisetsu|season
`);

// Kanji mixed with kana: verbs, adjectives, phrases and short sentences.
const KANJI_MIXED = toKanjiItems(`
食べる|taberu|to eat
飲む|nomu|to drink
見る|miru|to see
聞く|kiku|to listen
読む|yomu|to read
書く|kaku|to write
話す|hanasu|to speak
言う|iu|to say
行く|iku|to go
来る|kuru|to come
帰る|kaeru|to go home
買う|kau|to buy
出る|deru|to go out
入る|hairu|to enter
立つ|tatsu|to stand
休む|yasumu|to rest
会う|au|to meet
学ぶ|manabu|to learn
生きる|ikiru|to live
分かる|wakaru|to understand
大きい|ookii|big
小さい|chiisai|small
高い|takai|high, expensive
安い|yasui|cheap
新しい|atarashii|new
古い|furui|old
長い|nagai|long
白い|shiroi|white
上げる|ageru|to raise, to give
下がる|sagaru|to go down
入れる|ireru|to put in
出かける|dekakeru|to head out
お金|okane|money
お父さん|otousan|father
お母さん|okaasan|mother
男の人|otoko no hito|man
女の子|onna no ko|girl
一つ|hitotsu|one thing
二つ|futatsu|two things
三つ|mittsu|three things
何ですか|nan desu ka|what is it?
今は何時ですか|ima ha nanji desu ka|what time is it now?
私は学生です|watashi ha gakusei desu|I am a student
日本に行きたい|nihon ni ikitai|I want to go to Japan
水を飲みます|mizu wo nomimasu|I drink water
ご飯を食べます|gohan wo tabemasu|I eat a meal
本を読みます|hon wo yomimasu|I read a book
手紙を書きます|tegami wo kakimasu|I write a letter
友だちに会う|tomodachi ni au|to meet a friend
学校へ行く|gakkou he iku|to go to school
家に帰る|ie ni kaeru|to go home
車を買いました|kuruma wo kaimashita|I bought a car
雨が降っています|ame ga futte imasu|it is raining
花がきれいです|hana ga kirei desu|the flowers are pretty
空が青い|sora ga aoi|the sky is blue
海を見たい|umi wo mitai|I want to see the sea
山に登る|yama ni noboru|to climb a mountain
川で泳ぐ|kawa de oyogu|to swim in a river
駅はどこですか|eki ha doko desu ka|where is the station?
この店は安い|kono mise ha yasui|this shop is cheap
日本語を話します|nihongo wo hanashimasu|I speak Japanese
音楽を聞きます|ongaku wo kikimasu|I listen to music
映画を見ました|eiga wo mimashita|I watched a film
写真を見せて|shashin wo misete|show me the photo
先生に聞く|sensei ni kiku|to ask the teacher
毎日勉強しています|mainichi benkyou shite imasu|I study every day
大学で研究する|daigaku de kenkyuu suru|to do research at university
電車で来ました|densha de kimashita|I came by train
右に曲がって|migi ni magatte|turn right
左に曲がって|hidari ni magatte|turn left
名前は何ですか|namae ha nan desu ka|what is your name?
今日は暑いですね|kyou ha atsui desu ne|it is hot today
また来週会いましょう|mata raishuu aimashou|let's meet again next week
`);

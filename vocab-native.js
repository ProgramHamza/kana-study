// Native Japanese words, the less obvious ones. Same format as the other lists.
const NATIVE_VOCAB = `
komorebi=sunlight through leaves;kogarashi=cold early winter wind;yuudachi=sudden evening shower;shigure=passing late autumn rain;kirisame=drizzle;kosame=light rain;ooame=heavy rain;niwakaame=sudden shower;amayadori=shelter from the rain;amaoto=sound of rain
harukaze=spring breeze;soyokaze=gentle breeze;oikaze=tailwind;mukaikaze=headwind;yuunagi=evening calm at sea;asanagi=morning calm at sea;kagerou=heat shimmer, mayfly;kasumi=spring haze;moya=thin mist;asatsuyu=morning dew
kazahana=snow flakes in a clear sky;botanyuki=big soft snowflakes;konayuki=powder snow;hatsuyuki=first snow;nadare=avalanche;tsurara=icicle;hyou=hail;arare=small hail, rice crackers;mizore=sleet;yukigeshou=snow covered scene
asayake=red morning sky;yuuyake=sunset glow;tasogare=dusk;akatsuki=daybreak;shinonome=dawn sky;yoake=dawn;yuuyami=evening darkness;yoiyami=early night darkness;mayonaka=dead of night;hinode=sunrise
mikazuki=crescent moon;mangetsu=full moon;shingetsu=new moon;oborozuki=hazy moon;tsukiyo=moonlit night;hoshizora=starry sky;amanogawa=Milky Way;nagareboshi=shooting star;houkiboshi=comet;yoizora=evening sky
seseragi=murmur of a stream;kawabe=riverside;hamabe=seashore;nagisa=water's edge;shiosai=roar of the sea;uzushio=whirlpool;takitsubo=waterfall basin;kosui=lake water;mizutamari=puddle;shizuku=drop of water
awa=foam, bubble;unari=groan, roar;hibiki=echo;yamabiko=mountain echo;kodama=tree spirit, echo;sasayaki=whisper;tsubuyaki=mutter;zawameki=murmur of a crowd;shijima=silence;kehai=sense of a presence
omokage=lingering trace of a face;nagori=lingering feeling of parting;yoin=afterglow, resonance;mabataki=blink;manazashi=a look, gaze;hohoemi=smile;namidagoe=tearful voice;tameiki=sigh;akubi=yawn;shakkuri=hiccup
ibiki=snoring;negoto=sleep talk;inemuri=dozing off;hirune=nap;yofukashi=staying up late;asanebou=oversleeping;hayaoki=early rising;madoromi=light slumber;mezame=awakening;yumeji=path of dreams
nekojita=cannot eat hot food;nekoze=hunched back;amanojaku=contrary person;yajiuma=curious onlooker;akanbee=pulling an eyelid to mock;hitomishiri=shyness with strangers;samugari=someone who feels the cold;atsugari=someone who feels the heat;nakimushi=crybaby
yowamushi=coward;namakemono=lazy person, sloth;ganbariya=hard worker;kuishinbou=big eater;wasurenbou=forgetful person;amaenbou=clingy child;okorinbou=quick tempered person;otenba=tomboy;hanikami=bashfulness;tere=embarrassment
omoiyari=consideration for others;kikubari=attentiveness;kokorogake=mindful effort;kokorozashi=aspiration;ikigai=reason for living;yarigai=sense that it is worth doing;hagemi=encouragement;nagusame=comfort;itawari=kind care;sasae=support
akogare=longing, admiration;tokimeki=flutter of excitement;koishii=missed dearly;itoshii=beloved;setsunai=bittersweet ache;yarusenai=helpless sadness;mononoaware=feeling for passing things;hakanai=fleeting;wabishii=wretched, lonely;sawayaka=refreshing
kokochiyoi=comfortable;kimazui=awkward;mendoukusai=bothersome;mottainai=what a waste;kusuguttai=ticklish;mazushii=poor;itamashii=pitiful;tanomoshii=reliable;hohoemashii=heartwarming;yakamashii=noisy, fussy
yukashii=refined;okuyukashii=modest and graceful;mabushii=dazzling;ayashii=suspicious;tsutsumashii=modest;isagiyoi=graceful in defeat;kenage=brave for one so small;karen=sweet and pretty;tsuyayaka=glossy;shittori=moist, calm
tsumazuku=to stumble;yorokeru=to stagger;uzukumaru=to crouch;shagamu=to squat;motareru=to lean on;hobaru=to stuff the cheeks;tsuibamu=to peck;sasayaku=to whisper;tsubuyaku=to mutter
hohoemu=to smile;hanikamu=to be bashful;mitoreru=to gaze entranced;kikihoreru=to listen entranced;machikogareru=to wait longingly;omoidasu=to recall;omoiegaku=to picture;tayutau=to drift, to waver;tadayou=to float along;samayou=to wander
tatazumu=to stand still;yuragu=to sway;kirameku=to glitter;matataku=to twinkle;nijimu=to blur, to seep;shitataru=to drip;afureru=to overflow;hotobashiru=to gush;moyoosu=to hold an event;itsukushimu=to cherish
itawaru=to care for;hagemasu=to encourage;nagusameru=to console;mitsumeru=to stare at;furikaeru=to look back;mimamoru=to watch over;tachidomaru=to stop walking;yorimichi=detour on the way;michikusa=dawdling on the way;chikamichi=shortcut
mawarimichi=roundabout way;sanpo=a stroll;tabibito=traveller;furusato=hometown;sumika=dwelling;kakurega=hideout;tamariba=hangout spot;hidamari=sunny spot;kokage=shade of a tree;nokishita=under the eaves
kamoi=door lintel;shikii=threshold;tokonoma=display alcove;irori=sunken hearth;kamado=old stove;hibachi=charcoal brazier;kotatsu=heated table;noren=shop curtain;sudare=bamboo blind;chouchin=paper lantern
tourou=stone lantern;furin=wind chime;uchiwa=round fan;sensu=folding fan;furoshiki=wrapping cloth;kinchaku=drawstring pouch;tamoto=kimono sleeve pouch;hachimaki=headband
tasuki=sash for sleeves;mompe=work trousers;hanten=short padded coat;haori=kimono jacket;hakama=pleated trousers;tabi=split toe socks;waraji=straw sandals;mino=straw raincoat;kanzashi=hairpin;katana=sword
tsurugi=double edged sword;yari=spear;yumi=bow;tate=shield;kabuto=helmet;yoroi=armour;tsuba=sword guard, spit;saya=scabbard, pod;yaiba=blade;samurai=samurai
hashigozake=bar hopping;yakezake=drinking in despair;hanamizake=drinking under blossoms;tsukimizake=drinking while moon viewing;futsukayoi=hangover;yoppurai=drunkard;sakana=fish, snack with drinks;otooshi=table charge appetiser;shime=last dish of the night;nomisugi=drinking too much
tabesugi=overeating;haraguroi=scheming;kuchiguse=pet phrase;kuchizusamu=to hum to oneself;hanauta=humming;kuchibue=whistling;tebyoushi=clapping in time;yubikiri=pinky promise;janken=rock paper scissors;nirameko=staring game
onigokko=game of tag;kakurenbo=hide and seek;shiritori=word chain game;ayatori=cat's cradle;takeuma=bamboo stilts;hanetsuki=Japanese badminton;fukuwarai=blindfold face game;otedama=beanbag juggling;mamegoto=playing house;doroasobi=playing in mud
yamabuki=golden yellow;akane=deep red;asagi=pale blue green;moegi=spring green;kohaku=amber;ruri=lapis blue;shinju=pearl;sango=coral;kurenai=crimson;sumiiro=ink black
ukiyo=floating world;utsuroi=gradual change;sekibaku=loneliness;wabi=rustic simplicity;sabi=patina, rust;shibumi=quiet elegance;iki=chic, breath;miyabi=courtly elegance;yuugen=subtle depth;
tsundoku=buying books and not reading them;kintsugi=repair with gold;shinrinyoku=forest bathing;hanafubuki=blizzard of petals;hazakura=cherry tree in leaf;yozakura=blossoms at night;momiji=autumn leaves;ochiba=fallen leaves;wakaba=young leaves;kareha=dead leaves
tsukushi=horsetail shoot;sumire=violet;suisen=daffodil;tsubaki=camellia;botan=peony;shoubu=iris, match;susuki=pampas grass;nazuna=shepherd's purse;yomogi=mugwort;warabi=bracken
uguisu=bush warbler;hibari=skylark;mozu=shrike;kakkou=cuckoo;shirasagi=egret;kawasemi=kingfisher;oshidori=mandarin duck;chidori=plover;mimizuku=horned owl;kitsutsuki=woodpecker
amenbo=water strider;dangomushi=woodlouse;minomushi=bagworm;kamakiri=praying mantis;suzumushi=bell cricket;matsumushi=pine cricket;higurashi=evening cicada;medaka=rice fish;dojou=loach;namazu=catfish
imori=newt;yamori=gecko;mukade=centipede;momonga=flying squirrel;itachi=weasel;kamoshika=serow;azarashi=seal;ashika=sea lion;rakko=sea otter
`;

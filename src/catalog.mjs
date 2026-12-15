import groups from "./groups.json" with { type: "json" };
import { translate } from "./words.mjs";

export const sites = [
  ["sky", "Sky", "map", "打开小马国地图，跟着 Pegasus Bluie 认识这里的朋友。|打開小馬國地圖，跟著 Pegasus Bluie 認識這裡的朋友。|Meet Pegasus Bluie and friends on a map of Equestria.|エクエストリアの地図で Pegasus Bluie と仲間たちに会おう。|이퀘스트리아 지도에서 Pegasus Bluie와 친구들을 만나요.|Lerne Pegasus Bluie und Freunde auf der Karte von Equestria kennen.|Retrouve Pegasus Bluie et ses amis sur la carte d’Equestria.|Incontra Pegasus Bluie e gli amici sulla mappa di Equestria."],
  ["cloud", "云中城|雲中城|Cloud Cottage|雲の家|구름 오두막|Wolkenhütte|Le chalet des nuages|La casa sulle nuvole", "sites", "走进天蓝晨风的 3D 小屋，翻翻桌上的画册。|走進天藍晨風的 3D 小屋，翻翻桌上的畫冊。|Step inside Skyblue’s 3D cottage and leaf through the sketchbook.|スカイブルーの3Dの家で画集を開こう。|스카이블루의 3D 오두막에 들어가 그림책을 펼쳐 보세요.|Besuche Skyblues 3D-Hütte und blättere im Skizzenbuch.|Entre dans la maison 3D de Skyblue et feuillette son carnet.|Entra nella casa 3D di Skyblue e sfoglia il suo album."],
  ["pony", "Pony", "heart", "天蓝晨风的自我介绍、画作和喜欢的音乐。|天藍晨風的自我介紹、畫作和喜歡的音樂。|Get to know Skyblue through drawings and favorite songs.|スカイブルーの自己紹介、イラストと好きな音楽。|스카이블루의 소개와 그림, 좋아하는 음악을 만나 보세요.|Skyblue stellt sich mit Zeichnungen und Lieblingsmusik vor.|Découvre Skyblue, ses dessins et sa musique préférée.|Scopri Skyblue, i suoi disegni e la sua musica preferita."],
  ["bronymap", "Brony Map", "pin", "用模糊定位看看附近有哪些小马迷。|用模糊定位看看附近有哪些小馬迷。|Find fellow fans by approximate location.|おおよその位置から近くのファンを探そう。|대략적인 위치로 가까운 포니 팬을 찾아보세요.|Finde mit ungefähren Ortsangaben Fans in deiner Nähe.|Trouve des fans près de chez toi grâce aux positions approximatives.|Trova altri fan in zona usando posizioni approssimative."],
  ["furpony", "Furpony Institute", "book", "阅读和分享关于 Furry 与 Brony 文化的三语文章。|閱讀和分享關於 Furry 與 Brony 文化的三語文章。|Read and share articles on furry and brony culture in three languages.|ファーリーとブロニーの文化を語る3言語のブログ。|세 언어로 읽고 쓰는 퍼리와 브로니 문화 이야기.|Ein dreisprachiger Blog über Furry- und Brony-Kultur.|Un blog trilingue sur les cultures furry et brony.|Un blog in tre lingue sulle culture furry e brony."],
  ["ponylonia", "Ponylonia", "star", "认识机器马 Ponylonia，看看它如何陪我学习和交朋友。|認識機器馬 Ponylonia，看看牠如何陪我學習和交朋友。|Meet Ponylonia, my robot pony companion for study and social life.|勉強や交流を手伝うロボットポニー、Ponylonia を紹介。|공부와 소통을 돕는 로봇 포니 Ponylonia를 만나 보세요.|Lerne Ponylonia kennen, mein Roboterpony für Studium und Alltag.|Fais connaissance avec Ponylonia, mon poney robot du quotidien.|Conosci Ponylonia, il mio pony robot per lo studio e la vita quotidiana."],
  ["gallery", "Gallery", "image", "收藏旅途中的照片、插画和喜欢的画面。|收藏旅途中的照片、插畫和喜歡的畫面。|Travel photos, illustrations and favorite images.|旅の写真、イラストとお気に入りの風景。|여행 사진과 일러스트, 소중한 장면을 모았어요.|Reisefotos, Zeichnungen und Lieblingsbilder.|Photos de voyage, illustrations et images favorites.|Foto di viaggio, illustrazioni e immagini del cuore."],
];

// Keep QQ names and numbers verbatim in groups.json. Translation keys are stable QQ IDs.
const labels = {
  1092166417: ["chat","4chan /mlpol/ 群|4chan /mlpol/|4chan /mlpol/|4chan /mlpol/|4chan /mlpol/|4chan /mlpol/|4chan /mlpol/"],
  1121078236: ["project"],
  1070506947: ["local","上海小馬聚會群|Shanghai pony meetups|上海ポニーオフ会|상하이 포니 모임|Ponytreffen Shanghai|Rencontres à Shanghai|Incontri a Shanghai"],
  1072980360: ["project",null,"noteAI"],
  1053406446: ["hobby","小馬環遊世界|Ponies around the world|ポニー世界一周|포니 세계 여행|Ponys auf Weltreise|Les poneys autour du monde|Pony in giro per il mondo","noteTrip"],
  949249366: ["chat","小馬貼貼群|Pony hugs|ポニーのハグ|포니 포옹|Ponyknuddeln|Câlins poneys|Abbracci pony"],
  1077750327: ["chat","小馬樹洞|Pony confessions|ポニーの秘密の部屋|포니 속마음|Pony-Kummerkasten|Confidences de poneys|Confidenze pony"],
  720840623: ["chat","小馬交流群|Pony chat|ポニー雑談|포니 수다|Ponychat|Discussions poneys|Chiacchiere pony"],
  144102622: ["hobby","豐饒之角社團|Cornucopia Club|豊穣の角クラブ|풍요의 뿔 동아리|Füllhorn-Club|Club de la Corne d’abondance|Club della Cornucopia"],
  1057938446: ["chat","坎特洛特駐地球大使館|Canterlot Embassy on Earth|地球駐在キャンタロット大使館|캔털롯 지구 대사관|Canterlots Erdbotschaft|Ambassade de Canterlot sur Terre|Ambasciata di Canterlot sulla Terra"],
  374826543: ["chat","暗月帝國 / 比較抽象的馬群|Dark Moon Empire / Abstract Ponies|暗月帝国 / 抽象的なポニー|암월 제국 / 추상적인 포니|Dunkelmondreich / Abstrakte Ponys|Empire de la Lune noire / Poneys abstraits|Impero della Luna Oscura / Pony astratti","noteShared"],
  835066028: ["chat","Friendship is Magic交流群|Friendship is Magic|Friendship is Magic|Friendship is Magic|Friendship is Magic|Friendship is Magic|Friendship is Magic"],
  1023814461: ["local","深圳小馬聚會群|Shenzhen pony meetups|深圳ポニーオフ会|선전 포니 모임|Ponytreffen Shenzhen|Rencontres à Shenzhen|Incontri a Shenzhen"],
  981461870: ["local","上海小馬交流群|Shanghai pony chat|上海ポニー雑談|상하이 포니 수다|Ponychat Shanghai|Poneys de Shanghai|Pony di Shanghai"],
  729306435: ["local","河大附中小馬群|Henan University High School ponies|河南大学附属中学ポニー部|허난대 부속중학 포니 모임|Ponys der Henan-Universitätsschule|Poneys du lycée de l’Université du Henan|Pony del liceo dell’Università di Henan"],
  1128305174: ["study","小馬與 furry 文化研究群|Pony and furry culture studies|ポニーとファーリー文化研究|포니와 퍼리 문화 연구|Pony- und Furry-Kultur|Études des cultures poney et furry|Studi sulle culture pony e furry"],
  1051327732: ["hobby","pony hypnosis交流群|Pony hypnosis|ポニー催眠|포니 최면|Ponyhypnose|Hypnose poney|Ipnosi pony"],
  1075405033: ["hobby","小馬 tulpa 交流群|Pony tulpas|ポニータルパ|포니 툴파|Pony-Tulpas|Tulpas poneys|Tulpa pony"],
  1126362557: ["local","香港小馬交流群|Hong Kong pony chat|香港ポニー雑談|홍콩 포니 수다|Ponychat Hongkong|Poneys de Hong Kong|Pony di Hong Kong"],
  943571955: ["hobby","小馬畫畫群|Pony artists|ポニーお絵描き|포니 그림|Ponys zeichnen|Dessin de poneys|Disegno pony"],
  1126951900: ["study","小馬學習交流群|Study buddies|ポニー勉強会|포니 스터디|Lerngruppe|Entraide scolaire|Gruppo di studio"],
  1126953180: ["study","小馬科研交流群|Pony researchers|ポニー研究交流|포니 학술 연구|Ponyforschung|Recherche scientifique|Ricerca scientifica"],
  1101772801: ["study","小馬競賽交流群|Pony competitions|ポニー競技交流|포니 대회|Wettbewerbe|Concours|Competizioni"],
  1126951340: ["study","小馬實習交流群|Internships|インターン情報|인턴십|Praktika|Stages|Tirocini"],
  451879743: ["study","小馬哲學交流群|Pony philosophy|ポニー哲学|포니 철학|Ponyphilosophie|Philosophie poney|Filosofia pony"],
  735045116: ["chat","/mlpol/備用群|/mlpol/ backup|/mlpol/ 予備|/mlpol/ 예비방|/mlpol/ Ersatzgruppe|/mlpol/ secours|/mlpol/ riserva"],
  291927355: ["project","The Ponylonia Project交流群|The Ponylonia Project|The Ponylonia Project|The Ponylonia Project|The Ponylonia Project|The Ponylonia Project|The Ponylonia Project"],
  1063983611: ["local","香港小馬聚餐群|Hong Kong pony dinners|香港ポニー食事会|홍콩 포니 식사 모임|Ponyessen Hongkong|Repas à Hong Kong|Cene a Hong Kong"],
  1130319686: ["hobby","小馬廚藝交流群|Pony cooks|ポニー料理部|포니 요리|Ponyküche|Cuisine poney|Cucina pony"],
  1130961239: ["project"],
};

export function groupList(index, words) {
  if (new Set(groups.map(g => g.id)).size !== groups.length || Object.keys(labels).length !== groups.length)
    throw Error("Check duplicate or untranslated group IDs");
  return groups.map(({id, name, note}) => {
    const [category, line, key] = labels[id];
    const title = line ? translate(name + "|" + line, index) : name;
    if (!!key !== !!note || (note && !index && words[key] !== note)) throw Error(id);
    return {id, name, title, category, note: words[key] || ""};
  });
}

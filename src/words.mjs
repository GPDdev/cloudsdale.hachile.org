// Each row follows the locale order below. A missing translation fails the build.
export const languages = [
  ["", "zh-Hans", "简体中文"], ["fz", "zh-Hant", "繁體中文"],
  ["en", "en", "English"], ["ja", "ja", "日本語"], ["ko", "ko", "한국어"],
  ["de", "de", "Deutsch"], ["fr", "fr", "Français"], ["it", "it", "Italiano"],
];

const rows = {
  home: "首页|首頁|Home|ホーム|홈|Start|Accueil|Home",
  sites: "云上站点|雲上站點|Sites|サイト|사이트|Websites|Sites|Siti",
  groups: "小马社群|小馬社群|Pony groups|ポニーの集い|포니 모임|Ponygruppen|Groupes poneys|Gruppi pony",
  friends: "朋友们|朋友們|Friends|友達|친구들|Freunde|Amis|Amici",
  language: "切换语言|切換語言|Language|言語を選択|언어 선택|Sprache|Langue|Lingua",
  welcome: "欢迎来到云中城|歡迎來到雲中城|Welcome to|ようこそ、雲の街へ|구름 도시로 어서 와요|Willkommen in|Bienvenue à|Benvenuti a",
  hello: "嗨，我是天蓝晨风！|嗨，我是天藍晨風！|Hi, I’m Skyblue Mornbreeze!|こんにちは、スカイブルーです！|안녕, 스카이블루예요!|Hallo, ich bin Skyblue!|Salut, moi c’est Skyblue !|Ciao, sono Skyblue!",
  intro: "朋友们叫我小蓝，也叫我 Pegasus Bluie。这里是我和朋友们在云上的家。|朋友們叫我小藍，也叫我 Pegasus Bluie。這裡是我和朋友們在雲上的家。|My friends call me Skyblue or Pegasus Bluie. This is our little home in the clouds.|友達には小藍や Pegasus Bluie と呼ばれています。ここはみんなで過ごす雲の上の家です。|친구들은 저를 샤오란 또는 Pegasus Bluie라고 불러요. 여기는 친구들과 함께하는 구름 위의 집이에요.|Meine Freunde nennen mich auch Pegasus Bluie. Hier oben in den Wolken sind wir zu Hause.|Mes amis m’appellent aussi Pegasus Bluie. Voici notre petit chez-nous dans les nuages.|Gli amici mi chiamano anche Pegasus Bluie. Questa è la nostra casetta tra le nuvole.",
  album: "小蓝的画册|小藍的畫冊|Skyblue’s sketchbook|スカイブルーの画集|스카이블루의 그림책|Skyblues Skizzenbuch|Le carnet de Skyblue|L’album di Skyblue",
  gallery: "更多作品|更多作品|Full gallery|もっと見る|전체 갤러리|Zur Galerie|Voir la galerie|Apri la galleria",
  art0: "趴在云朵上|趴在雲朵上|On a cloud|雲の上で|구름 위에서|Auf einer Wolke|Sur un nuage|Su una nuvola",
  art1: "飞行准备！|飛行準備！|Ready for takeoff!|離陸準備！|이륙 준비!|Bereit zum Abflug!|Prêt au décollage !|Pronti al decollo!",
  art2: "你好呀|你好呀|Hello there|こんにちは|안녕|Hallöchen|Coucou|Ciao!",
  close: "关闭|關閉|Close|閉じる|닫기|Schließen|Fermer|Chiudi",
  bio: "我住在上海，喜欢画画、听音乐，旅行时总想带上 Lyra 布偶一起拍照。你也喜欢小马的话，欢迎来打个招呼！|我住在上海，喜歡畫畫、聽音樂，旅行時總想帶上 Lyra 布偶一起拍照。你也喜歡小馬的話，歡迎來打個招呼！|I live in Shanghai. I draw, listen to music and take photos of my Lyra plush on trips. If you like ponies too, come say hi!|上海で暮らしています。絵と音楽が好きで、旅先ではライラのぬいぐるみと写真を撮ります。ポニーが好きな方、気軽に声をかけてね！|상하이에 살아요. 그림과 음악을 좋아하고 여행지에서는 라이라 인형과 사진을 찍어요. 포니를 좋아한다면 인사해 주세요!|Ich lebe in Shanghai, zeichne und höre gern Musik. Auf Reisen fotografiere ich mein Lyra-Plüschtier. Du magst auch Ponys? Sag gern Hallo!|J’habite à Shanghai. J’aime dessiner, écouter de la musique et photographier ma peluche Lyra en voyage. Si tu aimes les poneys, viens me faire un coucou !|Vivo a Shanghai. Amo disegnare, ascoltare musica e fotografare il mio peluche di Lyra in viaggio. Se ami i pony, passa a salutarmi!",
  friendBlog: "夏夜流萤|夏夜流螢|Firefly’s blog|夏夜流萤のブログ|Firefly의 블로그|Fireflys Blog|Le blog de Firefly|Il blog di Firefly",
  invite: "交换友链|交換友鏈|Swap links|相互リンク|링크 교환|Links tauschen|Échanger des liens|Scambiamo link",
  siteLead: "从云中城的小屋出发，去小马国各处逛逛。|從雲中城的小屋出發，去小馬國各處逛逛。|Start at my cottage and explore Equestria with me.|雲の上の家から、エクエストリアを巡ってみよう。|구름 위 오두막에서 출발해 이퀘스트리아를 둘러봐요.|Komm mit auf eine Reise von meiner Wolkenhütte durch Equestria.|Partons de ma petite maison pour explorer Equestria.|Dalla mia casetta sulle nuvole, esploriamo Equestria insieme.",
  siteCount: "个站点|個站點|sites|サイト|개 사이트|Websites|sites|siti",
  groupLead: "点击群号即可复制，再到 QQ 搜索加群。|點擊群號即可複製，再到 QQ 搜尋加群。|Copy a group number and look it up in QQ to join.|番号をタップしてコピーし、QQ で検索してください。|번호를 눌러 복사한 뒤 QQ에서 검색해 가입하세요.|Kopiere eine Gruppennummer und suche in QQ danach, um beizutreten.|Copie le numéro du groupe et cherche-le sur QQ pour le rejoindre.|Copia il numero del gruppo e cercalo su QQ per unirti.",
  search: "搜索群名或 QQ 群号|搜尋群名或 QQ 群號|Search by group name or QQ number|グループ名または QQ 番号で検索|그룹 이름 또는 QQ 번호 검색|Name oder QQ-Nummer suchen|Nom ou numéro de groupe QQ|Cerca nome o numero QQ",
  copy: "复制群号|複製群號|Copy number|番号をコピー|번호 복사|Nummer kopieren|Copier le numéro|Copia numero",
  copied: "群号已复制|群號已複製|Number copied|コピーしました|복사 완료|Nummer kopiert|Numéro copié|Numero copiato",
  manual: "请手动复制群号|請手動複製群號|Copy this number manually|手動でコピーしてください|직접 복사해 주세요|Bitte manuell kopieren|Copie le numéro manuellement|Copia manualmente il numero",
  empty: "没有找到匹配的群聊|沒有找到符合的群聊|No groups found|該当するグループがありません|검색 결과가 없어요|Keine Gruppen gefunden|Aucun groupe trouvé|Nessun gruppo trovato",
  all: "全部|全部|All|すべて|전체|Alle|Tous|Tutti",
  local: "同城聚会|同城聚會|Local meetups|地域とオフ会|지역 모임|Vor Ort|Rencontres|Incontri",
  hobby: "兴趣创作|興趣創作|Hobbies|趣味と創作|취미와 창작|Hobbys|Loisirs|Hobby",
  study: "学习交流|學習交流|Study|学び|공부|Lernen|Études|Studio",
  project: "项目|專案|Projects|プロジェクト|프로젝트|Projekte|Projets|Progetti",
  chat: "日常聊天|日常聊天|Chat|雑談|수다|Plaudern|Discussions|Chiacchiere",
  noteAI: "小马爱好者的 AI 交流群|小馬愛好者的 AI 交流群|AI for pony fans|ポニーファンの AI 交流会|포니 팬을 위한 AI 모임|KI für Ponyfans|IA pour les fans de poneys|IA per gli appassionati di pony",
  noteTrip: "旅游与布偶拍照群|旅遊與布偶拍照群|Travel and plush photography|旅とぬい撮り|여행과 인형 사진|Reisen und Plüschfotos|Voyages et photos de peluches|Viaggi e foto di peluche",
  noteShared: "旧站两项共用同一群号，待核实|舊站兩項共用同一群號，待核實|Two older listings share this number, pending verification.|旧サイトの2件は同じ番号です。確認中です。|기존 두 항목의 번호가 같아 확인 중입니다.|Zwei ältere Einträge teilen diese Nummer. Prüfung steht aus.|Deux anciennes fiches ont ce numéro en commun. À vérifier.|Due voci precedenti usano lo stesso numero. Da verificare.",
};

export function translate(line, index) {
  const values = line.split("|");
  if (values.length !== languages.length || values.some(v => !v)) throw Error(line);
  return values[index];
}

export function words(index) {
  return Object.fromEntries(Object.entries(rows).map(([key, line]) => [key, translate(line, index)]));
}

/*
 * translations.js
 * --------------------------------------------------------------------------
 * Все тексты сайта на трёх языках: kz (қазақша), ru (русский), en (English).
 *
 * КАК ПОЛЬЗОВАТЬСЯ:
 *  - В HTML текст помечается атрибутом data-i18n="ключ" (например data-i18n="intro.slogan").
 *  - Вложенные ключи разделяются точкой: "intro.stats.years.label".
 *  - Атрибуты (alt, placeholder, aria-label и т.п.) задаются через
 *    data-i18n-attr="attr:ключ" (можно несколько через запятую: "alt:foo,aria-label:bar").
 *  - Списки (таймлайн, культуры, поголовье, публикации) хранятся массивами и
 *    отрисовываются динамически в main.js — менять нужно прямо здесь.
 *
 * ВАЖНО: сейчас все значения — ЗАГЛУШКИ с пометкой языка ([RU]/[KZ]/[EN]).
 * Просто впишите сюда реальный контент, структуру ключей менять не нужно.
 * --------------------------------------------------------------------------
 */

const translations = {
  /* ===================== РУССКИЙ ===================== */
  ru: {
    meta: { title: "ТОО «Степное» — аграрное предприятие" },

    nav: {
      home: "Главная",
      history: "История",
      activities: "Направления",
      crops: "Растениеводство",
      livestock: "Животноводство",
      director: "Руководитель",
      contacts: "Контакты"
    },

    intro: {
      name: "ТОО «Степное»",
      heroTitle: "СТЕПНОЕ",
      slogan: "Корни — в земле, сила — в людях",
      scroll: "Листать вниз",
      stats: {
        years:     { label: "лет на рынке", prefix: "более " },
        hectares:  { label: "гектаров земли" },
        arable:    { label: "гектаров пашни" },
        pasture:   { label: "гектаров пастбищ" }
      }
    },

    history: {
      title: "История",
      subtitle: "От целины до наших дней",
      p1: "История ТОО «Степное» началась в декабре 1954 года, когда в костанайскую степь приехали первоцелинники — люди, поднимавшие новые земли с нуля. Так был основан совхоз «Степной», раскинувшийся почти на 28 тысяч гектаров, а вместе с ним выросло и само село. С тех пор судьба хозяйства неотделима от судьбы людей, которые здесь живут и работают. В трудные 1990-е, когда многие хозяйства распадались, «Степное» удержал Амангельды Бримжанович Испергенов. Сын простого конюха из посёлка Макан, он прошёл путь от агронома бригады до директора, отдал предприятию около сорока лет и в самые тяжёлые годы сохранил главное — землю, коллектив и веру людей в завтрашний день.",
      p2: "В 1998 году хозяйство обрело новую форму - было образовано ТОО «Степное». А в 2015-м дело перешло к старшему сыну, Арману Испергенову, который вырос в этом хозяйстве и прошёл в нём все ступени - от заведующего током до руководителя. Сегодня «Степное» — крепкое предприятие, где растениеводство и животноводство идут рука об руку, а традиции, заложенные отцом, живут в работе сына. Здесь по-прежнему верят: настоящая сила хозяйства - в людях, чьи корни в этой земле.",
      timelineTitle: "Ключевые вехи",
      timeline: [
        { year: "1954", text: "Первоцелинники основали совхоз и село Степное" },
        { year: "1996", text: "Амангельды Испергенов возглавил хозяйство" },
        { year: "1998", text: "Образовано ТОО «Степное»" },
        { year: "2015", text: "Дело принял Арман Испергенов" },
        { year: "Сегодня", text: "Растениеводство, животноводство, племенное дело" }
      ],
      sourcesTitle: "Источники",
      sources: [
        { text: "Книга «Степной — мой край родной»", url: "https://www.calameo.com/read/005633987784b2f2192e6" },
        { text: "Электронная энциклопедия села Степное (Житикаринская районная библиотека)", url: "http://docplayer.ru/26916731-Stepnoe-selosynyn'-elektrondyk'-enciklopediyasy.html" }
      ]
    },

    activities: {
      title: "Чем мы занимаемся",
      lead: "[RU] Короткое вступление: два основных направления нашей работы.",
      crops:     { title: "Растениеводство", text: "[RU] Краткое описание направления растениеводства." },
      livestock: { title: "Животноводство", text: "[RU] Краткое описание направления животноводства." },
      cta: "Подробнее"
    },

    crops: {
      title: "Растениеводство",
      lead: "Наведите курсор на культуру, чтобы узнать о ней больше.",
      intro: [
        "Растениеводство - это сердце «Степного» и то, с чего началась вся его история. Ещё в 1954-м первоцелинники пришли в эту степь за хлебом, подняли новые земли и с тех пор поле остаётся главным делом хозяйства.",
        "За десятилетия работы здесь сложилась своя школа земледелия: грамотный севооборот, чистые поля и сорта, отобранные под местные условия. Такой подход год за годом даёт стабильный, качественный урожай - это результат опыта, переданного от поколения к поколению, и настоящего знания родной земли.",
        "«Степное» растит хлеб с уважением к земле и работает вдолгую - на результат, которым можно гордиться."
      ],
      items: [
        { name: "Пшеница",  img: "assets/images/crop-wheat.png",     info: "Главная культура хозяйства и гордость степи. Основа урожая и визитная карточка «Степного»." },
        { name: "Овёс",     img: "assets/images/crop-oats.png",      info: "Надёжная зерновая культура, ценная и как продовольствие, и как корм для собственного животноводства." },
        { name: "Сафлор",   img: "assets/images/crop-safflower.png", info: "Засухоустойчивая масличная культура, будто созданная для жаркого и сухого юга области; ценится за масло." },
        { name: "Лён",      img: "assets/images/crop-flax.png",      info: "Масличный лён — одна из самых рентабельных и экспортно-востребованных культур последних лет." },
        { name: "Чечевица", img: "assets/images/crop-lentils.png",   info: "Востребованная бобовая культура, которая вдобавок обогащает почву азотом и оздоравливает севооборот." },
        { name: "Подсолнух",img: "assets/images/crop-sunflower.png", info: "Масличная культура, дающая и товарное зерно, и ценное растительное масло." }
      ]
    },

    livestock: {
      title: "Животноводство",
      lead: "Наведите курсор на животное, чтобы узнать о породе больше.",
      intro: [
        "Животноводство — вторая опора «Степного». Рядом с полем хозяйство держит собственное стадо, а корма для него растит та же степь: часть урожая идёт на зерно, часть — на прокорм скота.",
        "Ставка сделана на породы, проверенные степью: выносливые, приспособленные к резко континентальному климату и круглогодичному выпасу. Это не только мясо и продукция, но и вклад «Степного» в племенное животноводство региона."
      ],
      items: [
        { name: "КРС",              breed: "Казахская белоголовая", count: "1000", unit: "голов", img: "assets/images/livestock-cattle.png",    note: 1, info: "Мясная гордость хозяйства: тысяча голов, приспособленных к жизни в открытой степи круглый год. Даёт нежное мраморное мясо." },
        { name: "Овцы",             breed: "Эдильбаевская",         count: "300",  unit: "голов", img: "assets/images/livestock-sheep.png",      info: "Курдючная порода — крепкая и неприхотливая, легко нагуливает вес на степном пастбище. Ценится за мясо и сало." },
        { name: "Лошади",           breed: "Мугалжарская",          count: "300",  unit: "голов", img: "assets/images/livestock-horse.png",      info: "Рабочая казахская порода из отрогов Мугалжарских гор. Вынослива, зимует на тебенёвке — сама добывает корм из-под снега." },
        { name: "Скаковые лошади",  breed: "Костанайская",          count: "60",   unit: "голов", img: "assets/images/livestock-racehorse.png",  info: "Верховая порода, выведенная в Костанайской области. Резвая и статная — гордость конюшни хозяйства." }
      ],
      noteTitle: "О породе",
      note: "¹ Казахская белоголовая — отечественная мясная порода, выведенная в Казахстане в 1930–1950-х годах скрещиванием местного казахского и калмыцкого скота с герефордами. От герефордов ей досталась характерная белая голова, а от степных предков — выносливость: порода круглый год пасётся в открытой степи, одинаково легко переносит и летний зной, и зимние морозы, даёт нежное мраморное мясо. Разведение казахской белоголовой — гордость «Степного» и его вклад в племенное животноводство региона."
    },

    director: {
      title: "Руководитель",
      name: "Испергенов Арман Амангельдинович",
      role: "Директор ТОО «Степное»",
      bio1: "Руководит «Степным» с 2015 года. В хозяйстве с 1999 года — прошёл путь от заведующего током до директора, освоив производство на всех уровнях.",
      bio2: "Продолжает дело, основанное отцом. Делает ставку на грамотный севооборот, подбор сортов и технологий, семеноводство и племенное животноводство.",
      stats: {
        lead:        { label: "руководит хозяйством" },
        experience:  { label: "лет в сельском хозяйстве" },
        enterprises: { label: "предприятия под управлением" }
      },
      quote: "Сорта и технологии подбираю под нашу землю — то, что годами доказывает результат на наших полях.",
      quoteAuthor: "— Арман Испергенов",
      pubTitle: "Публикации",
      readMore: "Читать в источнике",
      pubs: [
        { title: "Саратовские сорта на юге Костанайской области показывают себя лучше омских", source: "журнал «Агробизнес. Казахстан»", url: "https://agbz.kz/arman-ispergenov-saratovskie-sorta-na-juge-kostanajskoj-oblasti-pokazyvajut-sebya-luchshe-omskih/" }
      ]
    },

    contacts: {
      title: "Контакты",
      nameLabel: "Контактное лицо",
      phoneLabel: "Телефон",
      whatsappLabel: "WhatsApp",
      addressLabel: "Адрес",
      hoursLabel: "Режим работы",
      name: "Испергенова А. А.",
      phone: "+7 777 441-77-42",
      whatsapp: "+7 777 441-77-42",
      address: "Костанайская обл., Житикаринский р-н, с. Степное",
      hours: "[RU] Пн–Пт, 09:00–18:00"
    },

    footer: {
      rights: "Все права защищены."
    },

    lang: { kz: "ҚАЗ", ru: "РУС", en: "ENG" }
  },

  /* ===================== ҚАЗАҚША ===================== */
  kz: {
    meta: { title: "«Степное» ЖШС — агроөнеркәсіптік кәсіпорын" },

    nav: {
      home: "Басты бет",
      history: "Тарих",
      activities: "Бағыттар",
      crops: "Өсімдік шаруашылығы",
      livestock: "Мал шаруашылығы",
      director: "Басшы",
      contacts: "Байланыс"
    },

    intro: {
      name: "«Степное» ЖШС",
      heroTitle: "СТЕПНОЕ",
      slogan: "Тамыры — жерде, қуаты — адамдарда",
      scroll: "Төмен қарай",
      stats: {
        years:     { label: "жылдан астам нарықта", prefix: "" },
        hectares:  { label: "гектар жер" },
        arable:    { label: "гектар егістік" },
        pasture:   { label: "гектар жайылым" }
      }
    },

    history: {
      title: "Тарих",
      subtitle: "Тың игеруден бүгінгі күнге дейін",
      p1: "«Степное» ЖШС-нің тарихы 1954 жылдың желтоқсанында, Қостанай даласына тыңгерлер — жаңа жерді нөлден көтерген адамдар келгенде басталды. Осылай «Степной» совхозы құрылды, ол шамамен 28 мың гектарға жайылды, онымен бірге ауылдың өзі де өсті. Содан бері шаруашылықтың тағдыры осында тұрып, еңбек ететін адамдардың тағдырынан ажырамайды. Көп шаруашылық тарап жатқан қиын 1990 жылдары «Степноены» Амангелді Брімжанұлы Испергенов сақтап қалды. Мақан кентіндегі қарапайым жылқышының ұлы ол бригада агрономынан директорға дейінгі жолдан өтіп, кәсіпорынға қырық жылдай қызмет етті және ең ауыр жылдары ең бастысын — жерді, ұжымды және адамдардың ертеңгі күнге сенімін сақтап қалды.",
      p2: "1998 жылы шаруашылық жаңа түрге ие болды — «Степное» ЖШС құрылды. Ал 2015 жылы іс үлкен ұлы Арман Испергеновке көшті, ол осы шаруашылықта өсіп, барлық сатыдан — ток меңгерушісінен басшыға дейін өтті. Бүгінде «Степное» — өсімдік шаруашылығы мен мал шаруашылығы қатар дамыған берік кәсіпорын, әке салған дәстүр ұл ісінде жалғасуда. Мұнда әлі күнге дейін сенеді: шаруашылықтың нағыз күші — тамыры осы жерде жатқан адамдарда.",
      timelineTitle: "Негізгі кезеңдер",
      timeline: [
        { year: "1954", text: "Тыңгерлер совхоз бен Степное ауылын құрды" },
        { year: "1996", text: "Амангелді Испергенов шаруашылықты басқарды" },
        { year: "1998", text: "«Степное» ЖШС құрылды" },
        { year: "2015", text: "Істі Арман Испергенов қабылдады" },
        { year: "Бүгін", text: "Өсімдік шаруашылығы, мал шаруашылығы, асыл тұқым ісі" }
      ],
      sourcesTitle: "Дереккөздер",
      sources: [
        { text: "«Степной — менің туған өлкем» кітабы", url: "https://www.calameo.com/read/005633987784b2f2192e6" },
        { text: "Степное ауылының электронды энциклопедиясы (Жітіқара аудандық кітапханасы)", url: "http://docplayer.ru/26916731-Stepnoe-selosynyn'-elektrondyk'-enciklopediyasy.html" }
      ]
    },

    activities: {
      title: "Біз немен айналысамыз",
      lead: "[KZ] Қысқаша кіріспе: жұмысымыздың екі негізгі бағыты.",
      crops:     { title: "Өсімдік шаруашылығы", text: "[KZ] Өсімдік шаруашылығы бағытының қысқаша сипаттамасы." },
      livestock: { title: "Мал шаруашылығы", text: "[KZ] Мал шаруашылығы бағытының қысқаша сипаттамасы." },
      cta: "Толығырақ"
    },

    crops: {
      title: "Өсімдік шаруашылығы",
      lead: "Дақыл туралы көбірек білу үшін курсорды апарыңыз.",
      intro: [
        "Өсімдік шаруашылығы — «Степноенің» жүрегі әрі оның бүкіл тарихы басталған бастау. Әлі 1954 жылы тыңгерлер осы далаға нан іздеп келіп, жаңа жерлерді көтерді — содан бері егіс хозяйствоның басты ісі болып қала береді.",
        "Ондаған жыл жұмыс барысында мұнда өзіндік егіншілік мектебі қалыптасты: сауатты ауыспалы егіс, таза алқаптар және жергілікті жағдайға бейімделген сорттар. Мұндай тәсіл жылдан жылға тұрақты, сапалы өнім береді — бұл ұрпақтан ұрпаққа берілген тәжірибенің және туған жерді шынайы білудің жемісі.",
        "«Степное» нанды жерге құрметпен өсіреді әрі ұзақ мерзімге — мақтан етерлік нәтижеге жұмыс істейді."
      ],
      items: [
        { name: "Бидай",      img: "assets/images/crop-wheat.png",     info: "Шаруашылықтың басты дақылы әрі даланың мақтанышы. Өнімнің негізі әрі «Степноенің» бет-бейнесі." },
        { name: "Сұлы",       img: "assets/images/crop-oats.png",      info: "Сенімді дәнді дақыл, әрі азық-түлік, әрі өз мал шаруашылығына жем ретінде құнды." },
        { name: "Мақсары",    img: "assets/images/crop-safflower.png", info: "Құрғақшылыққа төзімді майлы дақыл, облыстың ыстық әрі құрғақ оңтүстігіне арналғандай; майы үшін бағаланады." },
        { name: "Зығыр",      img: "assets/images/crop-flax.png",      info: "Майлы зығыр — соңғы жылдардағы ең рентабельді әрі экспортқа сұранысты дақылдардың бірі." },
        { name: "Жасымық",    img: "assets/images/crop-lentils.png",   info: "Сұранысқа ие бұршақ дақылы, оның үстіне топырақты азотпен байытып, ауыспалы егісті сауықтырады." },
        { name: "Күнбағыс",   img: "assets/images/crop-sunflower.png", info: "Майлы дақыл, әрі тауарлық дән, әрі құнды өсімдік майын береді." }
      ]
    },

    livestock: {
      title: "Мал шаруашылығы",
      lead: "Тұқым туралы көбірек білу үшін курсорды жануарға апарыңыз.",
      intro: [
        "Мал шаруашылығы — «Степноенің» екінші тірегі. Егіспен қатар шаруашылық өз отарын ұстайды, ал оған азықты сол дала өсіреді: өнімнің бір бөлігі — дән, бір бөлігі — малға жем.",
        "Далада сыналған тұқымдарға сүйенеді: төзімді, күрт континенттік климатқа әрі жыл бойы жайылымға бейімделген. Бұл тек ет пен өнім ғана емес, «Степноенің» өңірдегі асыл тұқымды мал шаруашылығына қосқан үлесі."
      ],
      items: [
        { name: "ІҚМ",         breed: "Қазақтың ақбас тұқымы", count: "1000", unit: "бас", img: "assets/images/livestock-cattle.png",    note: 1, info: "Шаруашылықтың ет мақтанышы: далада жыл бойы жайылуға бейім мың бас. Жұмсақ мраморлы ет береді." },
        { name: "Қой",         breed: "Еділбай тұқымы",        count: "300",  unit: "бас", img: "assets/images/livestock-sheep.png",      info: "Құйрықты тұқым — берік әрі талғамсыз, дала жайылымында тез семіреді. Еті мен майы үшін бағаланады." },
        { name: "Жылқы",       breed: "Мұғалжар тұқымы",       count: "300",  unit: "бас", img: "assets/images/livestock-horse.png",      info: "Мұғалжар тауының баурайынан шыққан жұмысшы қазақ тұқымы. Төзімді, қыста тебіндеп, қар астынан азық табады." },
        { name: "Бәйге аттары", breed: "Қостанай тұқымы",      count: "60",   unit: "бас", img: "assets/images/livestock-racehorse.png",  info: "Қостанай облысында шығарылған салт мінер тұқым. Жүйрік әрі сымбатты — шаруашылық ат қорасының мақтанышы." }
      ],
      noteTitle: "Тұқым туралы",
      note: "¹ Қазақтың ақбас тұқымы — 1930–1950 жылдары Қазақстанда жергілікті қазақ және қалмақ малын герефордпен шағылыстырудан шығарылған отандық ет тұқымы. Герефордтан оған тән ақ бас, ал дала бабаларынан төзімділік дарыған: тұқым жыл бойы ашық далада жайылады, жазғы аптап пен қысқы аязды бірдей жеңіл көтереді, жұмсақ мраморлы ет береді. Қазақтың ақбас тұқымын өсіру — «Степноенің» мақтанышы әрі өңірдегі асыл тұқымды мал шаруашылығына қосқан үлесі."
    },

    director: {
      title: "Басшы",
      name: "[KZ] Испергенов Арман Амангельдинович",
      role: "[KZ] Директор ТОО «Степное»",
      bio1: "[KZ] Руководит «Степным» с 2015 года. В хозяйстве с 1999 года — прошёл путь от заведующего током до директора, освоив производство на всех уровнях.",
      bio2: "[KZ] Продолжает дело, основанное отцом. Делает ставку на грамотный севооборот, подбор сортов и технологий, семеноводство и племенное животноводство.",
      stats: {
        lead:        { label: "[KZ] руководит хозяйством" },
        experience:  { label: "[KZ] лет в сельском хозяйстве" },
        enterprises: { label: "[KZ] предприятия под управлением" }
      },
      quote: "[KZ] Сорта и технологии подбираю под нашу землю — то, что годами доказывает результат на наших полях.",
      quoteAuthor: "— Арман Испергенов",
      pubTitle: "Жарияланымдар",
      readMore: "Дереккөзден оқу",
      pubs: [
        { title: "[KZ] Саратовские сорта на юге Костанайской области показывают себя лучше омских", source: "[KZ] журнал «Агробизнес. Казахстан»", url: "https://agbz.kz/arman-ispergenov-saratovskie-sorta-na-juge-kostanajskoj-oblasti-pokazyvajut-sebya-luchshe-omskih/" }
      ]
    },

    contacts: {
      title: "Байланыс",
      nameLabel: "Байланыс тұлғасы",
      phoneLabel: "Телефон",
      whatsappLabel: "WhatsApp",
      addressLabel: "Мекенжай",
      hoursLabel: "Жұмыс уақыты",
      name: "Испергенова А. А.",
      phone: "+7 777 441-77-42",
      whatsapp: "+7 777 441-77-42",
      address: "Қостанай обл., Жітіқара ауд., Степное а.",
      hours: "[KZ] Дс–Жм, 09:00–18:00"
    },

    footer: {
      rights: "Барлық құқықтар қорғалған."
    },

    lang: { kz: "ҚАЗ", ru: "РУС", en: "ENG" }
  },

  /* ===================== ENGLISH ===================== */
  en: {
    meta: { title: "Stepnoe LLP — Agricultural Enterprise" },

    nav: {
      home: "Home",
      history: "History",
      activities: "What we do",
      crops: "Crop farming",
      livestock: "Livestock",
      director: "Director",
      contacts: "Contacts"
    },

    intro: {
      name: "Stepnoe LLP",
      heroTitle: "STEPNOE",
      slogan: "Roots in the soil, strength in the people",
      scroll: "Scroll down",
      stats: {
        years:     { label: "years on the market", prefix: "over " },
        hectares:  { label: "hectares of land" },
        arable:    { label: "hectares of arable land" },
        pasture:   { label: "hectares of pasture" }
      }
    },

    history: {
      title: "History",
      subtitle: "From the Virgin Lands to the present day",
      p1: "The history of Stepnoe LLP began in December 1954, when the first virgin-land settlers came to the Kostanay steppe — people who raised new lands from scratch. This is how the Stepnoy state farm was founded, spanning almost 28 thousand hectares, and the village itself grew along with it. Since then the fate of the farm has been inseparable from the fate of the people who live and work here. In the hard 1990s, when many farms were falling apart, Stepnoe was held together by Amangeldy Brimzhanovich Ispergenov. The son of a simple stableman from the village of Makan, he rose from a brigade agronomist to director, gave the enterprise about forty years, and in the toughest years preserved the most important thing — the land, the team, and the people's faith in tomorrow.",
      p2: "In 1998 the farm took on a new form — Stepnoe LLP was established. And in 2015 the business passed to his eldest son, Arman Ispergenov, who grew up on this farm and worked his way through every step — from grain-floor manager to head of the enterprise. Today Stepnoe is a strong enterprise where crop farming and livestock go hand in hand, and the traditions laid down by the father live on in the work of the son. Here people still believe: the true strength of the farm lies in the people whose roots are in this land.",
      timelineTitle: "Key milestones",
      timeline: [
        { year: "1954", text: "Virgin-land settlers founded the state farm and the village of Stepnoe" },
        { year: "1996", text: "Amangeldy Ispergenov took charge of the farm" },
        { year: "1998", text: "Stepnoe LLP established" },
        { year: "2015", text: "Arman Ispergenov took over the business" },
        { year: "Today", text: "Crop farming, livestock, pedigree breeding" }
      ],
      sourcesTitle: "Sources",
      sources: [
        { text: "Book “Stepnoy — My Native Land”", url: "https://www.calameo.com/read/005633987784b2f2192e6" },
        { text: "Electronic encyclopedia of Stepnoe village (Zhitikara District Library)", url: "http://docplayer.ru/26916731-Stepnoe-selosynyn'-elektrondyk'-enciklopediyasy.html" }
      ]
    },

    activities: {
      title: "What we do",
      lead: "[EN] A short intro: the two main directions of our work.",
      crops:     { title: "Crop farming", text: "[EN] Short description of the crop farming direction." },
      livestock: { title: "Livestock", text: "[EN] Short description of the livestock direction." },
      cta: "Learn more"
    },

    crops: {
      title: "Crop farming",
      lead: "Hover over a crop to learn more about it.",
      intro: [
        "Crop farming is the heart of Stepnoe and where its whole story began. Back in 1954 the virgin-land settlers came to this steppe for grain and raised new lands — and ever since, the field has remained the farm's main business.",
        "Over decades of work, a school of farming took shape here: sound crop rotation, clean fields, and varieties selected for local conditions. Year after year this approach yields a stable, high-quality harvest — the result of experience passed down through generations and a true knowledge of the native land.",
        "Stepnoe grows grain with respect for the land and works for the long term — for a result to be proud of."
      ],
      items: [
        { name: "Wheat",     img: "assets/images/crop-wheat.png",     info: "The farm's main crop and the pride of the steppe. The foundation of the harvest and Stepnoe's calling card." },
        { name: "Oats",      img: "assets/images/crop-oats.png",      info: "A reliable cereal, valuable both as food and as feed for our own livestock." },
        { name: "Safflower", img: "assets/images/crop-safflower.png", info: "A drought-resistant oilseed crop, as if made for the hot, dry south of the region; prized for its oil." },
        { name: "Flax",      img: "assets/images/crop-flax.png",      info: "Oil flax — one of the most profitable and export-demanded crops of recent years." },
        { name: "Lentils",   img: "assets/images/crop-lentils.png",   info: "A sought-after legume that also enriches the soil with nitrogen and improves crop rotation." },
        { name: "Sunflower", img: "assets/images/crop-sunflower.png", info: "An oilseed crop yielding both marketable grain and valuable vegetable oil." }
      ]
    },

    livestock: {
      title: "Livestock",
      lead: "Hover over an animal to learn more about its breed.",
      intro: [
        "Livestock is Stepnoe's second pillar. Alongside the field, the farm keeps its own herd, and the same steppe grows its feed: part of the harvest becomes grain, part becomes fodder.",
        "The farm relies on breeds proven by the steppe: hardy, suited to a sharply continental climate and year-round grazing. Beyond meat and produce, this is Stepnoe's contribution to the region's pedigree breeding."
      ],
      items: [
        { name: "Cattle",     breed: "Kazakh Whitehead", count: "1000", unit: "head", img: "assets/images/livestock-cattle.png",    note: 1, info: "The farm's beef pride: a thousand head adapted to living in the open steppe year-round. Yields tender, marbled meat." },
        { name: "Sheep",      breed: "Edilbay",          count: "300",  unit: "head", img: "assets/images/livestock-sheep.png",      info: "A fat-tailed breed — sturdy and undemanding, it fattens easily on steppe pasture. Prized for its meat and fat." },
        { name: "Horses",     breed: "Mugalzhar",        count: "300",  unit: "head", img: "assets/images/livestock-horse.png",      info: "A working Kazakh breed from the foothills of the Mugalzhar mountains. Hardy, it winters by foraging feed from under the snow." },
        { name: "Racehorses", breed: "Kostanay",         count: "60",   unit: "head", img: "assets/images/livestock-racehorse.png",  info: "A saddle breed developed in the Kostanay region. Swift and stately — the pride of the farm's stable." }
      ],
      noteTitle: "About the breed",
      note: "¹ The Kazakh Whitehead is a native beef breed developed in Kazakhstan in the 1930s–1950s by crossing local Kazakh and Kalmyk cattle with Herefords. From the Herefords it inherited its distinctive white face; from its steppe ancestors, its hardiness: the breed grazes the open steppe year-round, withstands both summer heat and winter frost, and yields tender, marbled meat. Raising the Kazakh Whitehead is Stepnoe's pride and its contribution to the region's pedigree breeding."
    },

    director: {
      title: "Director",
      name: "[EN] Испергенов Арман Амангельдинович",
      role: "[EN] Директор ТОО «Степное»",
      bio1: "[EN] Руководит «Степным» с 2015 года. В хозяйстве с 1999 года — прошёл путь от заведующего током до директора, освоив производство на всех уровнях.",
      bio2: "[EN] Продолжает дело, основанное отцом. Делает ставку на грамотный севооборот, подбор сортов и технологий, семеноводство и племенное животноводство.",
      stats: {
        lead:        { label: "[EN] руководит хозяйством" },
        experience:  { label: "[EN] лет в сельском хозяйстве" },
        enterprises: { label: "[EN] предприятия под управлением" }
      },
      quote: "[EN] Сорта и технологии подбираю под нашу землю — то, что годами доказывает результат на наших полях.",
      quoteAuthor: "— Arman Ispergenov",
      pubTitle: "Publications",
      readMore: "Read at source",
      pubs: [
        { title: "[EN] Саратовские сорта на юге Костанайской области показывают себя лучше омских", source: "[EN] журнал «Агробизнес. Казахстан»", url: "https://agbz.kz/arman-ispergenov-saratovskie-sorta-na-juge-kostanajskoj-oblasti-pokazyvajut-sebya-luchshe-omskih/" }
      ]
    },

    contacts: {
      title: "Contacts",
      nameLabel: "Contact person",
      phoneLabel: "Phone",
      whatsappLabel: "WhatsApp",
      addressLabel: "Address",
      hoursLabel: "Working hours",
      name: "A. A. Ispergenova",
      phone: "+7 777 441-77-42",
      whatsapp: "+7 777 441-77-42",
      address: "Kostanay reg., Zhitikara distr., Stepnoe village",
      hours: "[EN] Mon–Fri, 09:00–18:00"
    },

    footer: {
      rights: "All rights reserved."
    },

    lang: { kz: "ҚАЗ", ru: "РУС", en: "ENG" }
  }
};

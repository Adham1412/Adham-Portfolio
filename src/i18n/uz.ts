import type { TranslationDictionary } from './types';

export const uz: TranslationDictionary = {
  seo: {
    title: 'ADHAM. — Adham Ochilov | Sun’iy intellekt va raqamli mahsulotlar',
    description:
      'Adham Ochilovning shaxsiy portfoliosi. Sun’iy intellektga asoslangan dasturlar, avtomatlashtirish tizimlari, Telegram botlar va veb-mahsulotlar.',
  },
  a11y: {
    skipToContent: 'Asosiy mazmunga o‘tish',
    languageSelector: 'Tilni tanlash',
    primaryNav: 'Asosiy navigatsiya',
    mobileNav: 'Mobil navigatsiya',
    openProjectDetails: 'Loyiha tafsilotlarini ochish',
    closeModal: 'Oynani yopish',
    copyEmail: 'Elektron pochtani nusxalash',
    copied: 'Nusxalandi',
    visitWebsite: 'Saytga o‘tish',
    viewGithub: 'GitHub sahifasi',
    switchToLight: 'Kunduzgi rejimga o‘tish',
    themeSelector: 'Ko‘rinish rejimini tanlash',
    themeLight: 'Kunduzgi rejim',
    themeGlass: 'Shaffof galaktika rejimi',
    autoThemeClock: 'Joriy vaqt — kunduzgi va tungi rejimni avtomatik almashishiga mos',
    authorPhotoAlt: 'Adham Ochilov — muallif portreti',
  },
  nav: {
    home: 'Bosh sahifa',
    projects: 'Loyihalar',
    about: 'Haqimda',
    contact: 'Aloqa',
  },
  hero: {
    label: 'Sun’iy intellektga yo‘naltirilgan dasturchi',
    headline: 'G‘oyalarni raqamli tajribalarga aylantiraman.',
    description:
      'Sun’iy intellektga asoslangan mahsulotlar, aqlli avtomatlashtirishlar va kundalik hayotda foydali raqamli vositalar yarataman.',
    philosophy:
      'G‘oyalarni sun’iy intellekt, kod va avtomatlashtirish yordamida foydali raqamli mahsulotlarga aylantiraman.',
    ctaProjects: 'Loyihalarni ko‘rish',
    ctaConnect: 'AI tushuntirib beradi',
    locationLine: 'Sherobod, Surxondaryo · Qarshi (Kompyuter injiniringi, 4-kurs)',
    signature: {
      modes: {
        ai: {
          label: 'AI Tizimlar',
          caption: 'Bilim bazasi, muloqot va ta’lim yordamchilari',
          focus: 'Gemini · DeepSeek · OpenCV',
        },
        automation: {
          label: 'Avtomatlashtirish',
          caption: 'Telegram ekotizimlari va CI/CD jarayonlari',
          focus: 'Node.js · aiogram · GitHub Actions',
        },
        products: {
          label: 'Mahsulotlar',
          caption: 'Tezkor g‘oyadan ishlaydigan raqamli yechimgacha',
          focus: 'PostgreSQL · Veb-ilovalar · Vibe Coding',
        },
      },
      workspaceTag: 'Raqamli ish maydoni',
    },
  },
  projects: {
    sectionTitle: 'Tanlangan loyihalar',
    sectionSubtitle:
      'Sun’iy intellekt, avtomatlashtirish, Telegram botlar va veb-platformalar bo‘yicha amaliy ishlanmalar hamda konsepsiyalar.',
    designPreviewLabel: 'Tizim ko‘rinishi (konsept)',
    liveScreenshotLabel: 'Haqiqiy sayt ko‘rinishi',
    allTab: 'Barchasi',
    categories: {
      ai: 'AI va Ta’lim',
      web: 'Veb-platformalar',
      telegram: 'Telegram botlar',
      concepts: 'Konsepsiyalar',
    },
    statuses: {
      inDevelopment: 'Ishlab chiqilmoqda',
      built: 'Yaratilgan',
      deployed: 'Ishga tushirilgan',
      live: 'Faol sayt',
      concept: 'Konsepsiya',
      planned: 'Rejalashtirilgan',
    },
    showAll: 'Barcha loyihalarni ko‘rish',
    showLess: 'Qisqartirish',
    details: {
      overview: 'Umumiy tavsif',
      highlights: 'Asosiy imkoniyatlar',
      implemented: 'Amalga oshirilgan qism',
      planned: 'Rejalashtirilgan imkoniyatlar',
      stack: 'Texnologiyalar',
      links: 'Havolalar',
      scanQr: 'QR kod orqali kirish',
      noExternalLinks: 'Ushbu loyiha uchun ochiq havola hozircha biriktirilmagan.',
      previewNotice:
        'Yuqoridagi tasvir haqiqiy skrinshot emas, balki loyiha arxitekturasi asosida tayyorlangan vizual ko‘rinishdir.',
    },
    items: {
      neyroustoz: {
        categoryLabel: 'AI Ta’lim Platformasi',
        shortDescription:
          'Sun’iy intellekt yordamida o‘qitish, bilimlar bazasi va o‘quv hujjatlari bilan ishlaydigan ta’lim platformasi.',
        fullDescription:
          'NEYROUSTOZ — o‘quvchilar va mustaqil o‘rganuvchilar uchun sun’iy intellektga asoslangan ta’lim muhiti. Loyiha bosqichma-bosqich rivojlantirilmoqda.',
        highlights: [
          'Bilimlar bazasi va o‘quv hujjatlarini tizimli boshqarish',
          'PostgreSQL ma’lumotlar bazasi va AI API integratsiyasi',
          'Fanga yo‘naltirilgan o‘qitish arxitekturasi',
        ],
        implemented: [
          'AI o‘qituvchi yordamchisi prototipi',
          'Bilimlar bazasi tuzilmasi',
          'O‘quv hujjatlari bilan ishlash moduli',
        ],
        planned: [
          'AI yordamida avtomatik test tuzish',
          'Fanlar kesimida kengaytirilgan o‘quv yo‘nalishlari',
          'Ovozli o‘qitish konsepsiyasi',
        ],
      },
      hemisBot: {
        categoryLabel: 'HEMIS Talaba Boti',
        shortDescription:
          'student.kstu.uz (HEMIS) bilan ulangan Telegram bot: dars jadvali, 25 daqiqa oldin eslatma, baholar, 36 ball hisobi, davomat va PDF obektivka.',
        fullDescription:
          'Mening hemisim (@Iihhkllnnnbot) — student.kstu.uz (HEMIS) hisobiga ulanib, dars jadvali, baholar, ballar hisobi, davomat, topshiriqlar va fan resurslarini Telegram orqali boshqarish hamda avtomatik xabarnomalar olish imkonini beruvchi bot.',
        highlights: [
          'Dars jadvali: bugungi, ertangi, haftalik va keyingi hafta jadvallari; 08:00 da kunlik xabar, darsdan 25 daqiqa oldin «Ko‘rdim» tugmali eslatma va jadval o‘zgarganda darhol ogohlantirish',
          'Baholar va ballar hisobi: yangi baho qo‘yilganda tezkor bildirishnoma hamda barcha fanlardan to‘plangan ballarni (36 ball chegarasi va undan yuqori) bitta xabarda ko‘rsatish',
          'Davomat va topshiriqlar: sababli/sababsiz qoldirilgan darslar foizi, «yo‘q» belgilanganda darhol xabar, 25% chegaraga yaqinlashganda ogohlantirish va vazifa muddatlari eslatmasi',
          'Fan resurslari va boshqaruv: ma’ruza hamda taqdimotlarni yuklab olish, jonli yangilash, login/parolni almashtirish (/yangi) va admin bilan muloqot',
          'Qo‘shimcha vositalar: rasm bilan 2 betlik rasmiy PDF obektivka yaratish, Word/PPT/PDF va matnlarni yangi o‘zbek alifbosiga o‘girish hamda fayldan yakuniy test botiga o‘tish',
        ],
      },
      topmaxsulotmarket: {
        categoryLabel: 'Elektron Tijorat Vitrina Sayti',
        shortDescription:
          'Bosh sahifa, kategoriyalar kesimidagi mahsulotlar katalogi, tezkor qidiruv va miqdorni boshqaruvchi savatchaga ega onlayn vitrina sayti.',
        fullDescription:
          'TOPMAXSULOTMARKET — sof HTML, CSS va JavaScript texnologiyalarida qurilgan hamda GitHub Pages orqali joylashtirilgan tezkor onlayn mahsulotlar do‘koni.',
        highlights: [
          'Bosh sahifa va «Ko‘p sotilgan mahsulotlar» ko‘rgazmasi',
          'Elektronika, maishiy texnika va kiyim-kechak kategoriyalari hamda qidiruv paneli',
          'LocalStorage asosidagi savatcha, miqdorni (+/-) boshqarish va buyurtma xulosasi',
          'GitHub Pages hostingi va Google Search Console integratsiyasi',
        ],
      },
      avtoquizBot: {
        categoryLabel: 'Test va Quiz Boti',
        shortDescription:
          'Yakuniy nazorat imtihonlariga tayyorlanish uchun .docx, .pdf, .txt fayl yoki matndan 25 talik bo‘limlarga bo‘lingan Telegram quiz yasovchi bot.',
        fullDescription:
          'Avtoquizbot (@avtoquiztestbot) — talabalarni yakuniy nazorat (final) imtihonlariga tizimli tayyorlash uchun yaratilgan Telegram bot. Yuborilgan test fayllari yoki matnlarni tayyor interaktiv quizga aylantirib, natijalarni kuzatib borish imkonini beradi.',
        highlights: [
          'Fayl va matndan quiz: .docx, .pdf, .txt formatidagi fayllarni yoki oddiy matnli xabarlarni o‘qib savollarga ajratadi',
          '25 talik bo‘limlar: uzun testlarni 25 tadan savolli bo‘limlarga bo‘ladi; istalgan bo‘limdan boshlash yoki davom ettirish mumkin',
          'Natija va statistika: to‘g‘ri/noto‘g‘ri javoblar sonini ko‘rsatadi, oldingi mashqlar va umumiy statistikani «Mening testlarim»da saqlaydi',
          'Tayyor shablon va namuna: savol, variantlar, to‘g‘ri javob oldida # va savollar orasida ++++ belgisi; /start bosilganda namuna fayl yuboradi',
          'Qulay yordam va aloqa: /help orqali foydalanish qo‘llanmasi hamda /admin yoki «Adminga yozish» orqali murojaat imkoniyati',
        ],
      },
      valyutaBot: {
        categoryLabel: 'Valyuta va Ob-havo Boti',
        shortDescription:
          'Markaziy bank valyuta kurslari, tezkor ayirboshlash, ob-havo ma’lumoti va kunlik avtomatik xabarnomalarga ega Telegram bot (@valyuta_uz_usd_bot).',
        fullDescription:
          'Valyuta bot (@valyuta_uz_usd_bot) — foydalanuvchilarga O‘zbekiston Respublikasi Markaziy bankining dolzarb valyuta kurslarini ko‘rish, summalarni tezkor ayirboshlash, ob-havo ma’lumotlarini olish hamda kunlik eslatmalarga obuna bo‘lish imkonini beruvchi bot.',
        highlights: [
          'Valyuta kurslari va «Ayirboshlash»: Markaziy bank kurslari asosida tezkor konvertatsiya',
          'Kunlik bildirishnomalar: «Valyutani kunlik bilish» va «Ob-havoni har kuni bilish» funksiyalari',
          'Ob-havo bo‘limi: bot menyusi orqali kunlik ob-havo ko‘rsatkichlarini tezkor olish',
          'Python va asinxron aiogram kutubxonasi asosida Alwaysdata serverida joylashtirilgan',
        ],
      },
      kinobot: {
        categoryLabel: 'Media Qidiruv Boti',
        shortDescription:
          'Kino kodini yuborish orqali filmlarni Telegram ichida tez topish va olishga mo‘ljallangan bot (@kinotezzbot).',
        fullDescription:
          'KinoBot (@kinotezzbot) — foydalanuvchilarga maxsus kino kodi yuborish orqali kerakli film va media materiallarni Telegramda soniyalar ichida topish imkonini beruvchi bot.',
        highlights: [
          'Kino kodi bo‘yicha filmlarni Telegramda tezkor qidirish va yetkazib berish',
          'Tartibli media bazasi va qulay foydalanuvchi interfeysi',
        ],
      },
      ishbot: {
        categoryLabel: 'Vakansiya va Ish Topish Boti',
        shortDescription:
          'Ish beruvchilar va ish izlovchilarni bog‘lovchi, bo‘sh ish o‘rinlarini saralashga mo‘ljallangan Telegram bot (@ishbor_ishberbot).',
        fullDescription:
          'Ish beruvchi bot (@ishbor_ishberbot) — ish izlovchilar va ish beruvchilar o‘rtasida Telegram orqali tezkor aloqa hamda e’lonlar oqimini yo‘lga qo‘yishga mo‘ljallangan bot.',
        highlights: [
          'Yo‘nalishlar bo‘yicha vakansiyalarni saralash va e’lon berish',
          'Ish beruvchi va nomzodlar o‘rtasida avtomatlashtirilgan Telegram oqimi',
        ],
      },
      qarzDaftar: {
        categoryLabel: 'Biznes Hisob-Kitob Konsepsiyasi',
        shortDescription:
          'Kichik bizneslar uchun mijozlar qarzdorligini tartibli yuritish ilovasi konsepsiyasi.',
        fullDescription:
          'Node.js va PostgreSQL texnologiyalari asosida loyihalashtirilayotgan qarz va to‘lovlarni nazorat qilish tizimi.',
        highlights: [
          'Qarz yozuvlari va to‘lov tarixi tuzilmasi',
          'PostgreSQL asosidagi ishonchli ma’lumot modeli',
        ],
      },
    },
  },
  about: {
    sectionTitle: 'Men haqimda',
    headline: '4 yillik amaliy tajriba va Vibe Coding bilan g‘oyalarni jonlantiraman.',
    bio: 'Men Adham Ochilov — Kompyuter injiniringi yo‘nalishi 4-kurs talabasi hamda 4 yillik amaliy tajribaga ega mustaqil dasturchiman. Menga ayniqsa vibe coding uslubida ishlash — sun’iy intellekt bilan hamohang tarzda g‘oyani tezda jonli va foydali mahsulotga aylantirish juda yoqadi.',
    vibeCodingLead:
      'Sun’iy intellekt bilan hamohang vibe coding uslubida g‘oyadan ishlaydigan prototip va tayyor mahsulotgacha tezkor natija chiqarishga ixtisoslashganman.',
    capabilitiesTitle: 'Nimalar qila olaman',
    capabilities: [
      'Sun’iy intellektga asoslangan yordamchilar va bilim bazalari yaratish',
      'Murakkab Telegram botlar va avtomatlashtirilgan tizimlar ishlab chiqish',
      'Zamonaviy veb-ilovalar, backend va ma’lumotlar bazalarini noldan qurish',
      'Vibe coding orqali g‘oyalarni qisqa vaqtda tayyor mahsulotga aylantirish',
    ],
    helpTitle: 'Qanday yordamim tegishi mumkin',
    helpItems: [
      'Kundalik va biznes jarayonlarini avtomatlashtirishda',
      'G‘oyangizni tezda sinovdan o‘tadigan MVP yoki tayyor yechimga olib chiqishda',
      'Mavjud loyihangizga zamonaviy AI vositalari va botlarni integratsiya qilishda',
    ],
    facts: {
      locationLabel: 'Hudud',
      locationValue: 'Sherobod tumani, Surxondaryo',
      educationLabel: 'Ta’lim',
      educationValue: 'Kompyuter injiniringi (Qarshi, 4-kurs)',
      experienceLabel: 'Tajriba',
      experienceValue: '4 yillik amaliy tajriba',
      focusLabel: 'Yo‘nalish',
      focusValue: 'AI, Vibe Coding va avtomatlashtirish',
      approachLabel: 'Yondashuv',
      approachValue: 'Tezkor va amaliy raqamli mahsulotlar',
    },
  },
  tour: {
    agentButtonLabel: 'AI tushuntirish',
    agentAriaLabel: 'Men haqimda va loyihalarim bo‘ylab AI tushuntirishni boshlash',
    activeBadge: 'AI tushuntirish',
    movingTo: 'Yo‘nalishga o‘tilmoqda',
    introBadge: 'Tanishuv',
    introTitle: 'Adham Ochilov — Men haqimda',
    introSubtitle: '4 yillik tajriba · Vibe Coding · AI va raqamli yechimlar',
    introStageIdentity: 'Shaxsiy tanishuv va 4 yillik tajriba',
    introStageVibeCoding: 'Vibe Coding va ish uslubi',
    introStageCapabilities: 'Imkoniyatlar va amaliy yordam',
    introStageTransition: 'Loyihalarga o‘tilmoqda',
    stageMedia: 'Ko‘rinish va ekranlar',
    stageOverview: 'Loyiha tavsifi',
    stageDetails: 'Asosiy qismlar va imkoniyatlar',
    stageLinks: 'Havola va QR kirish',
    play: 'Davom etish',
    pause: 'To‘xtatish',
    previousProject: 'Oldingi qism',
    nextProject: 'Keyingi qism',
    closeTour: 'Gidni yopish',
    switchProjectHint: 'Bo‘lim yoki loyihaga o‘tish',
    toggleSubtitles: 'Subtitrlarni yoqish yoki o‘chirish',
    liveExplanation: 'Jonli subtitr',
    introJumpLabel: 'Men haqimda',
    closingBadge: 'Koddan tashqari & Aloqa',
    closingTitle: 'Rasmiy platformalar va ijtimoiy tarmoqlar',
    closingJumpLabel: 'Koddan tashqari',
    closingStagePlatforms: 'SOFF.UZ, DocLab va AllData platformalari',
    closingStageOfficial: 'Rasmiy faoliyat — Soliq ilovasi orqali tasdiqlanadi',
    closingStageReferrals: 'Taklif havolalari orqali qo‘shilish',
    closingStageSocials: 'Ijtimoiy tarmoqlar va bog‘lanish',
    socialChannelsHeading: 'Ijtimoiy tarmoqlar va tezkor aloqa',
  },
  expertise: {
    sectionTitle: 'Nimalar bilan shug‘ullanaman',
    sectionSubtitle: 'Asosiy texnik qiziqishlarim va amaliy ish yo‘nalishlarim.',
    items: {
      ai: {
        title: 'AI va Aqlli Tizimlar',
        description:
          'AI API integratsiyalari, aqlli yordamchilar, ta’lim va muloqot ilovalari hamda prompt injiniringi.',
      },
      software: {
        title: 'Dasturiy Ta’minot',
        description:
          'Node.js, Python va JavaScript yordamida backend tizimlar, REST API va veb-platformalar qurish.',
      },
      automation: {
        title: 'Avtomatlashtirish va Integratsiya',
        description:
          'Telegram botlar, ish jarayonlarini avtomatlashtirish, GitHub Actions va CI/CD tizimlari.',
      },
      vision: {
        title: 'Kompyuter Ko‘rishi va Ijodiy Texnologiya',
        description:
          'OpenCV, MATLAB, tasvirlarga ishlov berish va Arduino bilan amaliy tajribalar.',
      },
    },
  },
  stack: {
    sectionTitle: 'Texnologiyalar to‘plami',
    sectionSubtitle: 'Loyiha va tajribalar davomida qo‘llab kelayotgan vositalarim.',
    categories: {
      programming: 'Dasturlash tillari',
      webBackend: 'Veb va Backend',
      databases: 'Ma’lumotlar bazasi',
      aiData: 'AI va Ma’lumotlar tahlili',
      telegram: 'Telegram ekotizimi',
      infrastructure: 'Infratuzilma va Deploy',
    },
  },
  creative: {
    sectionTitle: 'Koddan tashqari',
    sectionSubtitle:
      'Texnologiyalar bilan ishlashdan tashqari, raqamli mahsulotlar yaratish, akademik hujjatlar tayyorlash va rasmiy onlayn platformalarda mustaqil faoliyat olib boraman.',
    officialBadge: 'Rasmiy · Soliq ilovasida tasdiqlanadi',
    officialVerificationNote:
      'Men ishlayotgan ushbu barcha platformalar to‘liq rasmiy bo‘lib, faoliyat va daromad hatto rasmiy Soliq ilovasi orqali ham tasdiqlanadi.',
    items: {
      digitalSales: {
        label: 'Raqamli mahsulotlar savdosi',
        title: 'SOFF.UZ — mustaqil sotuvchi',
        description:
          'Akademik va ta’limiy hujjatlar, tayyor o‘quv materiallari hamda turli raqamli mahsulotlarni yaratish va sotish bilan shug‘ullanaman.',
        links: [
          {
            key: 'soff',
            prefix: 'Shaxsiy profilim',
            label: 'SOFF.UZ profilim',
          },
        ],
        referralNote:
          'Agar siz ham rasmiy sotuvchi sifatida ro‘yxatdan o‘tib daromad topmoqchi bo‘lsangiz, taklif havolam orqali qo‘shilib menga ham katta yordam bergan bo‘lasiz:',
        referralLinks: [
          {
            key: 'soffReferral',
            label: 'SOFF.UZ’da ro‘yxatdan o‘tish',
          },
        ],
      },
      academicServices: {
        label: 'Hujjatlar va akademik xizmatlar',
        title: 'DocLab va AllData platformalari',
        description:
          'Mustaqil ishlar, referatlar, taqdimotlar, amaliy mashg‘ulotlar va boshqa akademik materiallarni tayyorlash bo‘yicha faoliyat yuritaman. Hujjatlarni talabga mos, tartibli va sifatli shaklda ishlab chiqishga e’tibor qarataman.',
        links: [
          {
            key: 'doclab',
            prefix: 'DocLab profilim',
            label: 'Profilga o‘tish',
          },
          {
            key: 'alldata',
            prefix: 'AllData profilim',
            label: 'Profilga o‘tish',
          },
        ],
        referralNote:
          'Qiziquvchilar quyidagi taklif havolalarim orqali qo‘shilib daromad olishlari mumkin — bu menga ham katta ko‘mak bo‘ladi:',
        referralLinks: [
          {
            key: 'doclabReferral',
            label: 'DocLab’da ro‘yxatdan o‘tish',
          },
          {
            key: 'alldataReferral',
            label: 'AllData’da ro‘yxatdan o‘tish',
          },
        ],
      },
      freelance: {
        label: 'Frilans',
        title: 'Frilans va mustaqil buyurtmalar',
        description:
          'Buyurtma asosida akademik hujjatlar, taqdimotlar, o‘quv materiallari va kichik raqamli loyihalarni tayyorlash bo‘yicha mustaqil faoliyat.',
      },
    },
  },
  education: {
    sectionTitle: 'Ta’lim',
    university: 'Qarshi davlat texnika universiteti',
    faculty: 'Raqamli texnologiyalar va sun’iy intellekt fakulteti',
    field: 'Kompyuter injiniringi',
    status: '4-kurs talabasi, 2026',
    subjectsHeading: 'O‘zlashtirilayotgan asosiy fanlar',
    subjects: {
      computerVision: 'Kompyuter ko‘rishi',
      signalProcessing: 'Signallar va tasvirlarga raqamli ishlov berish',
      operatingSystems: 'Operatsion tizimlar',
      parallelProgramming: 'Parallel dasturlash',
      embeddedSystems: 'O‘rnatilgan tizimlar',
      multiAgentSystems: 'Ko‘p agentli tizimlar',
      dataScience: 'Ma’lumotlar ilmi (Data Science)',
      eGovernment: 'Elektron hukumat',
      machineLearning: 'Mashinaviy o‘qitish',
      deepLearning: 'Chuqur o‘qitish (Deep Learning)',
    },
  },
  contact: {
    headline: 'G‘oyangiz bormi? Keling, uni birga quramiz.',
    description:
      'Qiziqarli g‘oyalar, hamkorliklar va mazmunli raqamli loyihalar uchun doimo ochiqman.',
    channelsTitle: 'Aloqa kanallari',
    emailLabel: 'Elektron pochta',
    githubLabel: 'GitHub',
    telegramLabel: 'Telegram',
    instagramLabel: 'Instagram',
    youtubeLabel: 'YouTube',
    linkedinLabel: 'LinkedIn',
    websiteLabel: 'Veb-sayt',
    notConfiguredHint: 'Sozlanmagan',
    copyEmailBtn: 'Nusxalash',
    emailCopied: 'Manzil nusxalandi',
    brief: {
      title: 'Tezkor xabar matnini tayyorlash',
      topicLabel: 'Mavzu',
      topics: ['AI Mahsulot', 'Telegram Bot', 'Veb-loyiha', 'Hamkorlik'],
      namePlaceholder: 'Ismingiz',
      messagePlaceholder: 'G‘oyangiz yoki loyiha haqida qisqacha yozing...',
      copyBrief: 'Xabarni nusxalash',
      copiedBrief: 'Xabar nusxalandi',
      sendEmail: 'Pochta orqali yuborish',
    },
  },
  footer: {
    copyright: 'Adham Ochilov',
    location: 'Sherobod, Surxondaryo · O‘zbekiston',
    backToTop: 'Yuqoriga',
  },
};

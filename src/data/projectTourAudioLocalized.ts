import type { ProjectId } from './projects';
import { splitLongSpans, type ProjectVoiceAudio } from './projectTourAudioShared';

export interface LocalizedTourTrackSet {
  intro: ProjectVoiceAudio;
  projects: Record<ProjectId, ProjectVoiceAudio>;
  closing: ProjectVoiceAudio;
}

export const EN_TOUR_TRACKS: LocalizedTourTrackSet = {
  intro: {
    projectId: 'intro',
    audioUrl: 'audio/en/00-intro.mp3',
    durationSec: 46.1,
    stageTiming: {
      overviewStart: 14.51,
      detailsStart: 23.75,
      linksStart: 42.88,
    },
    cues: splitLongSpans(
      [
        { startSec: 0, endSec: 1.23, text: 'Hello and welcome!' },
        {
          startSec: 1.23,
          endSec: 4.81,
          text: "I'm Adham Ochilov, from Sherobod district in Surxondaryo,",
        },
        {
          startSec: 4.81,
          endSec: 9.81,
          text: 'currently a 4th-year Computer Engineering student at Qarshi State Technical University.',
        },
        {
          startSec: 9.81,
          endSec: 14.51,
          text: 'I bring 4 years of hands-on experience building software and digital products.',
        },
        {
          startSec: 14.51,
          endSec: 17.63,
          text: 'I especially enjoy working in a vibe coding workflow —',
        },
        {
          startSec: 17.63,
          endSec: 23.75,
          text: 'collaborating closely with AI to turn raw ideas into live, working products fast.',
        },
        {
          startSec: 23.75,
          endSec: 26.91,
          text: 'In practice, I build AI-powered assistants,',
        },
        {
          startSec: 26.91,
          endSec: 32.95,
          text: 'advanced Telegram bots, modern web apps, databases, and automated systems from scratch.',
        },
        {
          startSec: 32.95,
          endSec: 36.89,
          text: 'For your project or business, I can help automate daily workflows,',
        },
        {
          startSec: 36.89,
          endSec: 40.09,
          text: 'ship a testable MVP or production solution rapidly,',
        },
        {
          startSec: 40.09,
          endSec: 42.88,
          text: 'and integrate modern AI tools seamlessly.',
        },
        {
          startSec: 42.88,
          endSec: 46.1,
          text: "Now let's walk through my featured projects one by one.",
        },
      ],
      9
    ),
  },
  projects: {
    neyroustoz: {
      projectId: 'neyroustoz',
      audioUrl: 'audio/en/01-neyroustoz.mp3',
      durationSec: 32.69,
      stageTiming: {
        overviewStart: 4.09,
        detailsStart: 10.14,
        linksStart: 29.61,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 4.09,
            text: 'The first major project is the NEYROUSTOZ educational platform.',
          },
          {
            startSec: 4.09,
            endSec: 10.14,
            text: 'It is designed to create an interactive AI-powered study environment for students and independent learners.',
          },
          {
            startSec: 10.14,
            endSec: 13,
            text: 'The backend runs on Node.js and PostgreSQL,',
          },
          {
            startSec: 13,
            endSec: 15.18,
            text: 'integrated cleanly with modern AI APIs.',
          },
          {
            startSec: 15.18,
            endSec: 17.53,
            text: 'Right now, the core knowledge base,',
          },
          {
            startSec: 17.53,
            endSec: 23.33,
            text: 'study document processing module, and AI teaching assistant prototype are complete.',
          },
          {
            startSec: 23.33,
            endSec: 25.23,
            text: 'Next phases include automated AI test generation,',
          },
          {
            startSec: 25.23,
            endSec: 29.61,
            text: 'subject-based learning tracks, and voice-guided tutoring.',
          },
          {
            startSec: 29.61,
            endSec: 32.69,
            text: 'You can visit the live website directly using the link below.',
          },
        ],
        9
      ),
    },
    hemisBot: {
      projectId: 'hemisBot',
      audioUrl: 'audio/en/02-mening-hemisim.mp3',
      durationSec: 43.08,
      stageTiming: {
        overviewStart: 4.92,
        detailsStart: 10.72,
        linksStart: 39.89,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 4.92,
            text: 'Mening hemisim is one of the most helpful Telegram assistant bots built for university students.',
          },
          {
            startSec: 4.92,
            endSec: 10.72,
            text: 'It connects securely to a student HEMIS account and brings schedules, grades, and alerts straight into Telegram.',
          },
          {
            startSec: 10.72,
            endSec: 13.79,
            text: 'It shows today, tomorrow, and weekly timetables,',
          },
          {
            startSec: 13.79,
            endSec: 18.09,
            text: 'sends an 08:00 morning digest, a 25-minute class reminder with confirmation,',
          },
          {
            startSec: 18.09,
            endSec: 20.4,
            text: 'and instant alerts whenever classes change.',
          },
          {
            startSec: 20.4,
            endSec: 22.78,
            text: 'It also notifies students about new grades,',
          },
          {
            startSec: 22.78,
            endSec: 25.72,
            text: 'calculates subject totals against the 36-point threshold,',
          },
          {
            startSec: 25.72,
            endSec: 30.99,
            text: 'and tracks excused and unexcused absences with warnings before reaching the 25% limit.',
          },
          {
            startSec: 30.99,
            endSec: 36.28,
            text: 'Beyond that, it downloads lecture files, builds a 2-page official PDF CV with photo,',
          },
          {
            startSec: 36.28,
            endSec: 39.89,
            text: 'and converts documents from Cyrillic to the new Uzbek Latin alphabet.',
          },
          {
            startSec: 39.89,
            endSec: 43.08,
            text: 'Scan the QR code or tap the Telegram link to explore the bot.',
          },
        ],
        9
      ),
    },
    avtoquizBot: {
      projectId: 'avtoquizBot',
      audioUrl: 'audio/en/03-avtoquizbot.mp3',
      durationSec: 35.71,
      stageTiming: {
        overviewStart: 6.99,
        detailsStart: 14.4,
        linksStart: 31.23,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 6.99,
            text: 'Avtoquizbot is a Telegram bot built to help students prepare systematically and quickly for final exams.',
          },
          {
            startSec: 6.99,
            endSec: 11.46,
            text: 'Simply send a Word, PDF, or text file containing test questions —',
          },
          {
            startSec: 11.46,
            endSec: 14.4,
            text: 'or even paste plain text directly into the chat.',
          },
          {
            startSec: 14.4,
            endSec: 21.08,
            text: 'The bot automatically parses the questions and turns them into interactive quizzes split into blocks of 25.',
          },
          {
            startSec: 21.08,
            endSec: 25.29,
            text: 'Students can start from any section or continue right where they left off.',
          },
          {
            startSec: 25.29,
            endSec: 31.23,
            text: 'After finishing, it scores correct and wrong answers and saves progress under My Tests.',
          },
          {
            startSec: 31.23,
            endSec: 35.71,
            text: 'Try Avtoquizbot directly on Telegram using the link or QR code.',
          },
        ],
        9
      ),
    },
    topmaxsulotmarket: {
      projectId: 'topmaxsulotmarket',
      audioUrl: 'audio/en/04-topmaxsulotmarket.mp3',
      durationSec: 30.74,
      stageTiming: {
        overviewStart: 7.16,
        detailsStart: 12.24,
        linksStart: 27.21,
        slideCueTimes: [0, 12.24, 16.99],
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 6.12,
            text: 'TOPMAXSULOTMARKET is a fast online storefront built with pure HTML, CSS, and JavaScript,',
          },
          {
            startSec: 6.12,
            endSec: 7.16,
            text: 'and published live on GitHub Pages.',
          },
          {
            startSec: 7.16,
            endSec: 12.24,
            text: 'It opens with a clean welcome homepage and best-selling product showcase.',
          },
          {
            startSec: 12.24,
            endSec: 16.99,
            text: 'Shoppers can filter products across Electronics, Home Appliances, and Apparel with instant search.',
          },
          {
            startSec: 16.99,
            endSec: 22.23,
            text: 'They can add favorites to an interactive cart powered by LocalStorage,',
          },
          {
            startSec: 22.23,
            endSec: 27.21,
            text: 'adjust item quantities, and review their complete order summary.',
          },
          {
            startSec: 27.21,
            endSec: 30.74,
            text: 'Open the live storefront anytime from the website button below.',
          },
        ],
        9
      ),
    },
    valyutaBot: {
      projectId: 'valyutaBot',
      audioUrl: 'audio/en/05-valyuta-bot.mp3',
      durationSec: 29.28,
      stageTiming: {
        overviewStart: 5.64,
        detailsStart: 9.64,
        linksStart: 25.44,
        slideCueTimes: [0, 9.64],
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 5.64,
            text: 'Valyuta bot delivers real-time currency exchange rates powered by official Central Bank data,',
          },
          {
            startSec: 5.64,
            endSec: 9.64,
            text: 'allowing users to convert amounts effortlessly inside Telegram.',
          },
          {
            startSec: 9.64,
            endSec: 15.34,
            text: 'Alongside currency conversion, users can check daily weather conditions straight from the main menu,',
          },
          {
            startSec: 15.34,
            endSec: 19.04,
            text: 'and subscribe to automated daily rate and weather notifications.',
          },
          {
            startSec: 19.04,
            endSec: 25.44,
            text: 'Written in Python with the asynchronous aiogram library, it runs reliably on Alwaysdata hosting.',
          },
          {
            startSec: 25.44,
            endSec: 29.28,
            text: 'Open it on Telegram or scan the QR code to test live rates.',
          },
        ],
        9
      ),
    },
    kinobot: {
      projectId: 'kinobot',
      audioUrl: 'audio/en/06-kinobot.mp3',
      durationSec: 22.46,
      stageTiming: {
        overviewStart: 6.89,
        detailsStart: 12.35,
        linksStart: 18.86,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 6.89,
            text: 'KinoBot is a rapid media discovery bot that finds movies inside Telegram in seconds using a movie code.',
          },
          {
            startSec: 6.89,
            endSec: 12.35,
            text: 'Send any film code and the bot retrieves the matching movie immediately from its structured catalog.',
          },
          {
            startSec: 12.35,
            endSec: 18.86,
            text: 'Its biggest strength is speed and simplicity — zero clutter or confusing links, just a clean search flow.',
          },
          {
            startSec: 18.86,
            endSec: 22.46,
            text: 'Jump straight into Telegram via the link or QR code on screen.',
          },
        ],
        9
      ),
    },
    ishbot: {
      projectId: 'ishbot',
      audioUrl: 'audio/en/07-ishbot.mp3',
      durationSec: 23.33,
      stageTiming: {
        overviewStart: 6.64,
        detailsStart: 13.46,
        linksStart: 19.21,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 6.64,
            text: 'Ish beruvchi bot is a practical hiring platform connecting employers and job seekers right inside Telegram.',
          },
          {
            startSec: 6.64,
            endSec: 13.46,
            text: 'Open vacancies are neatly categorized by field and specialty so candidates find relevant roles fast.',
          },
          {
            startSec: 13.46,
            endSec: 19.21,
            text: 'Meanwhile, employers publish job announcements through a streamlined automated flow to hire quicker.',
          },
          {
            startSec: 19.21,
            endSec: 23.33,
            text: 'Check out the live bot using the Telegram link or QR code below.',
          },
        ],
        9
      ),
    },
    qarzDaftar: {
      projectId: 'qarzDaftar',
      audioUrl: 'audio/en/08-qarz-daftar.mp3',
      durationSec: 30.96,
      stageTiming: {
        overviewStart: 4.65,
        detailsStart: 9.91,
        linksStart: 26.49,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 4.65,
            text: 'Our eighth project is the QARZ DAFTAR business accounting concept.',
          },
          {
            startSec: 4.65,
            endSec: 9.91,
            text: 'It aims to digitize paper credit notebooks for local shops and small business owners.',
          },
          {
            startSec: 9.91,
            endSec: 14.15,
            text: 'Designed around Node.js and a PostgreSQL relational database,',
          },
          {
            startSec: 14.15,
            endSec: 20.47,
            text: 'it cleanly tracks customer balances, payment history, and remaining amounts with zero confusion.',
          },
          {
            startSec: 20.47,
            endSec: 26.49,
            text: 'Future releases will turn this blueprint into a complete everyday financial manager for store owners.',
          },
          {
            startSec: 26.49,
            endSec: 30.96,
            text: "Next, let's look at my official platforms beyond code.",
          },
        ],
        9
      ),
    },
  },
  closing: {
    projectId: 'closing',
    audioUrl: 'audio/en/09-closing.mp3',
    durationSec: 40.08,
    stageTiming: {
      overviewStart: 10.35,
      detailsStart: 17.26,
      linksStart: 28.73,
    },
    cues: splitLongSpans(
      [
        {
          startSec: 0,
          endSec: 3.21,
          text: 'Beyond programming, I also work on SOFF.UZ, DocLab, and AllData platforms,',
        },
        {
          startSec: 3.21,
          endSec: 10.35,
          text: 'creating academic documents, presentations, and ready-to-use digital products for sale.',
        },
        {
          startSec: 10.35,
          endSec: 14.42,
          text: 'Importantly, every single one of these platforms is completely official —',
        },
        {
          startSec: 14.42,
          endSec: 17.26,
          text: 'activity and earnings are verified even through the official Soliq app.',
        },
        {
          startSec: 17.26,
          endSec: 22.74,
          text: 'If you would like to publish your own study materials and earn honestly online,',
        },
        {
          startSec: 22.74,
          endSec: 25.19,
          text: 'you can register through my referral links right here —',
        },
        {
          startSec: 25.19,
          endSec: 28.73,
          text: 'joining via my referral link also gives huge support to my work.',
        },
        {
          startSec: 28.73,
          endSec: 34.41,
          text: 'Finally, for collaborations, orders, or questions, reach out anytime on Telegram, Instagram, YouTube, GitHub, or email.',
        },
        {
          startSec: 34.41,
          endSec: 40.08,
          text: 'All my social links are right on your screen. Thank you very much for your time!',
        },
      ],
      9
    ),
  },
};

export const RU_TOUR_TRACKS: LocalizedTourTrackSet = {
  intro: {
    projectId: 'intro',
    audioUrl: 'audio/ru/00-intro.mp3',
    durationSec: 44.54,
    stageTiming: {
      overviewStart: 15.36,
      detailsStart: 23.67,
      linksStart: 41.17,
    },
    cues: splitLongSpans(
      [
        { startSec: 0, endSec: 2.17, text: 'Здравствуйте и добро пожаловать!' },
        {
          startSec: 2.17,
          endSec: 5.64,
          text: 'Меня зовут Адхам Очилов, я из Шерабадского района Сурхандарьи,',
        },
        {
          startSec: 5.64,
          endSec: 12.77,
          text: 'сейчас учусь на 4-м курсе Каршинского государственного технического университета по компьютерной инженерии.',
        },
        {
          startSec: 12.77,
          endSec: 15.36,
          text: 'У меня 4 года практического опыта в разработке и цифровых технологиях.',
        },
        {
          startSec: 15.36,
          endSec: 19.37,
          text: 'Особенно мне нравится работать в стиле Vibe Coding —',
        },
        {
          startSec: 19.37,
          endSec: 23.67,
          text: 'в тандеме с ИИ быстро превращать идею в живой и работающий продукт.',
        },
        {
          startSec: 23.67,
          endSec: 26.38,
          text: 'На практике я создаю с нуля ИИ-ассистентов,',
        },
        {
          startSec: 26.38,
          endSec: 29.57,
          text: 'сложных Telegram-ботов, веб-приложения, базы данных и системы автоматизации.',
        },
        {
          startSec: 29.57,
          endSec: 35.83,
          text: 'Я могу помочь вашему проекту или бизнесу автоматизировать рутинные задачи,',
        },
        {
          startSec: 35.83,
          endSec: 38.45,
          text: 'быстро вывести идею в рабочий MVP или готовый сервис',
        },
        {
          startSec: 38.45,
          endSec: 41.17,
          text: 'и интегрировать современные инструменты ИИ.',
        },
        {
          startSec: 41.17,
          endSec: 44.54,
          text: 'А теперь давайте по порядку познакомимся с моими проектами.',
        },
      ],
      9
    ),
  },
  projects: {
    neyroustoz: {
      projectId: 'neyroustoz',
      audioUrl: 'audio/ru/01-neyroustoz.mp3',
      durationSec: 36.36,
      stageTiming: {
        overviewStart: 4.31,
        detailsStart: 10.96,
        linksStart: 31.32,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 4.31,
            text: 'Первый крупный проект — образовательная платформа NEYROUSTOZ.',
          },
          {
            startSec: 4.31,
            endSec: 10.96,
            text: 'Она создаёт интерактивную учебную среду на базе ИИ для учеников и самостоятельных студентов.',
          },
          {
            startSec: 10.96,
            endSec: 15.1,
            text: 'Серверная часть построена на Node.js и базе данных PostgreSQL',
          },
          {
            startSec: 15.1,
            endSec: 17.31,
            text: 'с интеграцией современных AI API.',
          },
          {
            startSec: 17.31,
            endSec: 21.04,
            text: 'Сейчас уже реализованы база знаний,',
          },
          {
            startSec: 21.04,
            endSec: 25.68,
            text: 'модуль учебных документов и прототип ИИ-помощника преподавателя.',
          },
          {
            startSec: 25.68,
            endSec: 29.62,
            text: 'Далее планируются автоматическая генерация тестов,',
          },
          {
            startSec: 29.62,
            endSec: 31.32,
            text: 'предметные учебные треки и голосовое обучение.',
          },
          {
            startSec: 31.32,
            endSec: 36.36,
            text: 'Вы можете перейти прямо на сайт проекта по ссылке ниже.',
          },
        ],
        9
      ),
    },
    hemisBot: {
      projectId: 'hemisBot',
      audioUrl: 'audio/ru/02-mening-hemisim.mp3',
      durationSec: 44.47,
      stageTiming: {
        overviewStart: 4.08,
        detailsStart: 9.24,
        linksStart: 40.15,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 4.08,
            text: 'Mening hemisim — один из самых удобных Telegram-ботов для студентов.',
          },
          {
            startSec: 4.08,
            endSec: 9.24,
            text: 'Он подключается к аккаунту HEMIS и отправляет расписание, оценки и уведомления прямо в Telegram.',
          },
          {
            startSec: 9.24,
            endSec: 14.28,
            text: 'Бот показывает расписание на сегодня, завтра и всю неделю,',
          },
          {
            startSec: 14.28,
            endSec: 18.4,
            text: 'каждое утро в 08:00 присылает сводку, за 25 минут до пары напоминает с кнопкой подтверждения',
          },
          {
            startSec: 18.4,
            endSec: 21.28,
            text: 'и мгновенно сообщает об изменениях в расписании.',
          },
          {
            startSec: 21.28,
            endSec: 24.67,
            text: 'Также он мгновенно уведомляет о новых оценках,',
          },
          {
            startSec: 24.67,
            endSec: 27.76,
            text: 'подсчитывает баллы по предметам относительно порога в 36 баллов,',
          },
          {
            startSec: 27.76,
            endSec: 31.81,
            text: 'и контролирует пропуски, предупреждая перед порогом в 25%.',
          },
          {
            startSec: 31.81,
            endSec: 36.18,
            text: 'Дополнительно бот скачивает лекции, собирает официальную 2-страничную PDF-объективку с фото',
          },
          {
            startSec: 36.18,
            endSec: 40.15,
            text: 'и переводит документы с кириллицы на новую узбекскую латиницу.',
          },
          {
            startSec: 40.15,
            endSec: 44.47,
            text: 'Откройте бот по QR-коду или прямой ссылке на экране.',
          },
        ],
        9
      ),
    },
    avtoquizBot: {
      projectId: 'avtoquizBot',
      audioUrl: 'audio/ru/03-avtoquizbot.mp3',
      durationSec: 31.15,
      stageTiming: {
        overviewStart: 5.85,
        detailsStart: 11.26,
        linksStart: 27.13,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 5.85,
            text: 'Avtoquizbot — Telegram-бот для быстрой и системной подготовки к итоговым экзаменам.',
          },
          {
            startSec: 5.85,
            endSec: 11.26,
            text: 'Достаточно отправить файл .docx, .pdf, .txt или обычный текст с вопросами.',
          },
          {
            startSec: 11.26,
            endSec: 15.95,
            text: 'Бот автоматически преобразует их в интерактивные квизы по 25 вопросов в каждом разделе.',
          },
          {
            startSec: 15.95,
            endSec: 22.38,
            text: 'Можно начать с любого блока или продолжить с места остановки.',
          },
          {
            startSec: 22.38,
            endSec: 27.13,
            text: 'В конце отображается статистика ответов, а история сохраняется в разделе «Мои тесты».',
          },
          {
            startSec: 27.13,
            endSec: 31.15,
            text: 'Попробуйте бота в Telegram по ссылке или QR-коду.',
          },
        ],
        9
      ),
    },
    topmaxsulotmarket: {
      projectId: 'topmaxsulotmarket',
      audioUrl: 'audio/ru/04-topmaxsulotmarket.mp3',
      durationSec: 31.46,
      stageTiming: {
        overviewStart: 7.28,
        detailsStart: 12.6,
        linksStart: 26.73,
        slideCueTimes: [0, 12.6, 19.01],
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 5.6,
            text: 'TOPMAXSULOTMARKET — быстрая онлайн-витрина на чистых HTML, CSS и JavaScript,',
          },
          {
            startSec: 5.6,
            endSec: 7.28,
            text: 'размещённая на GitHub Pages.',
          },
          {
            startSec: 7.28,
            endSec: 12.6,
            text: 'На главной странице представлена витрина популярных товаров.',
          },
          {
            startSec: 12.6,
            endSec: 19.01,
            text: 'Доступна фильтрация по электронике, бытовой технике и одежде, а также быстрый поиск.',
          },
          {
            startSec: 19.01,
            endSec: 24.83,
            text: 'Товары добавляются в интерактивную корзину на LocalStorage',
          },
          {
            startSec: 24.83,
            endSec: 26.73,
            text: 'с управлением количеством и итогом заказа.',
          },
          {
            startSec: 26.73,
            endSec: 31.46,
            text: 'Вы можете открыть действующий сайт по ссылке ниже.',
          },
        ],
        9
      ),
    },
    valyutaBot: {
      projectId: 'valyutaBot',
      audioUrl: 'audio/ru/05-valyuta-bot.mp3',
      durationSec: 29.95,
      stageTiming: {
        overviewStart: 7.02,
        detailsStart: 11.33,
        linksStart: 26.75,
        slideCueTimes: [0, 11.33],
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 7.02,
            text: 'Valyuta bot — Telegram-бот с актуальными курсами Центрального банка Узбекистана.',
          },
          {
            startSec: 7.02,
            endSec: 11.33,
            text: 'Он позволяет мгновенно конвертировать суммы прямо в Telegram.',
          },
          {
            startSec: 11.33,
            endSec: 15.58,
            text: 'Помимо курсов валют, в меню доступен ежедневный прогноз погоды',
          },
          {
            startSec: 15.58,
            endSec: 19.44,
            text: 'и подписка на автоматические ежедневные уведомления.',
          },
          {
            startSec: 19.44,
            endSec: 26.75,
            text: 'Бот написан на Python и aiogram и стабильно работает на сервере Alwaysdata.',
          },
          {
            startSec: 26.75,
            endSec: 29.95,
            text: 'Откройте бота в Telegram по ссылке или QR-коду ниже.',
          },
        ],
        9
      ),
    },
    kinobot: {
      projectId: 'kinobot',
      audioUrl: 'audio/ru/06-kinobot.mp3',
      durationSec: 20.78,
      stageTiming: {
        overviewStart: 5.47,
        detailsStart: 12.32,
        linksStart: 17.21,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 5.47,
            text: 'KinoBot — быстрый бот поиска фильмов в Telegram по специальному коду.',
          },
          {
            startSec: 5.47,
            endSec: 12.32,
            text: 'Пользователь отправляет код и за секунды получает нужный фильм из упорядоченной базы.',
          },
          {
            startSec: 12.32,
            endSec: 17.21,
            text: 'Главное преимущество — чистый интерфейс без рекламы и запутанных ссылок.',
          },
          {
            startSec: 17.21,
            endSec: 20.78,
            text: 'Переходите в Telegram по ссылке или QR-коду на экране.',
          },
        ],
        9
      ),
    },
    ishbot: {
      projectId: 'ishbot',
      audioUrl: 'audio/ru/07-ishbot.mp3',
      durationSec: 22.92,
      stageTiming: {
        overviewStart: 6.45,
        detailsStart: 13.45,
        linksStart: 19.69,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 6.45,
            text: 'Ish beruvchi bot — практичная платформа вакансий, связывающая работодателей и соискателей в Telegram.',
          },
          {
            startSec: 6.45,
            endSec: 13.45,
            text: 'Вакансии отсортированы по направлениям, чтобы соискатели легко находили подходящую работу.',
          },
          {
            startSec: 13.45,
            endSec: 19.69,
            text: 'Работодатели публикуют объявления через автоматизированный поток и быстрее находят сотрудников.',
          },
          {
            startSec: 19.69,
            endSec: 22.92,
            text: 'Ознакомиться с ботом можно по ссылке или QR-коду.',
          },
        ],
        9
      ),
    },
    qarzDaftar: {
      projectId: 'qarzDaftar',
      audioUrl: 'audio/ru/08-qarz-daftar.mp3',
      durationSec: 33.67,
      stageTiming: {
        overviewStart: 4.5,
        detailsStart: 12.07,
        linksStart: 29.37,
      },
      cues: splitLongSpans(
        [
          {
            startSec: 0,
            endSec: 4.5,
            text: 'Восьмой проект — концепция бизнес-учёта QARZ DAFTAR.',
          },
          {
            startSec: 4.5,
            endSec: 12.07,
            text: 'Разработка призвана оцифровать бумажные долговые тетради для магазинов и малого бизнеса.',
          },
          {
            startSec: 12.07,
            endSec: 15.65,
            text: 'Система спроектирована на Node.js и PostgreSQL,',
          },
          {
            startSec: 15.65,
            endSec: 21.88,
            text: 'чтобы надёжно хранить записи долгов, историю оплат и точные остатки.',
          },
          {
            startSec: 21.88,
            endSec: 29.37,
            text: 'В дальнейшем концепция вырастет в полноценное приложение финансового учёта.',
          },
          {
            startSec: 29.37,
            endSec: 33.67,
            text: 'А теперь расскажу о моей работе на официальных платформах.',
          },
        ],
        9
      ),
    },
  },
  closing: {
    projectId: 'closing',
    audioUrl: 'audio/ru/09-closing.mp3',
    durationSec: 42.89,
    stageTiming: {
      overviewStart: 10.78,
      detailsStart: 18.9,
      linksStart: 32.25,
    },
    cues: splitLongSpans(
      [
        {
          startSec: 0,
          endSec: 4.23,
          text: 'Помимо кода, я также работаю на платформах SOFF.UZ, DocLab и AllData,',
        },
        {
          startSec: 4.23,
          endSec: 10.78,
          text: 'подготавливая академические документы, презентации и готовые цифровые продукты.',
        },
        {
          startSec: 10.78,
          endSec: 14.63,
          text: 'Важно отметить, что все эти платформы полностью официальные —',
        },
        {
          startSec: 14.63,
          endSec: 18.9,
          text: 'деятельность и доход подтверждаются даже через официальное приложение Soliq.',
        },
        {
          startSec: 18.9,
          endSec: 23.16,
          text: 'Если вы тоже хотите размещать свои материалы и честно зарабатывать,',
        },
        {
          startSec: 23.16,
          endSec: 26.57,
          text: 'вы можете зарегистрироваться по моим реферальным ссылкам —',
        },
        {
          startSec: 26.57,
          endSec: 32.25,
          text: 'регистрация по моей реферальной ссылке окажет мне огромную поддержку.',
        },
        {
          startSec: 32.25,
          endSec: 38.95,
          text: 'В завершение: по вопросам сотрудничества пишите в Telegram, Instagram, YouTube, GitHub или на Email.',
        },
        {
          startSec: 38.95,
          endSec: 42.89,
          text: 'Все ссылки перед вами на экране. Большое спасибо за внимание!',
        },
      ],
      9
    ),
  },
};

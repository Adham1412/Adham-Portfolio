import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  seo: {
    title: 'ADHAM. — Adham Ochilov | AI-Focused Developer & Product Creator',
    description:
      'Personal portfolio of Adham Ochilov. Building AI-powered applications, Telegram automations, and practical digital products.',
  },
  a11y: {
    skipToContent: 'Skip to main content',
    languageSelector: 'Select language',
    primaryNav: 'Primary navigation',
    mobileNav: 'Mobile navigation',
    openProjectDetails: 'Open project details',
    closeModal: 'Close modal',
    copyEmail: 'Copy email address',
    copied: 'Copied',
    visitWebsite: 'Visit website',
    viewGithub: 'View on GitHub',
    switchToLight: 'Switch to light mode',
    themeSelector: 'Select visual theme',
    themeLight: 'Light mode',
    themeGlass: 'Cosmic glass mode',
    autoThemeClock: 'Current time — automatically syncs day and night themes',
    authorPhotoAlt: 'Adham Ochilov — author portrait',
  },
  nav: {
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    label: 'AI-Focused Software Developer',
    headline: 'Turning ideas into digital experiences.',
    description:
      'I build AI-powered products, intelligent automations, and useful digital tools.',
    philosophy:
      'I turn ideas into useful digital products with AI, code, and automation.',
    ctaProjects: 'Explore projects',
    ctaConnect: 'Let AI explain',
    locationLine: 'Sherobod, Surxondaryo · Studying in Qarshi (Computer Engineering, 4th year)',
    signature: {
      modes: {
        ai: {
          label: 'AI Systems',
          caption: 'Knowledge bases, conversational assistants & learning tools',
          focus: 'Gemini · DeepSeek · OpenCV',
        },
        automation: {
          label: 'Automation',
          caption: 'Telegram ecosystems & CI/CD deployment workflows',
          focus: 'Node.js · aiogram · GitHub Actions',
        },
        products: {
          label: 'Products',
          caption: 'From rapid experimentation to usable web platforms',
          focus: 'PostgreSQL · Web Apps · Vibe Coding',
        },
      },
      workspaceTag: 'Digital Workspace',
    },
  },
  projects: {
    sectionTitle: 'Selected Projects',
    sectionSubtitle:
      'Practical builds and product concepts across AI applications, Telegram automation, and web engineering.',
    designPreviewLabel: 'Concept Architecture Preview',
    liveScreenshotLabel: 'Live Website Preview',
    allTab: 'All',
    categories: {
      ai: 'AI & EdTech',
      web: 'Web & Platforms',
      telegram: 'Telegram Bots',
      concepts: 'Concepts',
    },
    statuses: {
      inDevelopment: 'In Development',
      built: 'Built',
      deployed: 'Deployed',
      live: 'Live Website',
      concept: 'Concept',
      planned: 'Planned',
    },
    showAll: 'Show all projects',
    showLess: 'Show fewer',
    details: {
      overview: 'Overview',
      highlights: 'Key Architecture & Highlights',
      implemented: 'Implemented Foundations',
      planned: 'Planned Capabilities',
      stack: 'Technologies',
      links: 'Links',
      scanQr: 'Scan QR to open',
      noExternalLinks: 'No public URL is currently attached to this project.',
      previewNotice:
        'Visual above is an architectural design preview rather than a live product screenshot.',
    },
    items: {
      neyroustoz: {
        categoryLabel: 'AI Education Platform',
        shortDescription:
          'AI-powered education platform combining a teaching assistant, knowledge base, and structured learning documents.',
        fullDescription:
          'NEYROUSTOZ is an evolving AI-assisted educational platform designed to organize study materials and support interactive learning.',
        highlights: [
          'Node.js and PostgreSQL backend architecture',
          'Knowledge base and educational document workflows',
          'Modular integration with modern AI APIs',
        ],
        implemented: [
          'AI teaching assistant prototype',
          'Structured knowledge base',
          'Educational document handling',
        ],
        planned: [
          'AI-generated tests and assessments',
          'Subject-based learning tracks',
          'Voice teaching concept',
        ],
      },
      hemisBot: {
        categoryLabel: 'HEMIS Student Bot',
        shortDescription:
          'Telegram bot linked to student.kstu.uz (HEMIS): schedules, 25-min class reminders, grades, 36-point tracking, attendance alerts, and PDF CV builder.',
        fullDescription:
          'Mening hemisim (@Iihhkllnnnbot) connects to your student.kstu.uz (HEMIS) account so you can access schedules, grades, total points, attendance, assignments, and course files inside Telegram with real-time alerts.',
        highlights: [
          'Schedules & alerts: today, tomorrow, weekly, and next-week timetables; daily 08:00 summary, 25-minute pre-class reminders with confirmation, and instant schedule-change notices',
          'Grades & score tracking: instant alerts on new grades plus a single-message summary calculating total points across all subjects against the 36-point threshold and beyond',
          'Attendance & assignments: excused/unexcused absence counts and percentages, instant absence notifications, 25% threshold warnings, and repeated deadline reminders',
          'Course resources & live sync: download lecture files and presentations, trigger instant HEMIS refresh, update credentials (/yangi), and message admin directly',
          'Built-in utilities: official 2-page PDF CV (Obektivka) generator with photo, Cyrillic-to-Latin converter (Word, PowerPoint, PDF, text), and final exam quiz bot integration',
        ],
      },
      topmaxsulotmarket: {
        categoryLabel: 'E-Commerce Storefront',
        shortDescription:
          'Multi-page web storefront featuring a featured homepage, categorized product catalog with live search, and interactive shopping cart.',
        fullDescription:
          'TOPMAXSULOTMARKET is a live web storefront engineered with clean HTML, CSS, and JavaScript and published on GitHub Pages.',
        highlights: [
          'Welcome hero section and best-selling product showcase',
          'Filterable categories (Electronics, Appliances, Apparel) with product search',
          'LocalStorage cart with quantity (+/-) controls and order summary',
          'Deployed on GitHub Pages with Google Search Console indexing',
        ],
      },
      avtoquizBot: {
        categoryLabel: 'Exam Quiz Telegram Bot',
        shortDescription:
          'Telegram bot for final exam preparation that converts .docx, .pdf, .txt files or pasted text into 25-question interactive Telegram quizzes.',
        fullDescription:
          'Avtoquizbot (@avtoquiztestbot) helps students prepare systematically for final exams by turning test files and text into interactive Telegram quiz sessions with saved statistics.',
        highlights: [
          'File & text parsing: accepts .docx, .pdf, .txt files or plain text messages and converts them into native Telegram quizzes',
          '25-question sections: splits large test banks into 25-question blocks so you can start or resume from any section',
          'Results & statistics: displays correct/incorrect counts and saves past sessions and tests under "My Tests"',
          'Structured template: question, options, # before the correct answer, and ++++ separators; sends a ready sample file on /start',
          'Help & admin support: includes /help usage guide and direct admin messaging via /admin',
        ],
      },
      valyutaBot: {
        categoryLabel: 'Currency & Weather Bot',
        shortDescription:
          'Telegram bot (@valyuta_uz_usd_bot) for Central Bank exchange rates, instant currency conversion, weather lookup, and daily alerts.',
        fullDescription:
          'Valyuta bot (@valyuta_uz_usd_bot) delivers Central Bank of Uzbekistan exchange rates, quick currency conversion, weather forecasts, and automated daily notifications inside Telegram.',
        highlights: [
          'Live exchange rates & currency converter based on Central Bank data',
          'Daily automated alerts for both currency rates and daily weather forecasts',
          'One-tap weather lookup built directly into the bot menu',
          'Asynchronous Python architecture using aiogram, deployed on Alwaysdata',
        ],
      },
      kinobot: {
        categoryLabel: 'Media Discovery Bot',
        shortDescription:
          'Telegram bot (@kinotezzbot) for quickly looking up and receiving movies by sending a movie code.',
        fullDescription:
          'KinoBot (@kinotezzbot) lets users send a movie code inside Telegram to retrieve films and media content quickly.',
        highlights: [
          'Code-based instant movie lookup and delivery inside Telegram',
          'Structured media catalog and fast user experience',
        ],
      },
      ishbot: {
        categoryLabel: 'Job & Hiring Telegram Bot',
        shortDescription:
          'Telegram bot (@ishbor_ishberbot) connecting employers and job seekers with structured vacancy listings.',
        fullDescription:
          'Ish beruvchi bot (@ishbor_ishberbot) streamlines job discovery and employer-candidate connections directly inside Telegram.',
        highlights: [
          'Categorized vacancy discovery and posting in Telegram',
          'Automated job listing and candidate routing workflow',
        ],
      },
      qarzDaftar: {
        categoryLabel: 'Debt Management Concept',
        shortDescription:
          'Business debt-management application concept architected with Node.js and PostgreSQL.',
        fullDescription:
          'A structured ledger concept helping small businesses track customer balances and payment records reliably.',
        highlights: [
          'Clean debt ledger and repayment tracking model',
          'Node.js and PostgreSQL relational schema concept',
        ],
      },
    },
  },
  about: {
    sectionTitle: 'About',
    headline: '4 years of hands-on building with Vibe Coding and practical AI.',
    bio: "I'm Adham Ochilov, a 4th-year Computer Engineering student and independent developer with 4 years of practical experience. I especially enjoy working in a vibe coding workflow — collaborating seamlessly with AI to turn ideas into live, useful digital products rapidly.",
    vibeCodingLead:
      'Focused on moving quickly from raw concept to working digital products through vibe coding, clean engineering, and practical AI integration.',
    capabilitiesTitle: 'What I can build',
    capabilities: [
      'AI-powered assistants, tutors, and structured knowledge bases',
      'Advanced Telegram bots and automated everyday workflows',
      'Full-stack web applications, APIs, and relational databases',
      'Rapid prototypes and production launches via vibe coding',
    ],
    helpTitle: 'How I can help you',
    helpItems: [
      'Automating repetitive daily or business workflows',
      'Turning your concept into a testable MVP or live product fast',
      'Integrating modern AI capabilities and bots into your project',
    ],
    facts: {
      locationLabel: 'Hometown',
      locationValue: 'Sherobod, Surxondaryo, Uzbekistan',
      educationLabel: 'Degree Track',
      educationValue: 'Computer Engineering, 4th year (Qarshi)',
      experienceLabel: 'Experience',
      experienceValue: '4 years hands-on',
      focusLabel: 'Core Interests',
      focusValue: 'AI, Vibe Coding & Automation',
      approachLabel: 'Builder Profile',
      approachValue: 'Fast, Practical Digital Products',
    },
  },
  tour: {
    agentButtonLabel: 'AI Explain',
    agentAriaLabel: 'Start Uzbek voice intro and project explanation',
    activeBadge: 'AI Explain',
    movingTo: 'Navigating to',
    introBadge: 'Introduction',
    introTitle: 'Adham Ochilov — About Me',
    introSubtitle: '4 years experience · Vibe Coding · AI & Digital Products',
    introStageIdentity: 'Personal intro & 4 years experience',
    introStageVibeCoding: 'Vibe Coding & creative workflow',
    introStageCapabilities: 'Skills & how I can help',
    introStageTransition: 'Continuing to projects',
    stageMedia: 'Visuals & Screens',
    stageOverview: 'Overview',
    stageDetails: 'Features & Architecture',
    stageLinks: 'Links & QR Access',
    play: 'Resume',
    pause: 'Pause',
    previousProject: 'Previous step',
    nextProject: 'Next step',
    closeTour: 'Close guide',
    switchProjectHint: 'Jump to section or project',
    toggleSubtitles: 'Toggle live subtitles',
    liveExplanation: 'Live captions (UZ)',
    introJumpLabel: 'About me',
    closingBadge: 'Beyond Code & Contact',
    closingTitle: 'Official Platforms & Social Channels',
    closingJumpLabel: 'Beyond Code',
    closingStagePlatforms: 'SOFF.UZ, DocLab & AllData Platforms',
    closingStageOfficial: 'Official activity — verified via the Soliq app',
    closingStageReferrals: 'Join via referral links & support my work',
    closingStageSocials: 'Social networks & direct contact',
    socialChannelsHeading: 'Social Media & Direct Channels',
  },
  expertise: {
    sectionTitle: 'What I Do',
    sectionSubtitle: 'Primary areas of focus, technical exploration, and product building.',
    items: {
      ai: {
        title: 'AI & Intelligent Systems',
        description:
          'AI APIs, AI assistants, intelligent applications, and practical prompt engineering.',
      },
      software: {
        title: 'Software Development',
        description:
          'Node.js, Python, JavaScript, backend systems, and clean REST APIs.',
      },
      automation: {
        title: 'Automation & Integrations',
        description:
          'Telegram bots, workflow automation, GitHub Actions, and CI/CD pipelines.',
      },
      vision: {
        title: 'Computer Vision & Creative Tech',
        description:
          'OpenCV, MATLAB, image processing, and hands-on Arduino experimentation.',
      },
    },
  },
  stack: {
    sectionTitle: 'Technology Stack',
    sectionSubtitle: 'Languages, frameworks, databases, and cloud tools I build with.',
    categories: {
      programming: 'Programming',
      webBackend: 'Web & Backend',
      databases: 'Databases',
      aiData: 'AI & Data',
      telegram: 'Telegram',
      infrastructure: 'Infrastructure',
    },
  },
  creative: {
    sectionTitle: 'Beyond Code',
    sectionSubtitle:
      'Alongside engineering, I create digital products, prepare academic documents, and work independently across official online platforms.',
    officialBadge: 'Official · Verified via Soliq App',
    officialVerificationNote:
      'All of these platforms are completely official — activity and earnings are even verified through the official Soliq tax app.',
    items: {
      digitalSales: {
        label: 'Digital Product Sales',
        title: 'SOFF.UZ — Independent Seller',
        description:
          'Creating and selling academic and educational documents, ready-to-use study materials, and diverse digital products.',
        links: [
          {
            key: 'soff',
            prefix: 'Personal profile',
            label: 'SOFF.UZ Profile',
          },
        ],
        referralNote:
          'Want to register as an official seller and earn on SOFF.UZ? Joining via my referral link also supports my work:',
        referralLinks: [
          {
            key: 'soffReferral',
            label: 'Join SOFF.UZ (Referral)',
          },
        ],
      },
      academicServices: {
        label: 'Documents & Academic Services',
        title: 'DocLab & AllData Platforms',
        description:
          'Preparing coursework, research papers, presentations, practical assignments, and academic materials with strict attention to structure, requirements, and quality.',
        links: [
          {
            key: 'doclab',
            prefix: 'DocLab profile',
            label: 'Visit profile',
          },
          {
            key: 'alldata',
            prefix: 'AllData profile',
            label: 'Visit profile',
          },
        ],
        referralNote:
          'Sign up and start earning through my referral links below — it is a huge help and support for me:',
        referralLinks: [
          {
            key: 'doclabReferral',
            label: 'Register on DocLab',
          },
          {
            key: 'alldataReferral',
            label: 'Register on AllData',
          },
        ],
      },
      freelance: {
        label: 'Freelance',
        title: 'Freelance & Independent Orders',
        description:
          'Independent client services covering academic formatting, structured presentations, and compact digital deliveries.',
      },
    },
  },
  education: {
    sectionTitle: 'Education',
    university: 'Qarshi State Technical University',
    faculty: 'Faculty of Digital Technologies and Artificial Intelligence',
    field: 'Computer Engineering',
    status: '4th-year university student, 2026',
    subjectsHeading: 'Core Academic Subjects',
    subjects: {
      computerVision: 'Computer Vision',
      signalProcessing: 'Digital Signal and Image Processing',
      operatingSystems: 'Operating Systems',
      parallelProgramming: 'Parallel Programming',
      embeddedSystems: 'Embedded Systems',
      multiAgentSystems: 'Multi-agent Systems',
      dataScience: 'Data Science',
      eGovernment: 'E-Government',
      machineLearning: 'Machine Learning',
      deepLearning: 'Deep Learning',
    },
  },
  contact: {
    headline: "Have an idea? Let's build it.",
    description:
      'Open to interesting ideas, collaborations, and meaningful digital projects.',
    channelsTitle: 'Direct Channels',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    telegramLabel: 'Telegram',
    instagramLabel: 'Instagram',
    youtubeLabel: 'YouTube',
    linkedinLabel: 'LinkedIn',
    websiteLabel: 'Live Storefront',
    notConfiguredHint: 'Configurable in site config',
    copyEmailBtn: 'Copy email',
    emailCopied: 'Email copied',
    brief: {
      title: 'Quick Project Note',
      topicLabel: 'Topic',
      topics: ['AI Product', 'Telegram Bot', 'Web App', 'Collaboration'],
      namePlaceholder: 'Your name',
      messagePlaceholder: 'Share a brief overview of your idea...',
      copyBrief: 'Copy formatted note',
      copiedBrief: 'Note copied to clipboard',
      sendEmail: 'Send via email',
    },
  },
  footer: {
    copyright: 'Adham Ochilov',
    location: 'Sherobod, Surxondaryo · Uzbekistan',
    backToTop: 'Top',
  },
};

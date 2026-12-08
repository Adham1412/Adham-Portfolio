import { PROJECTS, type ProjectId, type ProjectItem } from './projects';

export type TourTrackId = 'intro' | ProjectId | 'closing';

export interface SubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
}

export interface ProjectStageTiming {
  overviewStart: number;
  detailsStart: number;
  linksStart: number;
  slideCueTimes?: number[];
}

export interface ProjectVoiceAudio {
  projectId: TourTrackId;
  audioUrl: string;
  durationSec: number;
  stageTiming: ProjectStageTiming;
  cues: SubtitleCue[];
}

export type TourStep =
  | { kind: 'intro'; id: 'intro'; index: '00'; track: ProjectVoiceAudio }
  | { kind: 'project'; id: ProjectId; index: string; project: ProjectItem; track: ProjectVoiceAudio }
  | { kind: 'closing'; id: 'closing'; index: '09'; track: ProjectVoiceAudio };

interface RawSpan {
  startSec: number;
  endSec: number;
  text: string;
}

function splitLongSpans(spans: RawSpan[], maxWords = 8): SubtitleCue[] {
  const cues: SubtitleCue[] = [];

  for (const span of spans) {
    const words = span.text.trim().split(/\s+/);
    if (words.length <= maxWords || span.endSec - span.startSec < 2.2) {
      cues.push({
        startSec: Number(span.startSec.toFixed(2)),
        endSec: Number(span.endSec.toFixed(2)),
        text: span.text.trim(),
      });
      continue;
    }

    const chunkCount = Math.ceil(words.length / maxWords);
    const targetPerChunk = Math.ceil(words.length / chunkCount);
    const chunks: string[] = [];

    for (let i = 0; i < words.length; i += targetPerChunk) {
      chunks.push(words.slice(i, i + targetPerChunk).join(' '));
    }

    const totalChars = chunks.reduce((acc, c) => acc + Math.max(1, c.length), 0);
    const spanDur = span.endSec - span.startSec;
    let cursor = span.startSec;

    for (let i = 0; i < chunks.length; i++) {
      const weight = Math.max(1, chunks[i].length) / totalChars;
      const nextEnd = i === chunks.length - 1 ? span.endSec : cursor + spanDur * weight;
      cues.push({
        startSec: Number(cursor.toFixed(2)),
        endSec: Number(nextEnd.toFixed(2)),
        text: chunks[i],
      });
      cursor = nextEnd;
    }
  }

  return cues;
}

export const INTRO_VOICE_AUDIO: ProjectVoiceAudio = {
  projectId: 'intro',
  audioUrl: 'audio/00-adham-haqida.mp3',
  durationSec: 55.51,
  stageTiming: {
    overviewStart: 16.67,
    detailsStart: 27.57,
    linksStart: 50.2,
  },
  cues: splitLongSpans([
    {
      startSec: 0.0,
      endSec: 0.74,
      text: 'Assalomu alaykum!',
    },
    {
      startSec: 1.23,
      endSec: 2.55,
      text: 'Men Adham Ochilovman —',
    },
    {
      startSec: 3.11,
      endSec: 5.3,
      text: 'Surxondaryo viloyatining Sherobod tumanidanman,',
    },
    {
      startSec: 5.54,
      endSec: 10.92,
      text: 'hozirda Qarshi davlat texnika universitetida Kompyuter injiniringi yo‘nalishining to‘rtinchi kursida tahsil olaman.',
    },
    {
      startSec: 11.2,
      endSec: 15.81,
      text: 'Dasturlash va raqamli texnologiyalar sohasida to‘rt yillik amaliy tajribaga egaman.',
    },
    {
      startSec: 16.67,
      endSec: 19.31,
      text: 'Menga ayniqsa vibe coding uslubida ishlash juda yoqadi —',
    },
    {
      startSec: 19.98,
      endSec: 26.78,
      text: 'sun’iy intellekt bilan hamohang tarzda g‘oyani qisqa vaqtda jonli va ishlaydigan mahsulotga aylantirish jarayonidan katta zavq olaman.',
    },
    {
      startSec: 27.57,
      endSec: 30.23,
      text: 'Amaliyotda sun’iy intellektga asoslangan yordamchilar,',
    },
    {
      startSec: 30.53,
      endSec: 37.76,
      text: 'murakkab Telegram botlar, zamonaviy veb-ilovalar, ma’lumotlar bazalari hamda avtomatlashtirilgan tizimlarni noldan yarata olaman.',
    },
    {
      startSec: 38.35,
      endSec: 42.37,
      text: 'Sizning loyihangiz yoki biznesingiz uchun kundalik jarayonlarni avtomatlashtirishda,',
    },
    {
      startSec: 42.73,
      endSec: 46.13,
      text: 'g‘oyangizni tezda tayyor raqamli yechimga olib chiqishda',
    },
    {
      startSec: 46.28,
      endSec: 50.0,
      text: 'hamda zamonaviy sun’iy intellekt vositalarini integratsiya qilishda amaliy yordam bera olaman.',
    },
    {
      startSec: 50.78,
      endSec: 55.2,
      text: 'Endi esa keling, yaratilgan amaliy loyihalarim bilan bir chetidan batafsil tanishib chiqamiz.',
    },
  ]),
};

export const PROJECT_VOICE_AUDIO: Record<ProjectId, ProjectVoiceAudio> = {
  neyroustoz: {
    projectId: 'neyroustoz',
    audioUrl: 'audio/03-neyroustoz.mp3',
    durationSec: 41.5,
    stageTiming: {
      overviewStart: 4.56,
      detailsStart: 12.55,
      linksStart: 39.2,
    },
    cues: splitLongSpans([
      {
        startSec: 0.0,
        endSec: 3.55,
        text: 'Birinchi yirik loyiha — Neyroustoz ta’lim platformasi.',
      },
      {
        startSec: 4.56,
        endSec: 11.35,
        text: 'Bu loyiha o‘quvchilar va mustaqil o‘rganuvchilar uchun sun’iy intellekt yordamida bilim olish muhitini yaratishga qaratilgan.',
      },
      {
        startSec: 12.55,
        endSec: 18.34,
        text: 'Platformaning server qismi Node.js va PostgreSQL ma’lumotlar bazasiga asoslangan bo‘lib,',
      },
      {
        startSec: 18.84,
        endSec: 22.58,
        text: 'zamonaviy sun’iy intellekt interfeyslari bilan integratsiya qilingan.',
      },
      {
        startSec: 23.69,
        endSec: 25.72,
        text: 'Hozirda tizimda bilimlar bazasi,',
      },
      {
        startSec: 26.2,
        endSec: 32.32,
        text: 'o‘quv hujjatlari bilan ishlash moduli hamda sun’iy intellekt o‘qituvchi yordamchisining prototipi ishlab chiqilgan.',
      },
      {
        startSec: 33.15,
        endSec: 36.1,
        text: 'Kelgusi bosqichlarda esa avtomatik test tuzish,',
      },
      {
        startSec: 36.38,
        endSec: 41.4,
        text: 'fanlar kesimida o‘quv yo‘nalishlari va ovozli o‘qitish funksiyalarini qo‘shish rejalashtirilgan.',
      },
    ]),
  },
  hemisBot: {
    projectId: 'hemisBot',
    audioUrl: 'audio/04-mening-hemisim.mp3',
    durationSec: 54.86,
    stageTiming: {
      overviewStart: 1.4,
      detailsStart: 6.68,
      linksStart: 51.5,
    },
    cues: splitLongSpans([
      {
        startSec: 0.0,
        endSec: 1.18,
        text: 'Mening hemisim —',
      },
      {
        startSec: 1.4,
        endSec: 6.35,
        text: 'universitet talabalari uchun yaratilgan eng qulay Telegram yordamchi botlardan biridir.',
      },
      {
        startSec: 6.68,
        endSec: 13.16,
        text: 'U talabaning HEMIS hisobiga ulanib, bugungi, ertangi va haftalik dars jadvallarini ko‘rsatadi.',
      },
      {
        startSec: 13.61,
        endSec: 17.04,
        text: 'Har kuni ertalab soat 08:00 da kunlik jadvalni yuboradi,',
      },
      {
        startSec: 17.23,
        endSec: 22.06,
        text: 'dars boshlanishidan 25 daqiqa oldin esa «Ko‘rdim» tugmali eslatma jo‘natadi,',
      },
      {
        startSec: 22.27,
        endSec: 24.55,
        text: 'jadval o‘zgarsa darhol xabar beradi.',
      },
      {
        startSec: 24.83,
        endSec: 28.56,
        text: 'Shuningdek, yangi baholar qo‘yilganda bildirishnoma yuboradi,',
      },
      {
        startSec: 28.92,
        endSec: 33.38,
        text: 'barcha fanlardan to‘plangan ballarni 36 ballik chegara bilan hisoblab beradi,',
      },
      {
        startSec: 33.8,
        endSec: 40.21,
        text: 'sababli va sababsiz dars qoldirish foizini kuzatib, 25 foizlik chegaraga yaqinlashganda ogohlantiradi.',
      },
      {
        startSec: 40.56,
        endSec: 44.11,
        text: 'Bundan tashqari, bot ma’ruza fayllarini yuklab olish,',
      },
      {
        startSec: 44.41,
        endSec: 48.11,
        text: 'surat bilan 2 betlik rasmiy PDF obektivka tuzish',
      },
      {
        startSec: 48.61,
        endSec: 54.8,
        text: 'hamda matn va hujjatlarni kirilldan yangi o‘zbek lotin alifbosiga o‘girish imkoniyatini ham beradi.',
      },
    ]),
  },
  avtoquizBot: {
    projectId: 'avtoquizBot',
    audioUrl: 'audio/05-avtoquizbot.mp3',
    durationSec: 33.12,
    stageTiming: {
      overviewStart: 1.25,
      detailsStart: 7.62,
      linksStart: 30.6,
    },
    cues: splitLongSpans([
      {
        startSec: 0.0,
        endSec: 0.84,
        text: 'Avtoquizbot —',
      },
      {
        startSec: 1.25,
        endSec: 6.92,
        text: 'talabalarni yakuniy nazorat imtihonlariga tizimli va tezkor tayyorlash uchun yaratilgan Telegram bot.',
      },
      {
        startSec: 7.62,
        endSec: 8.93,
        text: 'Foydalanuvchi Word,',
      },
      {
        startSec: 9.16,
        endSec: 12.88,
        text: 'PDF yoki oddiy matn ko‘rinishidagi test savollarini botga yuborsa,',
      },
      {
        startSec: 13.3,
        endSec: 14.84,
        text: 'tizim ularni avtomatik o‘qib,',
      },
      {
        startSec: 15.12,
        endSec: 20.35,
        text: '25 tadan savoldan iborat bo‘limlarga ajratilgan interaktiv Telegram testlariga aylantiradi.',
      },
      {
        startSec: 20.92,
        endSec: 23.03,
        text: 'Talaba istalgan bo‘limdan mashqni boshlashi',
      },
      {
        startSec: 23.31,
        endSec: 25.48,
        text: 'yoki to‘xtagan joyidan davom ettirishi mumkin.',
      },
      {
        startSec: 25.89,
        endSec: 28.94,
        text: 'Yakunda to‘g‘ri va noto‘g‘ri javoblar soni ko‘rsatiladi,',
      },
      {
        startSec: 29.27,
        endSec: 33.06,
        text: 'barcha natijalar esa «Mening testlarim» bo‘limida saqlanib boradi.',
      },
    ]),
  },
  topmaxsulotmarket: {
    projectId: 'topmaxsulotmarket',
    audioUrl: 'audio/06-topmaxsulotmarket.mp3',
    durationSec: 31.78,
    stageTiming: {
      overviewStart: 1.34,
      detailsStart: 12.24,
      linksStart: 29.1,
      slideCueTimes: [0, 16.5, 24.2],
    },
    cues: splitLongSpans([
      {
        startSec: 0.0,
        endSec: 1.08,
        text: 'TOPMAXSULOTMARKET —',
      },
      {
        startSec: 1.34,
        endSec: 5.72,
        text: 'sof HTML, CSS va JavaScript texnologiyalarida qurilgan',
      },
      {
        startSec: 6.18,
        endSec: 8.79,
        text: 'va GitHub Pages platformasida ishga tushirilgan',
      },
      {
        startSec: 9.18,
        endSec: 11.37,
        text: 'tezkor onlayn do‘kon vitrina saytidir.',
      },
      {
        startSec: 12.24,
        endSec: 16.27,
        text: 'Saytda bosh sahifa va ko‘p sotilgan mahsulotlar ko‘rgazmasi,',
      },
      {
        startSec: 16.8,
        endSec: 21.48,
        text: 'elektronika, maishiy texnika va kiyim-kechak kategoriyalari bo‘yicha qulay saralash',
      },
      {
        startSec: 21.88,
        endSec: 23.63,
        text: 'hamda tezkor qidiruv tizimi mavjud.',
      },
      {
        startSec: 24.53,
        endSec: 27.49,
        text: 'Foydalanuvchilar yoqtirgan mahsulotlarini savatchaga qo‘shib,',
      },
      {
        startSec: 27.85,
        endSec: 29.14,
        text: 'miqdorini boshqarishlari',
      },
      {
        startSec: 29.46,
        endSec: 31.72,
        text: 'va buyurtma xulosasini ko‘rishlari mumkin.',
      },
    ]),
  },
  valyutaBot: {
    projectId: 'valyutaBot',
    audioUrl: 'audio/07-valyuta-bot.mp3',
    durationSec: 33.14,
    stageTiming: {
      overviewStart: 4.89,
      detailsStart: 11.54,
      linksStart: 28.17,
      slideCueTimes: [0, 15.0],
    },
    cues: splitLongSpans([
      {
        startSec: 0.0,
        endSec: 4.58,
        text: 'Valyuta bot — O‘zbekiston Respublikasi Markaziy bankining rasmiy ma’lumotlari asosida',
      },
      {
        startSec: 4.89,
        endSec: 8.06,
        text: 'dolzarb valyuta kurslarini ko‘rsatuvchi',
      },
      {
        startSec: 8.32,
        endSec: 10.55,
        text: 'va summalarni tezkor ayirboshlab beruvchi Telegram botdir.',
      },
      {
        startSec: 11.54,
        endSec: 14.89,
        text: 'Foydalanuvchilar bot menyusi orqali nafaqat kurslarni hisoblashlari,',
      },
      {
        startSec: 15.23,
        endSec: 18.28,
        text: 'balki kunlik ob-havo ma’lumotlarini ham olishlari mumkin.',
      },
      {
        startSec: 19.34,
        endSec: 23.77,
        text: 'Shuningdek, «Valyutani kunlik bilish» va «Ob-havoni har kuni bilish» tugmalari orqali',
      },
      {
        startSec: 23.98,
        endSec: 27.34,
        text: 'avtomatik kunlik eslatmalarga obuna bo‘lish imkoniyati ham mavjud.',
      },
      {
        startSec: 28.17,
        endSec: 30.4,
        text: 'Bot Python va aiogram kutubxonasida yozilib,',
      },
      {
        startSec: 30.63,
        endSec: 33.08,
        text: 'Alwaysdata serverida uzluksiz ishlaydi.',
      },
    ]),
  },
  kinobot: {
    projectId: 'kinobot',
    audioUrl: 'audio/09-kinobot.mp3',
    durationSec: 30.53,
    stageTiming: {
      overviewStart: 5.88,
      detailsStart: 8.07,
      linksStart: 23.33,
    },
    cues: splitLongSpans([
      {
        startSec: 0.0,
        endSec: 5.63,
        text: 'KinoBot — Telegram ichida maxsus kino kodi yordamida filmlarni soniyalar ichida topib beruvchi',
      },
      {
        startSec: 5.88,
        endSec: 7.52,
        text: 'tezkor media qidiruv botidir.',
      },
      {
        startSec: 8.07,
        endSec: 11.03,
        text: 'Foydalanuvchi botga kerakli kino kodini yuborishi bilan',
      },
      {
        startSec: 11.35,
        endSec: 15.41,
        text: 'tizim tartibli media bazasidan mos filmni darhol topib taqdim etadi.',
      },
      {
        startSec: 16.09,
        endSec: 17.65,
        text: 'Botning asosiy qulayligi —',
      },
      {
        startSec: 17.99,
        endSec: 20.45,
        text: 'ortiqcha reklama va chalkash havolalarsiz,',
      },
      {
        startSec: 20.74,
        endSec: 22.38,
        text: 'sodda interfeysda ishlashidir.',
      },
      {
        startSec: 23.33,
        endSec: 26.7,
        text: 'KinoBot bilan tanishish uchun ekraningizdagi havola yoki maxsus QR kod orqali',
      },
      {
        startSec: 26.93,
        endSec: 30.48,
        text: 'to‘g‘ridan-to‘g‘ri Telegramga o‘tishingiz mumkin.',
      },
    ]),
  },
  ishbot: {
    projectId: 'ishbot',
    audioUrl: 'audio/10-ishbot.mp3',
    durationSec: 33.24,
    stageTiming: {
      overviewStart: 1.4,
      detailsStart: 8.21,
      linksStart: 27.84,
    },
    cues: splitLongSpans([
      {
        startSec: 0.0,
        endSec: 0.96,
        text: 'Ish beruvchi bot —',
      },
      {
        startSec: 1.4,
        endSec: 7.73,
        text: 'ish beruvchilar va ish izlovchilarni Telegram orqali tezkor bog‘lovchi amaliy vakansiya platformasidir.',
      },
      {
        startSec: 8.21,
        endSec: 13.72,
        text: 'Bu tizimda bo‘sh ish o‘rinlari turli yo‘nalishlar va sohalar bo‘yicha tartibli saralanadi,',
      },
      {
        startSec: 14.03,
        endSec: 18.99,
        text: 'natijada nomzodlar o‘z mutaxassisligiga mos e’lonlarni osongina topadilar.',
      },
      {
        startSec: 19.32,
        endSec: 23.62,
        text: 'Ish beruvchilar esa avtomatlashtirilgan oqim yordamida vakansiya joylab,',
      },
      {
        startSec: 23.96,
        endSec: 27.19,
        text: 'munosib xodimlarni tezroq topish imkoniga ega bo‘ladilar.',
      },
      {
        startSec: 27.84,
        endSec: 30.72,
        text: 'Loyihani ko‘zdan kechirish uchun Telegram manzili',
      },
      {
        startSec: 30.99,
        endSec: 33.17,
        text: 'yoki QR koddan foydalanishingiz mumkin.',
      },
    ]),
  },
  qarzDaftar: {
    projectId: 'qarzDaftar',
    audioUrl: 'audio/11-qarz-daftar.mp3',
    durationSec: 36.22,
    stageTiming: {
      overviewStart: 6.02,
      detailsStart: 13.75,
      linksStart: 34.0,
    },
    cues: splitLongSpans([
      {
        startSec: 0.0,
        endSec: 1.29,
        text: 'Sakkizinchi loyiha —',
      },
      {
        startSec: 1.8,
        endSec: 5.49,
        text: 'QARZ DAFTAR biznes hisob-kitob tizimi konsepsiyasidir.',
      },
      {
        startSec: 6.02,
        endSec: 9.33,
        text: 'Bu ishlanma kichik savdo nuqtalari va tadbirkorlarning',
      },
      {
        startSec: 9.61,
        endSec: 13.25,
        text: 'kundalik daftar yuritish muammosini raqamlashtirishga qaratilgan.',
      },
      {
        startSec: 13.75,
        endSec: 19.21,
        text: 'Tizim Node.js va PostgreSQL ma’lumotlar bazasi asosida loyihalashtirilgan bo‘lib,',
      },
      {
        startSec: 19.43,
        endSec: 23.0,
        text: 'har bir mijozning qarzdorlik yozuvlari, to‘lovlar tarixi',
      },
      {
        startSec: 23.27,
        endSec: 26.53,
        text: 'va qoldiq summalarini aniq hamda ishonchli tarzda saqlash imkonini beradi.',
      },
      {
        startSec: 26.78,
        endSec: 30.36,
        text: 'Kelgusida ushbu konsepsiya do‘kon egalari uchun',
      },
      {
        startSec: 30.61,
        endSec: 36.16,
        text: 'to‘liq qulay moliyaviy boshqaruv ilovasiga aylantirilishi rejalashtirilgan.',
      },
    ]),
  },
};

export const CLOSING_VOICE_AUDIO: ProjectVoiceAudio = {
  projectId: 'closing',
  audioUrl: 'audio/12-koddan-tashqari-aloqa.mp3',
  durationSec: 53.26,
  stageTiming: {
    overviewStart: 13.94,
    detailsStart: 23.43,
    linksStart: 40.81,
  },
  cues: splitLongSpans([
    {
      startSec: 0.0,
      endSec: 7.58,
      text: 'Loyihalarimdan tashqari, koddan tashqari yo‘nalishda SOFF.UZ, DocLab hamda AllData platformalarida ham faoliyat yuritaman.',
    },
    {
      startSec: 7.89,
      endSec: 13.66,
      text: 'Bu platformalarda akademik hujjatlar, taqdimotlar va tayyor raqamli mahsulotlarni tayyorlab sotuvga chiqaraman.',
    },
    {
      startSec: 13.94,
      endSec: 18.3,
      text: 'Muhimi, men ishlayotgan barcha ushbu platformalar to‘liq rasmiy bo‘lib,',
    },
    {
      startSec: 18.66,
      endSec: 23.2,
      text: 'faoliyat hatto rasmiy Soliq ilovasi orqali ham tasdiqlanadi.',
    },
    {
      startSec: 23.43,
      endSec: 30.86,
      text: 'Agar siz ham o‘z bilim va materiallaringizni joylashtirib halol daromad topmoqchi bo‘lsangiz,',
    },
    {
      startSec: 31.11,
      endSec: 34.62,
      text: 'saytdagi taklif havolalarim orqali ro‘yxatdan o‘tishingiz mumkin —',
    },
    {
      startSec: 35.77,
      endSec: 40.62,
      text: 'taklif havolam orqali qo‘shilish orqali menga ham katta yordam bergan bo‘lasiz.',
    },
    {
      startSec: 40.81,
      endSec: 47.03,
      text: 'Yakunda esa hamkorlik, buyurtma yoki savollar uchun meni Telegram, Instagram, YouTube, GitHub sahifalarim hamda elektron pochtam orqali topishingiz mumkin —',
    },
    {
      startSec: 47.46,
      endSec: 50.34,
      text: 'barcha ijtimoiy tarmoq havolalarim hozir ekraningizda.',
    },
    {
      startSec: 50.99,
      endSec: 52.9,
      text: 'E’tiboringiz uchun katta rahmat!',
    },
  ]),
};

export const TOUR_STEPS: TourStep[] = [
  {
    kind: 'intro',
    id: 'intro',
    index: '00',
    track: INTRO_VOICE_AUDIO,
  },
  ...PROJECTS.map((project) => ({
    kind: 'project' as const,
    id: project.id,
    index: project.index,
    project,
    track: PROJECT_VOICE_AUDIO[project.id],
  })),
  {
    kind: 'closing',
    id: 'closing',
    index: '09',
    track: CLOSING_VOICE_AUDIO,
  },
];


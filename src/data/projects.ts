export type ProjectCategory = 'ai' | 'web' | 'telegram' | 'concepts';

export type ProjectStatusKey =
  | 'inDevelopment'
  | 'built'
  | 'deployed'
  | 'live'
  | 'concept'
  | 'planned';

export type ProjectId =
  | 'neyroustoz'
  | 'hemisBot'
  | 'topmaxsulotmarket'
  | 'avtoquizBot'
  | 'valyutaBot'
  | 'kinobot'
  | 'ishbot'
  | 'qarzDaftar';

export interface ProjectScreenshot {
  url: string;
  width: number;
  height: number;
  aspectClass: string;
  bgClass?: string;
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatusKey;
  featured: boolean;
  screenshotUrl?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  screenshotAspectClass?: string;
  screenshotBgClass?: string;
  screenshots?: ProjectScreenshot[];
  qrCodeUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  previewVariant:
    | 'neural'
    | 'pipeline'
    | 'storefront'
    | 'currency'
    | 'media'
    | 'jobs'
    | 'ledger'
    | 'document';
  hasImplementedVsPlanned?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'neyroustoz',
    index: '01',
    title: 'NEYROUSTOZ',
    category: 'ai',
    status: 'live',
    featured: true,
    screenshotUrl: 'assets/aistudio/image_055b02ca.png',
    screenshotWidth: 1877,
    screenshotHeight: 995,
    screenshotAspectClass: 'aspect-[1877/995]',
    screenshotBgClass: 'bg-white',
    liveUrl: 'https://neyroustoz.uz',
    liveLabel: 'neyroustoz.uz',
    previewVariant: 'neural',
    hasImplementedVsPlanned: true,
  },
  {
    id: 'hemisBot',
    index: '02',
    title: 'Mening hemisim',
    category: 'telegram',
    status: 'deployed',
    featured: true,
    screenshotUrl: 'assets/aistudio/image_8d23ea1f.png',
    screenshotWidth: 1232,
    screenshotHeight: 875,
    screenshotAspectClass: 'aspect-[1232/875]',
    screenshotBgClass: 'bg-[#1b1b1b]',
    qrCodeUrl: 'assets/aistudio/QR_f051199d.png',
    liveUrl: 'https://t.me/Iihhkllnnnbot',
    liveLabel: '@Iihhkllnnnbot',
    previewVariant: 'pipeline',
  },
  {
    id: 'avtoquizBot',
    index: '03',
    title: 'Avtoquizbot',
    category: 'telegram',
    status: 'deployed',
    featured: true,
    screenshotUrl: 'assets/aistudio/image_6804d2b2.png',
    screenshotWidth: 1220,
    screenshotHeight: 677,
    screenshotAspectClass: 'aspect-[1220/677]',
    screenshotBgClass: 'bg-[#212121]',
    qrCodeUrl: 'assets/aistudio/image_bbabffc9.png',
    liveUrl: 'https://t.me/avtoquiztestbot',
    liveLabel: '@avtoquiztestbot',
    previewVariant: 'document',
  },
  {
    id: 'topmaxsulotmarket',
    index: '04',
    title: 'TOPMAXSULOTMARKET',
    category: 'web',
    status: 'live',
    featured: true,
    screenshots: [
      {
        url: 'assets/aistudio/image_82801810.png',
        width: 1887,
        height: 1031,
        aspectClass: 'aspect-[1887/1031]',
        bgClass: 'bg-[#1e293b]',
      },
      {
        url: 'assets/aistudio/image_165a3533.png',
        width: 1890,
        height: 1016,
        aspectClass: 'aspect-[1890/1016]',
        bgClass: 'bg-[#f3f4f6]',
      },
      {
        url: 'assets/aistudio/image_a61e58dd.png',
        width: 1895,
        height: 1008,
        aspectClass: 'aspect-[1895/1008]',
        bgClass: 'bg-[#f3f4f6]',
      },
    ],
    liveUrl: 'https://adham1412.github.io/topmaxsulotmarket.uz/',
    liveLabel: 'topmaxsulotmarket.uz',
    previewVariant: 'storefront',
  },
  {
    id: 'valyutaBot',
    index: '05',
    title: 'Valyuta bot',
    category: 'telegram',
    status: 'deployed',
    featured: true,
    screenshots: [
      {
        url: 'assets/aistudio/image_f2965059.png',
        width: 1232,
        height: 870,
        aspectClass: 'aspect-[1232/870]',
        bgClass: 'bg-[#212121]',
      },
      {
        url: 'assets/aistudio/image_a445156f.png',
        width: 1225,
        height: 280,
        aspectClass: 'aspect-[1232/870]',
        bgClass: 'bg-[#17191d]',
      },
    ],
    qrCodeUrl: 'assets/aistudio/image_136fe138.png',
    liveUrl: 'https://t.me/valyuta_uz_usd_bot',
    liveLabel: '@valyuta_uz_usd_bot',
    previewVariant: 'currency',
  },
  {
    id: 'kinobot',
    index: '06',
    title: 'KinoBot',
    category: 'telegram',
    status: 'deployed',
    featured: false,
    screenshotUrl: 'assets/aistudio/image_666589ea.png',
    screenshotWidth: 1215,
    screenshotHeight: 897,
    screenshotAspectClass: 'aspect-[1215/897]',
    screenshotBgClass: 'bg-[#212121]',
    qrCodeUrl: 'assets/aistudio/image_c7967766.png',
    liveUrl: 'https://t.me/kinotezzbot',
    liveLabel: '@kinotezzbot',
    previewVariant: 'media',
  },
  {
    id: 'ishbot',
    index: '07',
    title: 'Ish beruvchi bot',
    category: 'telegram',
    status: 'deployed',
    featured: false,
    screenshotUrl: 'assets/aistudio/image_76d0f592.png',
    screenshotWidth: 1227,
    screenshotHeight: 677,
    screenshotAspectClass: 'aspect-[1227/677]',
    screenshotBgClass: 'bg-[#212121]',
    qrCodeUrl: 'assets/aistudio/image_274846d4.png',
    liveUrl: 'https://t.me/ishbor_ishberbot',
    liveLabel: '@ishbor_ishberbot',
    previewVariant: 'jobs',
  },
  {
    id: 'qarzDaftar',
    index: '08',
    title: 'QARZ DAFTAR',
    category: 'concepts',
    status: 'concept',
    featured: false,
    screenshotUrl: 'assets/aistudio/image_5aafdcce.png',
    screenshotWidth: 1536,
    screenshotHeight: 1024,
    screenshotAspectClass: 'aspect-[1536/1024]',
    screenshotBgClass: 'bg-[#012d13]',
    previewVariant: 'ledger',
  },
];

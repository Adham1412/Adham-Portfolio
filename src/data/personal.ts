export interface ContactConfig {
  email: string;
  github: string;
  telegram: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  website: string;
}

export const PERSONAL_CONFIG = {
  brand: 'ADHAM.',
  fullName: 'Adham Ochilov',
  portraitUrl: 'assets/aistudio/Adham_Ochilov_21464f66.jpg',
  locationKey: 'location' as const,
  universityYear: '2026',
  contact: {
    email: 'ochilovadham1204@gmail.com',
    github: 'https://github.com/Adham1412',
    telegram: 'https://t.me/adham04_1412',
    instagram: 'https://www.instagram.com/ochilov_adham_',
    youtube: 'https://www.youtube.com/@ochilov_adham',
    linkedin: '',
    website: 'https://adham1412.github.io/topmaxsulotmarket.uz/',
  } satisfies ContactConfig,
};

export const ACADEMIC_SUBJECT_IDS = [
  'computerVision',
  'signalProcessing',
  'operatingSystems',
  'parallelProgramming',
  'embeddedSystems',
  'multiAgentSystems',
  'dataScience',
  'eGovernment',
  'machineLearning',
  'deepLearning',
] as const;

export type AcademicSubjectId = (typeof ACADEMIC_SUBJECT_IDS)[number];

export const CREATIVE_ITEM_IDS = [
  'digitalSales',
  'academicServices',
  'freelance',
] as const;

export type CreativeItemId = (typeof CREATIVE_ITEM_IDS)[number];

export type BeyondLinkKey =
  | 'soff'
  | 'soffReferral'
  | 'doclab'
  | 'doclabReferral'
  | 'alldata'
  | 'alldataReferral';

export const BEYOND_CODE_LINKS: Record<BeyondLinkKey, string> = {
  soff: 'https://soff.uz/seller/241590',
  soffReferral: 'https://seller.soff.uz/auth/register/QFSOGH75GM',
  doclab: 'https://www.doclab.uz/author/6a3125cc61457c41db8265c5',
  doclabReferral: 'https://www.doclab.uz/auth/register/nzeafv7b',
  alldata: 'https://alldata.uz/vendors/ochilovadham2004/',
  alldataReferral: 'https://alldata.uz/my-account/become-a-vendor/?wcv_ref=BCEF1VSB',
};

export type ExpertiseId = 'ai' | 'software' | 'automation' | 'vision';

export interface ExpertiseItem {
  id: ExpertiseId;
  index: string;
}

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  { id: 'ai', index: '01' },
  { id: 'software', index: '02' },
  { id: 'automation', index: '03' },
  { id: 'vision', index: '04' },
];

export type TechCategoryId =
  | 'programming'
  | 'webBackend'
  | 'databases'
  | 'aiData'
  | 'telegram'
  | 'infrastructure';

export interface TechCategory {
  id: TechCategoryId;
  items: string[];
}

export const TECH_STACK: TechCategory[] = [
  {
    id: 'programming',
    items: ['Python', 'JavaScript', 'C++', 'HTML5', 'CSS3', 'Kotlin (basics)'],
  },
  {
    id: 'webBackend',
    items: ['Node.js', 'Express.js', 'Next.js', 'Tailwind CSS', 'REST API'],
  },
  {
    id: 'databases',
    items: ['PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    id: 'aiData',
    items: [
      'Google Gemini API',
      'DeepSeek API',
      'OpenRouter',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Matplotlib',
    ],
  },
  {
    id: 'telegram',
    items: ['aiogram', 'python-telegram-bot', 'Telegraf'],
  },
  {
    id: 'infrastructure',
    items: [
      'Ubuntu',
      'Linux',
      'SSH',
      'Git',
      'GitHub',
      'GitHub Actions',
      'Oracle Cloud VPS',
      'Alwaysdata',
      'Render',
      'Vercel',
      'Railway',
      'Netlify',
      'GitHub Pages',
    ],
  },
];

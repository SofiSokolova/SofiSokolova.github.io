// Everything the page says. Facts come from the CV project's profile/facts.md: change them there first.

export type Tone = 'coral' | 'mint' | 'sun' | 'neutral';

export interface LinkItem {
  label: string;
  href: string;
}

export const profile = {
  name: 'Sofiia Sokolova',
  firstName: 'Sofiia',
  lastName: 'Sokolova',
  location: 'Tallinn, Estonia',
  email: 'sofiia.sokolova.dev@gmail.com',
  github: 'https://github.com/SofiSokolova',
  linkedin: 'https://www.linkedin.com/in/sofiia-sokolova-543121210/',
  repo: 'https://github.com/SofiSokolova/SofiSokolova.github.io',
  status: 'Open to work',
  statusDetail: 'Frontend and full-stack roles · Tallinn or remote',
  summary:
    "Full-stack developer with 4 years of commercial experience in TypeScript, React, Vue, Node.js (NestJS) and PostgreSQL. On my last project, a retail web app shown at NRF Retail's Big Show 3 years in a row, I built several features end to end on my own, from a new database table to the UI and testing.",
  year: 2026,
} as const;

export const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export interface Project {
  id: string;
  title: string;
  badge: string;
  description: string;
  points: string[];
  tags: string[];
  links: LinkItem[];
  tone: Tone;
  visual: 'screens' | 'compare';
}

export const projects: Project[] = [
  {
    id: 'vibeish',
    title: 'Vibeish',
    badge: 'Early development',
    description:
      'Find your people through the things you love doing: swipe through plans nearby, ask to join, meet up.',
    points: [
      'One TypeScript codebase for Android and web, built with Expo Router.',
      'Supabase Postgres with row level security on every table, column-level grants and security definer functions.',
      'Access rules tested by running the migrations in an in-memory Postgres (PGlite), no Docker needed.',
      'Interface in 6 languages, with typed keys and a check that every language has every key.',
    ],
    tags: ['Expo', 'React Native', 'TypeScript', 'Supabase', 'PostgreSQL', 'PGlite'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/SofiSokolova/vibeish' }],
    tone: 'coral',
    visual: 'screens',
  },
  {
    id: 'benchmark',
    title: 'Does AI rendering keep the design?',
    badge: 'Benchmark',
    description:
      "Tested how well SDXL with ControlNet keeps geometry and materials against Blender's true depth and materials.",
    points: [
      'Compared two ControlNet inputs and two starting points on 6 frames and 3 seeds on an 8 GB laptop GPU, in ComfyUI by hand and through its API.',
      'Starting from the render cut colour shift from 17–20 to about 1.2.',
    ],
    tags: ['ComfyUI', 'SDXL', 'ControlNet', 'Blender'],
    links: [
      { label: 'Read the report', href: 'https://sofisokolova.github.io/archviz-controlnet-benchmark/' },
      { label: 'Code on GitHub', href: 'https://github.com/SofiSokolova/archviz-controlnet-benchmark' },
    ],
    tone: 'mint',
    visual: 'compare',
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const mainSkills: SkillGroup = {
  label: 'Frontend',
  items: ['TypeScript', 'JavaScript', 'React', 'Vue', 'Quasar', 'Material UI', 'Tailwind CSS', 'MobX'],
};

export const skillGroups: SkillGroup[] = [
  { label: 'Backend', items: ['Node.js', 'NestJS', 'REST APIs', 'Socket.IO'] },
  { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'TypeORM', 'Sequelize', 'Mongoose'] },
  { label: 'Mobile', items: ['Expo', 'React Native'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Bitbucket', 'Jira', 'Confluence', 'Figma'] },
  { label: 'AI tools', items: ['Claude', 'GitHub Copilot', 'ComfyUI'] },
  { label: 'Basics', items: ['Docker', 'Microservices', 'RabbitMQ'] },
];

export interface WorkProject {
  name: string;
  stack: string;
  text: string;
  tone: Tone;
}

export interface Job {
  title: string;
  company?: string;
  period: string;
  place?: string;
  text?: string;
  projects?: WorkProject[];
  marker: 'coral' | 'teal' | 'sun';
}

export const experience: Job[] = [
  {
    title: 'Sabbatical',
    period: 'Jan 2025 – present',
    place: 'Tallinn, Estonia',
    text: 'Personal projects (on GitHub) and AI tools; icons and patterns for Adobe Stock in Illustrator.',
    marker: 'coral',
  },
  {
    title: 'Full-Stack Developer',
    company: 'Cloud Works',
    period: 'Jun 2021 – Jan 2025',
    place: 'Remote',
    marker: 'teal',
    projects: [
      {
        name: 'Retail web app',
        stack: 'React, TypeScript, NestJS, PostgreSQL',
        text: 'Worked across the stack: PostgreSQL tables, migrations and data sync scripts, NestJS backend, React UI. Built the UI with Material UI, later Tailwind CSS.',
        tone: 'sun',
      },
      {
        name: 'Quasar app',
        stack: 'Vue, Quasar',
        text: 'Built the whole frontend on my own, without a team lead; maintained it for about a year.',
        tone: 'mint',
      },
      {
        name: 'Admin panel',
        stack: 'Vue, Knockout.js',
        text: 'Took part in migrating the Knockout.js frontend to Vue, in a monorepo with the backend.',
        tone: 'coral',
      },
      {
        name: 'Across projects',
        stack: 'Team and process',
        text: 'Managed a layout developer, led task estimation, reviewed pull requests and UI/UX designs, took part in architecture decisions.',
        tone: 'neutral',
      },
    ],
  },
  {
    title: 'Back-End Developer',
    company: 'SAYTION OÜ',
    period: 'Mar 2021 – May 2021',
    text: 'Built backend services, scheduled tasks, APIs and migrations with NestJS, TypeScript, Sequelize and Cron.',
    marker: 'sun',
  },
];

export const education = {
  degree: "Bachelor's degree in Computer Engineering",
  school: 'Kharkiv National University of Radio Electronics',
  period: '2016 – 2020',
};

export const languages = 'Ukrainian (native), Russian (native), English (B2), Estonian (A1)';

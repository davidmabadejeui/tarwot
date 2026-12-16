export type PortfolioProject = {
  id: string;
  title: string;
  description: string;
  summary: string;
  year: string;
  tags: string[];
  tone: 'cyan' | 'orange' | 'neutral';
  blocks: { type: 'text' | 'image' | 'video' | 'link'; title: string; body: string }[];
};

export const PUBLIC_URL = 'https://tarwot.dev/p/amara-okafor';
export const PUBLIC_HOST = 'tarwot.dev/p/amara-okafor';

export const OWNER = {
  name: 'Amara Okafor',
  handle: '@amara_design',
  email: 'amara@design.ch',
  bio:
    'Creative product designer passionate about exploring the intersection of design systems and coding. Open for principal UI design roles, design token infrastructure consulting, and high-impact component library architecture contracts.',
  role: 'Product Designer & UI Systems builder based in Zurich.',
  accountEmail: 'amara.doe@example.com',
  cohort: 'Member since October 2024',
};

export const PROFILE = {
  name: 'Amara Diop',
  username: 'amara_design',
  role: 'Product Designer & UI Systems builder based in Zurich.',
  publicHost: PUBLIC_HOST,
  publicProfileUrl: 'https://tarwot.com/amara_design',
  publicProfileHost: 'tarwot.com/amara_design',
  registeredEmail: 'amara.doe@example.com',
  cohort: 'Member since October 2024',
  email: 'amara@design.ch',
  bio: OWNER.bio,
  bioCount: 280,
  deletePlaceholder: 'example@gmail.com',
  deleteReason: 'I no longer need this service',
};

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'crumb-component-library',
    title: 'Crumb & Co. Component Library',
    description:
      'Comprehensive production-ready mobile design system & component tokens built for artisanal bakeries.',
    summary:
      'Engineered a tokenized component framework for a multi-platform bakery logistics platform. Includes responsive layout grids, WCAG AAA compliant color combinations, and production-ready variant sets.',
    year: '2026',
    tags: ['UI/UX Design'],
    tone: 'cyan',
    blocks: [
      { type: 'image', title: 'Phase 1 Pass B', body: 'Library tokens · 8px baseline grid' },
      { type: 'text', title: 'Design tokens', body: 'Color, type and spacing primitives shipped as one system.' },
      { type: 'link', title: 'Public URL', body: PUBLIC_HOST },
    ],
  },
  {
    id: 'grid-canvas',
    title: 'Grid Canvas',
    description: 'An interactive layout playground built on CSS subgrid and container queries.',
    summary: 'A responsive layout study with reusable grid primitives and live container-query demos.',
    year: '2026',
    tags: ['Layout', 'React'],
    tone: 'orange',
    blocks: [{ type: 'text', title: 'Layout study', body: 'Container-first components across four breakpoints.' }],
  },
  {
    id: 'meridian-icons',
    title: 'Meridian Icons',
    description: 'A 64-piece icon set drawn on a 24px grid with a single stroke weight.',
    summary: 'A coherent icon language for product teams, exported as SVG and React components.',
    year: '2025',
    tags: ['Icons', 'SVG'],
    tone: 'neutral',
    blocks: [{ type: 'image', title: 'Icon sheet', body: '64 glyphs on a 24px grid' }],
  },
];

export const CERTIFICATE = {
  title: 'UI/UX Design Certification',
  date: 'Completed 24th October 2026',
  description:
    'Learn to harness viral distribution techniques, craft compelling brand stories, and manage real-time ad attribution in this UI/UX design course.',
  meta: '32 Lessons · 16 Hours · 100% Complete',
};

export function projectById(id: string | undefined): PortfolioProject | undefined {
  return PROJECTS.find((project) => project.id === id);
}

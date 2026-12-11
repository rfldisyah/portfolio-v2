export const stackGroups = [
  {
    id: 'frontend',
    label: { en: 'Frontend', id: 'Frontend' },
    items: [
      'React / Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Redux',
      'React Native',
    ],
  },
  {
    id: 'backend',
    label: { en: 'Backend', id: 'Backend' },
    items: [
      'Node.js (Express)',
      'PHP / Laravel',
      'RESTful APIs',
      'GraphQL',
      'MySQL',
      'PostgreSQL',
    ],
  },
  {
    id: 'tools',
    label: { en: 'Tools', id: 'Alat' },
    items: [
      'Git & GitHub',
      'Docker',
      'Figma (UI/UX)',
      'Vercel',
      'Vite',
    ],
  },
];

export const constellationNodes = [
  { id: 'react', label: 'React', x: 24, y: 24 },
  { id: 'ts', label: 'TypeScript', x: 52, y: 16 },
  { id: 'tailwind', label: 'Tailwind', x: 16, y: 54 },
  { id: 'figma', label: 'Figma', x: 42, y: 46 },
  { id: 'node', label: 'Node.js', x: 74, y: 34 },
  { id: 'laravel', label: 'Laravel', x: 54, y: 74 },
  { id: 'mysql', label: 'MySQL', x: 82, y: 64 },
  { id: 'postgres', label: 'PostgreSQL', x: 76, y: 86 },
  { id: 'docker', label: 'Docker', x: 28, y: 82 },
  { id: 'git', label: 'Git', x: 88, y: 18 },
];

export const constellationEdges = [
  ['react', 'ts'],
  ['react', 'tailwind'],
  ['react', 'figma'],
  ['react', 'node'],
  ['ts', 'node'],
  ['node', 'mysql'],
  ['node', 'postgres'],
  ['node', 'docker'],
  ['laravel', 'mysql'],
  ['laravel', 'tailwind'],
  ['laravel', 'docker'],
  ['git', 'node'],
  ['git', 'ts'],
  ['figma', 'tailwind'],
];

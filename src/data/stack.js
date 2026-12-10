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

export const explodedLayers = [
  {
    id: 'ui',
    label: { en: '01 / UI & Spatial Map', id: '01 / UI & Peta Spasial' },
    detail: 'React + Tailwind + React Leaflet',
  },
  {
    id: 'components',
    label: { en: '02 / Motion & State', id: '02 / Motion & State' },
    detail: 'Modular Components + Client State',
  },
  {
    id: 'api',
    label: { en: '03 / API & AI Predict', id: '03 / API & Prediksi AI' },
    detail: 'REST Services + Commodity Forecast',
  },
  {
    id: 'database',
    label: { en: '04 / Data Layer', id: '04 / Lapisan Data' },
    detail: 'MySQL + Supply Chain Records',
  },
];

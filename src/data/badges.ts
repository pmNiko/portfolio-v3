export interface Badge {
  name: string;
  /** Path relative to /public or null for inline SVG */
  icon: string | null;
  /** Used for special inline SVG rendering */
  type?: 'n8n' | 'image';
}

export const badges: Badge[] = [
  { name: 'Node.js', icon: 'icons/badges/nodejs-original.svg', type: 'image' },
  { name: 'TypeScript', icon: 'icons/badges/typescript-original.svg', type: 'image' },
  { name: 'SOLID', icon: 'icons/badges/solid.svg', type: 'image' },
  { name: 'Testing', icon: 'icons/jest-js-icon.png', type: 'image' },
  { name: 'Express', icon: 'icons/badges/express-original.svg', type: 'image' },
  { name: 'React', icon: 'icons/badges/react-original.svg', type: 'image' },
  { name: 'Next.js', icon: 'icons/badges/nextjs-original.svg', type: 'image' },
  { name: 'Zustand', icon: 'icons/badges/zustand.svg', type: 'image' },
  { name: 'RxJS', icon: 'icons/badges/rxjs-logo.png', type: 'image' },
  { name: 'PostgreSQL', icon: 'icons/badges/postgresql-original.svg', type: 'image' },
  { name: 'Docker', icon: 'icons/badges/docker-original.svg', type: 'image' },
  { name: 'Python', icon: 'icons/badges/python-original.svg', type: 'image' },
  { name: 'AI', icon: 'icons/ia-badge.png', type: 'image' },
  { name: 'n8n', icon: null, type: 'n8n' },
];

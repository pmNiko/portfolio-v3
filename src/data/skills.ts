export interface Skill {
  name: string;
  icon: string; // lucide icon name
  tooltip: string;
  category: 'frontend' | 'backend' | 'infrastructure' | 'tools';
}

export const skills: Skill[] = [
  {
    name: 'Frontend',
    icon: 'Code2',
    tooltip: 'React, SolidJS, Astro, TypeScript',
    category: 'frontend',
  },
  {
    name: 'Backend',
    icon: 'Server',
    tooltip: 'Node.js, Express, NestJS, FastAPI, Python',
    category: 'backend',
  },
  {
    name: 'SQL / NoSQL',
    icon: 'Database',
    tooltip: 'PostgreSQL, MongoDB, Firebase',
    category: 'backend',
  },
  {
    name: 'AWS / Azure / Google',
    icon: 'Cloud',
    tooltip: 'EC2, S3, Cloud Functions',
    category: 'infrastructure',
  },
  {
    name: 'Expo Android / iOS',
    icon: 'Smartphone',
    tooltip: 'React Native, Expo SDK',
    category: 'frontend',
  },
  {
    name: 'CI/CD',
    icon: 'GitBranch',
    tooltip: 'GitHub Actions, Jenkins',
    category: 'infrastructure',
  },
  {
    name: 'Firebase / Supabase',
    icon: 'Zap',
    tooltip: 'Real-time DB, Auth, Hosting',
    category: 'backend',
  },
  {
    name: 'Sysadmin / DevOps',
    icon: 'Terminal',
    tooltip: 'Docker, Kubernetes, Dokploy, Linux',
    category: 'infrastructure',
  },
  {
    name: 'OAuth',
    icon: 'ShieldCheck',
    tooltip: 'OAuth2, Google Auth, JWT',
    category: 'tools',
  },
  {
    name: 'Pagos',
    icon: 'CreditCard',
    tooltip: 'Mercado Pago, Stripe, webhooks',
    category: 'tools',
  },
  {
    name: 'Nginx',
    icon: 'Network',
    tooltip: 'Reverse proxy, SSL, load balancing',
    category: 'infrastructure',
  },
  {
    name: 'MCP / IA',
    icon: 'Cpu',
    tooltip: 'Claude, Cursor, Windsurf, n8n',
    category: 'tools',
  },
];

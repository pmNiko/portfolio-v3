export interface Project {
  id: string;
  /** key into t.projects.items */
  i18nKey: 'appsmagob' | 'jsSimulator' | 'mapapp' | 'pythonLearning';
  title: string;
  tech: string[];
  github: string | null;
  github2?: string;
  demo: string | null;
  icon: string;
  date: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'appsmagob',
    i18nKey: 'appsmagob',
    title: 'AppSmaGob',
    tech: ['React', 'TypeScript', 'CI/CD', 'GitHub Actions', 'Docker'],
    github: null,
    demo: 'https://app.sma.gob.ar',
    icon: 'icons/appsmagob.png',
    date: 'Oct 2025',
    featured: true,
  },
  {
    id: 'js-event-loop',
    i18nKey: 'jsSimulator',
    title: 'JS Event Loop Simulator',
    tech: ['React', 'TypeScript', 'Zustand', 'Tailwind CSS'],
    github: 'https://github.com/pmNiko/JS-Event-Loop-Simulator',
    demo: 'https://pmniko.github.io/JS-Event-Loop-Simulator/',
    icon: 'icons/event-loop.png',
    date: 'Oct 2025',
    featured: true,
  },
  {
    id: 'mapapp',
    i18nKey: 'mapapp',
    title: 'MapApp',
    tech: ['React', 'TypeScript', 'Mapbox API'],
    github: 'https://github.com/pmNiko/MapApp',
    demo: 'https://maps-app-niko.netlify.app',
    icon: 'icons/maps.png',
    date: 'Ene 2023',
  },
  {
    id: 'python-learning',
    i18nKey: 'pythonLearning',
    title: 'Python Learning Path',
    tech: ['Python', 'POO', 'Educación', 'GitHub'],
    github: 'https://github.com/pmNiko/programacion-en-python',
    github2: 'https://github.com/pmNiko/POO-Python',
    demo: null,
    icon: 'icons/python.png',
    date: 'Dic 2021',
  },
];

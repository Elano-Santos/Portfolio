import { ContactLink, Project, TechGroup } from '../models/portfolio.model';

export const PROFILE = {
  name: 'Elano Santos',
  role: 'Desenvolvedor Front-End',
  headline: 'Construindo interfaces modernas e aplicações web com Angular e TypeScript.',
  heroDescription:
    'Foco em código organizado, experiência do usuário e evolução contínua através de projetos práticos.',
  aboutParagraphs: [
    'Desenvolvedor com foco em Front-End, construindo aplicações web modernas com Angular, TypeScript e Tailwind CSS.',
    'Prestes a iniciar a graduação em Análise e Desenvolvimento de Sistemas (ADS), sigo aprofundando minha base em arquitetura de componentes, gerenciamento de estado e boas práticas através de projetos reais — com foco atual no desenvolvimento de um e-commerce em Angular.',
  ],
  highlights: [
    { label: 'Foco Principal', value: 'Desenvolvimento Front-End' },
    { label: 'Formação', value: 'Iniciando ADS em breve' },
    { label: 'Stack Atual', value: 'Angular, TypeScript & Tailwind' },
  ],
};

export const TECH_GROUPS: TechGroup[] = [
  {
    category: 'Front-End',
    items: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Bootstrap',
      'HTML5',
      'CSS3',
    ],
  },
  {
    category: 'Versionamento & Deploy',
    items: ['Git', 'GitHub', 'Vercel'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Ecommerce Angular',
    subtitle: 'Loja virtual com catálogo em cards, favoritos e carrinho sincronizados',
    description:
      'Projeto principal em desenvolvimento, focado em componentização, tipagem com TypeScript e fluxo real de estado entre listagem de produtos, barra de navegação, favoritos e carrinho.',
    status: 'Em desenvolvimento',
    technologies: ['Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    features: [
      'Página principal exibindo catálogo de produtos em cards',
      'Botões nos cards para adicionar aos favoritos e ao carrinho',
      'Links dedicados no header para acessar favoritos e carrinho',
      'Remoção de itens funcionando tanto no carrinho quanto nos favoritos',
    ],
    highlight: true,
    liveUrl: 'https://ecommerce-angular-inky.vercel.app/',
    repoUrl: 'https://github.com/Elano-Santos/ecommerce-angular',
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    label: 'E-mail',
    value: 'elanosantos.santos098@gmail.com',
    href: 'mailto:elanosantos.santos098@gmail.com',
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/elano-santos',
    href: 'https://www.linkedin.com/in/elano-santos-2663582ba/',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/Elano-Santos',
    href: 'https://github.com/Elano-Santos',
    external: true,
  },
];

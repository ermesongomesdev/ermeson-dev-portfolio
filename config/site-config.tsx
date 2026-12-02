import { ICONS } from '@/components/icons';
import { Mail, User, Zap } from 'lucide-react';

const LINKEDIN_URL = 'https://www.linkedin.com/in/ermeson-gomes';

export const SITE_CONFIG = {
  profile: {
    name: 'Ermeson Dev',
    displayName: 'Ermeson Dev',
    username: 'Meson Dev',
    avatar: '/images/meson.jpg',  
    description:
      'Desenvolvedor Full Stack com foco na criação de experiências digitais modernas, funcionais e de alto desempenho.',
    jobTitle: 'Desenvolvedor Full Stack',
  },
  // Storing Cal.com booking preferences safely in one place
  booking: {
    calUsername: 'ermesongomesdev',
    namespace: '15min',
    defaultLayout: 'month_view' as const, // "month_view" | "week_view" | "column_view"
  },

  SITE_INFO: {
    title: 'Ermeson Dev • Portfólio de Desenvolvedor',
    description:
      'Portfólio de Ermeson Dev — Desenvolvedor Full Stack especializado na criação de aplicações web modernas, rápidas e funcionais com React, Next.js e tecnologias atuais.',
    url: process.env.SITE_URL || 'https://dark-portfolio-site.vercel.app',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const MAIN_MENU = [
  {
    title: 'Início',
    href: '/',
    icon: <User />,
  },
  {
    title: 'Serviços',
    href: '/services',
    icon: <Zap />,
  },
  {
    title: 'Contato',
    href: '/contact',
    icon: <Mail />,
  },
];

export const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    icon: <ICONS.socials.instagram size={24} />,
    link: 'https://www.instagram.com/mesonkkj?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==',
  },
  {
    label: 'GitHub',
    icon: <ICONS.socials.github size={24} />,
    link: 'https://github.com/ermesongomesdev',
  },
  {
    label: 'LinkedIn',
    icon: <ICONS.socials.linkedin size={24} />,
    link: 'https://www.linkedin.com/in/ermeson-gomes',
  },
];

export const LOGOS_CAROUSEL = [
  {
    name: 'Discord',
    link: 'https://discord.com/users/1218006047898210409',
    icon: ICONS.logosCarousel.discord,
  },
  {
    name: 'Instagram',
    link: 'https://www.instagram.com/mesonkkj?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==',
    icon: ICONS.logosCarousel.instagram,
  },
  {
    name: 'LinkedIn',
    link: 'https://www.linkedin.com/in/ermeson-gomes',
    icon: ICONS.logosCarousel.linkedin,
  },
  {
    name: 'Spotify',
    link: 'https://open.spotify.com/user/31kel2qutbpggywwrjyy5xyibmyi?si=1e076dabe1c34aa8',
    icon: ICONS.logosCarousel.spotify,
  },
  {
    name: 'Pinterest',
    link: 'https://pin.it/6jPEfEf6R',
    icon: ICONS.logosCarousel.pinterest,
  },
];

export const COUNTER_LISTS = [
  {
    id: 1,
    title: 'Clientes satisfeitos',
    value: 8,
  },
  {
    id: 2,
    title: 'Anos de experiência',
    value: 2,
  },
  {
    id: 3,
    title: 'Projetos concluídos',
    value: 10,
  },
  {
    id: 4,
    title: 'Prêmios recebidos',
    value: 1,
  },
];

export const EXPERIENCE_LISTS = [
 
  {
    id: 1,
    year: '2026',
    title: 'Desenvolvedor Full Stack',
    company: 'OMNI HUB CORP',
    label: 'Empresa de tecnologia',
    description:
      'Fiquei responsavel por toda a parte tecnologica da empresa, tomei iniciativas de design de produto, defini estratégias de web design e alinhei as soluções aos objetivos do negócio.',
    link: 'https://omni-hub-corp.onrender.com/',
    logo: ICONS.experienceCompaniesLogos.Athon,
  },
  {
    id: 2,
    year: '2026 - ATUAL',
    title: 'Designer UI/UX',
    company: 'Veltrium Studio',
    label: 'Startup de tecnologia',
    description:
      'Conduzi projetos de UI/UX da concepção à entrega, realizei testes com usuários e aprimorou as interfaces.',
    link: 'veltrium.com',
    logo: ICONS.experienceCompaniesLogos.Vortex,
  },
  
  
];

export const STACK_LISTS = [
  {
    id: 1,
    title: 'Front-end',
    description: 'Ferramenta de design de interfaces',
    logo: ICONS.stackLists.figma,
    link: 'https://www.figma.com',
  },
  {
    id: 2,
    title: 'Back-end',
    description: 'Ferramenta de produtividade',
    logo: ICONS.stackLists.notion,
    link: 'https://www.notion.so',
  },
  {
    id: 3,
    title: 'Motion Design',
    description: 'Ferramenta visual sem código',
    logo: ICONS.stackLists.webflow,
    link: 'https://www.webflow.com',
  },
  {
    id: 4,
    title: 'Vscode',
    description: 'Ferramenta visual sem código',
    logo: ICONS.stackLists.framer,
    link: 'https://www.framer.com',
  },
  {
    id: 5,
    title: 'Banco de Dados',
    description: 'Ferramenta de produtividade',
    logo: ICONS.stackLists.slack,
    link: 'https://slack.com',
  },
  {
    id: 6,
    title: 'Gerenciamento de projetos',
    description: 'Ferramenta de produtividade',
    logo: ICONS.stackLists.asana,
    link: 'https://www.asana.com',
  },
];

export const SERVICES = [
  {
    id: 1,
    title: 'Design de sites',
    description: 'Criação de sites atraentes, intuitivos e preparados para oferecer uma boa experiência ao usuário.',
    icon: ICONS.services.webDesign,
  },
  {
    id: 2,
    title: 'Desenvolvimento web',
    description: 'Transformação de ideias em soluções web robustas, funcionais e escaláveis.',
    icon: ICONS.services.webdev,
  },
  {
    id: 3,
    title: 'Design gráfico',
    description: 'Criação de peças visuais que comunicam ideias e fortalecem a identidade de marcas.',
    icon: ICONS.services.graphicDesign,
  },
  {
    id: 4,
    title: 'Otimização para mecanismos de busca',
    description: 'Melhoria da visibilidade nos mecanismos de busca e atração de tráfego orgânico.',
    icon: ICONS.services.seo,
  },
];

export const SHOW_CASE_PROJECTS = [
  {
    id: 1,
    title: 'OMNI HUB CORP',
    description: 'Apresentação de soluções de seguranças digitais e experiências desenvolvidas para diferentes objetivos.',
    link: 'https://omni-hub-corp.onrender.com/',
    type: 'MVP',
    theme: 'Futurista',
    pages: 4,
    image: '/images/projects/project-1.png',
  },
  {
    id: 2,
    title: 'Arkyra',
    description: 'Uma experiência digital criada para o universo do design.',
    link: 'https://arkyra.netlify.app/',
    type: 'Design',
    theme: 'Escuro',
    pages: 5,
    image: '/images/projects/project-2.png',
  },
];

export const TESTINOMIALS = [
  
  {
    id: 2,
    name: 'Clayton Sousa',
    description:
      'Trabalhar com você meu amigo, transformou a presença digital da minha ideia em algo incrível. O resultado visual e a atenção aos detalhes foram excelentes.',
    location: 'Minas Gerais, Brasil.',
  },
  {
    id: 3,
    name: 'Simone Coelho',
    description:
      'A criatividade e o conhecimento técnico que você possui transformaram minha ideia de site em uma plataforma moderna, atraente e aconchegante.',
    location: 'Minas Gerais, Brasil.',
  },
  {
    id: 4,
    name: 'Rogerio Ranakoski',
    description:
      'Você transformou meu site antigo em uma experiência moderna, organizada e muito mais agradável de usar.',
    location: 'Rogerio Ranakoski, Espanha.',
  },
  {
    id: 5,
    name: 'Vicente Gomes',
    description:
      'Você transformou minha ideia de site em uma plataforma moderna e funcional.',
    location: 'São Paulo, Brasil.',
  },
];

export const SERVICES_PLANS = [
  {
    id: 1,
    service: 'Design de sites',
    price: '$50',
    description: 'Criação de sites atraentes, intuitivos e preparados para oferecer uma boa experiência ao usuário.',
    completedWorks: '5+',
    experience: '3+',
    totalHoursWorked: '500 horas',
    icon: ICONS.services.webDesign,
  },
  {
    id: 2,
    service: 'Desenvolvimento web',
    price: '$60',
    description: 'Transformação de ideias em soluções web robustas, funcionais e escaláveis.',
    completedWorks: '3+',
    experience: '4+',
    totalHoursWorked: '420 horas',
    icon: ICONS.services.webdev,
  },
  {
    id: 3,
    service: 'Design gráfico',
    price: '$40',
    description: 'Criação de peças visuais que comunicam ideias e fortalecem a identidade de marcas.',
    completedWorks: '4+',
    experience: '3+',
    totalHoursWorked: '328 horas',
    icon: ICONS.services.graphicDesign,
  },
  {
    id: 4,
    service: 'SEO',
    price: '$70',
    description: 'Melhoria da visibilidade nos mecanismos de busca e atração de tráfego orgânico.',
    completedWorks: '2+',
    experience: '2+',
    totalHoursWorked: '223 horas',
    icon: ICONS.services.seo,
  },
];

export const FAQs = [
  {
    question: 'Você atende clientes à distância?',
    answer:
      'Sim! A comunicação pode acontecer por e-mail, chamadas de vídeo e ferramentas de organização de projetos, permitindo acompanhar o trabalho mesmo à distância.',
  },
  {
    question: 'Meu site funcionará bem em celulares?',
    answer:
      'Sim. Os projetos são desenvolvidos para se adaptar a diferentes tamanhos de tela, incluindo celulares, tablets e computadores.',
  },
  {
    question: 'Quanto tempo leva para concluir um projeto?',
    answer:
      'O prazo depende do escopo, da quantidade de páginas e das funcionalidades necessárias. Depois de entender os requisitos, é possível definir um cronograma realista e acompanhar cada etapa.',
  },
  {
    question: 'É possível integrar ferramentas de terceiros ao meu site?',
    answer:
      'Sim. É possível integrar plataformas, serviços de pagamento, recursos de e-commerce, redes sociais, ferramentas de e-mail e outras soluções conforme a necessidade do projeto.',
  },
  {
    question: 'Você oferece manutenção de sites?',
    answer:
      'A manutenção pode incluir atualizações, correções, melhorias de desempenho e implementação de novos recursos para manter o site funcionando corretamente.',
  },
  {
    question: 'Como funcionam as revisões do site?',
    answer:
      'As revisões são alinhadas durante o desenvolvimento. O retorno do cliente é considerado para ajustar o resultado aos objetivos e às necessidades do projeto.',
  },
  {
    question: 'Você consegue otimizar meu site?',
    answer:
      'Sim. A otimização pode envolver estrutura das páginas, metadados, URLs, desempenho e boas práticas de SEO para melhorar a visibilidade nos mecanismos de busca.',
  },
  {
    question: 'Quais são as condições de pagamento?',
    answer:
      'As condições são definidas conforme o escopo e a duração do projeto. Os detalhes são combinados antes do início do trabalho.',
  },
];

export const FOLLOWERS_DATA = [
  {
    platform: 'Instagram',
    followers: '',
    url: 'https://www.instagram.com/mesonkkj?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==',
    icon: ICONS.socials.instagram,
  },
  {
    platform: 'LinkedIn',
    followers: '',
    url: 'https://www.linkedin.com/in/ermeson-gomes',
    icon: ICONS.socials.linkedin,
  },
  {
    platform: 'GitHub',
    followers: '',
    url: 'https://github.com/ermesongomesdev',
    icon: ICONS.socials.github,
  },
  {
    platform: 'WhatsApp',
    followers: '',
    url: 'https://wa.me/5588997250826?text=Quero%20montar%20um%20or%C3%A7amento!',
    icon: ICONS.socials.whatsapp,
  },
];

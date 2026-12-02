import {
  Clapperboard,
  FileText,
  Gauge,
  LayoutDashboard,
  MousePointer2,
  PanelsTopLeft,
  Rocket,
  ShoppingCart,
  Workflow,
  Wrench,
} from 'lucide-react';

// Estes dois serviços continuam disponíveis na seção resumida da página inicial.
// Não adicionar os novos serviços abaixo a este array.
export const ADDITIONAL_SERVICES = [
  {
    id: 5,
    title: 'Lojas virtuais e e-commerce',
    description:
      'Desenvolvimento de loja online com catálogo e páginas de produto, carrinho e checkout. Integração de pagamentos e opções de entrega conforme as necessidades da operação.',
    icon: ShoppingCart,
  },
  {
    id: 6,
    title: 'Integração de APIs e automações',
    description:
      'Conecte seu site a serviços externos, sistemas e plataformas. Integrações via APIs e webhooks para sincronizar informações e automatizar etapas do processo.',
    icon: Workflow,
  },
];

// Serviços adicionais exibidos exclusivamente na página /services.
export const ADDITIONAL_SERVICE_PLANS = [
  {
    id: 5,
    service: 'Lojas virtuais e e-commerce',
    price: 'Sob consulta',
    description:
      'Desenvolvimento de loja online com catálogo e páginas de produto, carrinho e checkout. Integração de pagamentos e opções de entrega conforme as necessidades da operação.',
    infoRows: [
      { label: 'Catálogo e páginas de produto', value: 'Estruturados' },
      { label: 'Carrinho e checkout', value: 'Integrados' },
      { label: 'Pagamentos e frete', value: 'Configuráveis' },
    ],
    icon: ShoppingCart,
  },
  {
    id: 6,
    service: 'Integração de APIs e automações',
    price: 'Sob consulta',
    description:
      'Conecte seu site a serviços externos, sistemas e plataformas. Integrações via APIs e webhooks para sincronizar informações e automatizar etapas do processo.',
    infoRows: [
      { label: 'APIs e serviços externos', value: 'Conectados' },
      { label: 'Webhooks e sincronização', value: 'Automatizados' },
      { label: 'Fluxos entre plataformas', value: 'Sob medida' },
    ],
    icon: Workflow,
  },
  {
    id: 7,
    service: 'Landing pages estratégicas',
    price: 'Sob consulta',
    description:
      'Páginas focadas em apresentar produtos, serviços ou campanhas com hierarquia visual clara, conteúdo objetivo e chamadas para ação bem posicionadas.',
    infoRows: [
      { label: 'Estrutura e conteúdo', value: 'Planejados' },
      { label: 'Formulários e CTAs', value: 'Configuráveis' },
      { label: 'Versão para celular', value: 'Responsiva' },
    ],
    icon: PanelsTopLeft,
  },
  {
    id: 8,
    service: 'Dashboards e painéis administrativos',
    price: 'Sob consulta',
    description:
      'Painéis web para acompanhar informações, visualizar indicadores e gerenciar dados ou operações em uma interface organizada e adaptada ao fluxo do negócio.',
    infoRows: [
      { label: 'Painéis e indicadores', value: 'Personalizados' },
      { label: 'Acesso de usuários', value: 'Configurável' },
      { label: 'Visualização de dados', value: 'Interativa' },
    ],
    icon: LayoutDashboard,
  },
  {
    id: 9,
    service: 'UI/UX design e prototipagem',
    price: 'Sob consulta',
    description:
      'Planejamento de fluxos, wireframes e interfaces. Protótipos navegáveis ajudam a visualizar a experiência antes do desenvolvimento.',
    infoRows: [
      { label: 'Fluxos e wireframes', value: 'Estruturados' },
      { label: 'Protótipos', value: 'Interativos' },
      { label: 'Biblioteca visual', value: 'Organizada' },
    ],
    icon: MousePointer2,
  },
  {
    id: 10,
    service: 'Manutenção e suporte de sites',
    price: 'Sob consulta',
    description:
      'Ajustes, correções e atualizações para manter o site funcionando conforme sua necessidade, com evolução gradual de conteúdo e funcionalidades.',
    infoRows: [
      { label: 'Correções e atualizações', value: 'Sob demanda' },
      { label: 'Ajustes de conteúdo', value: 'Incluídos no escopo' },
      { label: 'Melhorias evolutivas', value: 'Planejadas' },
    ],
    icon: Wrench,
  },
  {
    id: 11,
    service: 'Otimização de performance web',
    price: 'Sob consulta',
    description:
      'Análise técnica para identificar gargalos e melhorar carregamento, responsividade e experiência de navegação em diferentes dispositivos.',
    infoRows: [
      { label: 'Auditoria de desempenho', value: 'Técnica' },
      { label: 'Carregamento de recursos', value: 'Otimizado' },
      { label: 'Core Web Vitals', value: 'Analisados' },
    ],
    icon: Gauge,
  },
  {
    id: 12,
    service: 'Motion design para interfaces',
    price: 'Sob consulta',
    description:
      'Animações, transições e microinterações para orientar ações, destacar informações e dar personalidade à experiência digital sem prejudicar a navegação.',
    infoRows: [
      { label: 'Microinterações', value: 'Personalizadas' },
      { label: 'Transições de interface', value: 'Suaves' },
      { label: 'Desempenho', value: 'Considerado' },
    ],
    icon: Clapperboard,
  },
  {
    id: 13,
    service: 'CMS e gestão de conteúdo',
    price: 'Sob consulta',
    description:
      'Configuração de estrutura para atualizar textos, imagens e páginas sem precisar alterar o código a cada publicação.',
    infoRows: [
      { label: 'Painel de edição', value: 'Configurável' },
      { label: 'Conteúdo e páginas', value: 'Organizados' },
      { label: 'Publicação', value: 'Simplificada' },
    ],
    icon: FileText,
  },
  {
    id: 14,
    service: 'Publicação e configuração de hospedagem',
    price: 'Sob consulta',
    description:
      'Preparação e publicação do projeto em ambiente de produção, com configuração de domínio, variáveis de ambiente e certificado de segurança quando aplicável.',
    infoRows: [
      { label: 'Ambiente de produção', value: 'Configurado' },
      { label: 'Domínio e certificado SSL', value: 'Quando aplicável' },
      { label: 'Entrega e validação', value: 'Acompanhadas' },
    ],
    icon: Rocket,
  },
];

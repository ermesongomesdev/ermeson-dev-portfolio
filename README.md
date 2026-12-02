Ermeson Dev | Portfólio
Portfólio profissional de Ermeson Correia Gomes, desenvolvido para apresentar sua atuação em desenvolvimento Full Stack, design de interfaces e criação de soluções digitais.

O projeto reúne apresentação profissional, experiências, projetos, serviços e canais de contato em uma interface responsiva, com temas claro e escuro.
Visão geral
O portfólio foi criado com foco em três pontos:
- Apresentação profissional: informações sobre minha atuação, experiências e competências.
- Demonstração de projetos: apresentação de soluções digitais e dos objetivos atendidos por cada projeto.
- Contato: caminhos para conversar sobre projetos, solicitar serviços e acessar meus canais profissionais.
Funcionalidades
- Interface responsiva para desktop e dispositivos móveis.
- Alternância entre tema claro e tema escuro.
- Animações e transições de interface com Motion.
- Navegação por seções e páginas de serviços e contato.
- Pesquisa para localizar conteúdos do portfólio.
- Apresentação de experiências, projetos, serviços e depoimentos.
- Formulário de contato integrado ao EmailJS.
- Atalho de e-mail com assunto e mensagem pré-preenchidos.
- Visualizador de currículo em PDF, com opção de abrir em nova aba e baixar os documentos PDF e DOCX.
Tecnologias
- Framework: Next.js 16 com App Router.
- Linguagem: TypeScript e TSX.
- Interface: React e Tailwind CSS.
- Animações: Motion.
- Ícones: Lucide React e conjunto de ícones próprio do projeto.
- Envio de mensagens: EmailJS.
- Gerenciador de pacotes: pnpm.
- Hospedagem planejada: Vercel.
Executar localmente
Pré-requisitos
- Node.js compatível com a versão do Next.js utilizada no projeto.
- pnpm instalado.
- Git, caso queira clonar o repositório.
Instalação
Clone o repositório:
git clone https://github.com/ermesongomesdev/ermeson-dev-portfolio.git
cd ermeson-dev-portfolio
Instale as dependências:
pnpm install
Configure as variáveis de ambiente descritas na próxima seção e inicie o servidor de desenvolvimento:
pnpm dev
Abra http://localhost:3000 no navegador.
Variáveis de ambiente
Crie um arquivo .env.local na raiz do projeto. Preencha os valores com as credenciais da sua própria conta do EmailJS e com o endereço de e-mail de contato.
NEXT_PUBLIC_TO_EMAIL=seu-email@exemplo.com
NEXT_PUBLIC_EMAILJS_SERVICE_ID=seu_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=seu_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=sua_public_key
As variáveis NEXT_PUBLIC_EMAILJS_* são utilizadas pela integração do formulário com o EmailJS. NEXT_PUBLIC_TO_EMAIL é utilizado pelo atalho de e-mail do portfólio.
Não publique o arquivo .env.local nem valores secretos no repositório. Na Vercel, cadastre as variáveis individualmente em Project Settings → Environment Variables. Depois de alterar variáveis na Vercel, gere um novo deploy.

Currículo
O visualizador do currículo utiliza arquivos estáticos armazenados em public/documentos/.

Mantenha os arquivos com estes nomes para que os caminhos configurados no componente funcionem:
public/
└── documentos/
    ├── curriculo-ermeson-gomes.pdf
    └── curriculo-ermeson-gomes.docx
Os arquivos são acessados pelo navegador em /documentos/curriculo-ermeson-gomes.pdf e /documentos/curriculo-ermeson-gomes.docx.
Estrutura principal
.
├── app/                  # Rotas e páginas do Next.js
├── components/           # Componentes reutilizáveis da interface
├── config/               # Configurações, conteúdos e dados do portfólio
├── public/               # Imagens, ícones e documentos estáticos
├── styles/               # Estilos do projeto, quando aplicável
├── .env.local            # Variáveis locais, não versionar
├── package.json          # Scripts e dependências
├── pnpm-lock.yaml        # Versões travadas das dependências
└── tsconfig.json         # Configuração do TypeScript
Scripts
Os comandos principais do projeto são:
pnpm dev       # Inicia o ambiente de desenvolvimento
pnpm build     # Gera a versão otimizada de produção
pnpm start     # Inicia a aplicação compilada
Para validar a versão de produção antes de publicar:
pnpm build
Publicação na Vercel
1. Envie o repositório para o GitHub.
2. Entre na Vercel e importe o repositório.
3. Confirme que o framework identificado é Next.js e que o diretório raiz é ./.
4. Cadastre as variáveis de ambiente utilizadas em .env.local nas configurações do projeto da Vercel.
5. Inicie o deploy.
6. Após a publicação, teste formulário, navegação, pesquisa, temas, visualizador e downloads do currículo.
A Vercel pode identificar o pnpm pelo arquivo pnpm-lock.yaml. Mantenha apenas o arquivo de lock correspondente ao gerenciador utilizado no projeto.
Contato
Ermeson Correia Gomes
Desenvolvedor Full Stack | UI/UX
Várzea Alegre, Ceará, Brasil  
- Portfólio: https://dark-portfolio-site.vercel.app
- GitHub: https://github.com/ermesongomesdev
- LinkedIn: https://www.linkedin.com/in/ermeson-gomes
- E-mail: ermesoncgomes.dev@gmail.com
Desenvolvido por Ermeson Dev.
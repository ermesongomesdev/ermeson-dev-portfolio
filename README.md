<div align="center">

  <img src="https://raw.githubusercontent.com/ermesongomesdev/ermeson-dev-portfolio/main/public/logo-ermeson.png" alt="Ermeson Dev" width="110" />

  <h1>Ermeson Dev</h1>
  <h3>Eu construo o que a sua empresa precisa para escalar.</h3>

  <p>
    Desenvolvimento Full Stack de alta performance: APIs blindadas no back-end e interfaces ultra-rápidas no front-end.
  </p>

  <p>
    <a href="https://github.com/ermesongomesdev">
      <img src="https://img.shields.io/badge/GitHub-ermesongomesdev-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
    </a>
    <a href="mailto:ermesoncgomes.dev@gmail.com">
      <img src="https://img.shields.io/badge/Email-Entre%20em%20contato-8B5CF6?style=for-the-badge&logo=gmail&logoColor=white" alt="E-mail" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Motion-000000?style=flat-square&logo=framer&logoColor=white" alt="Motion" />
  </p>

</div>

---

## Sobre o projeto

Este repositório contém meu portfólio profissional: uma experiência digital criada para apresentar minha trajetória, competências, projetos e serviços.

Mais do que reunir informações, o objetivo é demonstrar como penso e desenvolvo produtos digitais, combinando engenharia de software, experiência do usuário e atenção aos detalhes visuais.

## O que você encontra aqui

| Área | O que apresenta |
|:--|:--|
| **Sobre** | Minha apresentação, posicionamento e trajetória profissional. |
| **Experiência** | Minha atuação profissional e principais responsabilidades. |
| **Projetos** | Soluções desenvolvidas, seus objetivos e aplicações. |
| **Tecnologias** | Ferramentas e tecnologias que fazem parte do meu trabalho. |
| **Serviços** | Soluções digitais e formas de contratação. |
| **Contato** | Canais para conversar sobre ideias, projetos e oportunidades. |

## Destaques

- Layout responsivo para desktop, tablet e dispositivos móveis.
- Tema claro e escuro.
- Animações e transições de interface com Motion.
- Navegação por páginas e seções.
- Pesquisa de conteúdo no portfólio.
- Seções de experiência, projetos, serviços e depoimentos.
- Formulário de contato integrado ao EmailJS.
- Acesso ao currículo em PDF e DOCX.
- Metadados e configurações de SEO.

## Stack utilizada

<div align="center">

| Categoria | Tecnologias |
|:--|:--|
| **Framework** | Next.js · React |
| **Linguagem** | TypeScript · TSX |
| **Estilização** | Tailwind CSS · CSS |
| **Animações** | Motion |
| **Ícones** | Lucide React · ícones personalizados |
| **Integrações** | EmailJS |
| **Versionamento** | Git · GitHub |
| **Deploy** | Vercel |

</div>

## Executar localmente

### Requisitos

- Node.js instalado.
- npm instalado.
- Git instalado para clonar o repositório.

### 1. Clone o projeto

```bash
git clone https://github.com/ermesongomesdev/ermeson-dev-portfolio.git
cd ermeson-dev-portfolio
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto. Use o `.env.example` como referência e informe os dados da sua própria conta do EmailJS.

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=seu_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=seu_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=sua_public_key
NEXT_PUBLIC_TO_EMAIL=seu_email@exemplo.com
```

> **Segurança:** nunca envie `.env.local` ao GitHub. O arquivo deve permanecer ignorado pelo Git. Não coloque senhas, tokens privados ou credenciais de servidor em variáveis com prefixo `NEXT_PUBLIC_`, pois elas podem ficar disponíveis no navegador.

### 4. Inicie o ambiente de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Comandos disponíveis

```bash
npm run dev      # Inicia o ambiente local
npm run build    # Gera a versão de produção
npm run start    # Inicia a aplicação compilada
```

Para validar o projeto antes de publicar, execute:

```bash
npm run build
```

## Estrutura do projeto

```text
.
├── app/                  # Rotas, páginas e layouts do Next.js
├── components/           # Componentes reutilizáveis
├── config/               # Configurações e conteúdos do portfólio
├── hooks/                # Hooks personalizados
├── lib/                  # Utilitários, integrações e configurações
├── public/               # Imagens, ícones e documentos estáticos
├── styles/               # Estilos globais e componentes visuais
├── .env.example          # Modelo das variáveis de ambiente
├── package.json          # Dependências e scripts
└── tsconfig.json         # Configuração do TypeScript
```

## Currículo

Os documentos utilizados pelo visualizador ficam em `public/documentos/`:

```text
public/
└── documentos/
    ├── curriculo-ermeson-gomes.pdf
    └── curriculo-ermeson-gomes.docx
```

Mantenha esses nomes caso os caminhos utilizados pelo componente de currículo permaneçam os mesmos.

## Publicação

O projeto está preparado para publicação na **Vercel**. Para implantar:

1. Envie o repositório ao GitHub.
2. Importe o repositório na [Vercel](https://vercel.com/).
3. Confira se o projeto foi identificado como Next.js.
4. Cadastre na Vercel as mesmas variáveis configuradas em `.env.local`.
5. Execute o deploy e teste navegação, formulário, temas e arquivos do currículo.

## Contato

<div align="center">

  **Ermeson Correia Gomes**  
  Desenvolvedor Full Stack · UI/UX Designer  
  Várzea Alegre, Ceará · Brasil

  <a href="mailto:ermesoncgomes.dev@gmail.com">E-mail</a> ·
  <a href="https://github.com/ermesongomesdev">GitHub</a> ·
  <a href="https://www.linkedin.com/in/ermeson-gomes">LinkedIn</a>

</div>

---

<div align="center">
  <sub>Desenvolvido com propósito, código e atenção aos detalhes por <strong>Ermeson Dev</strong>.</sub>
</div>

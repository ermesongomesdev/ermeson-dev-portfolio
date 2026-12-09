import type { Metadata } from 'next';

import CookiePreferencesTrigger from '@/components/cookie-preferences-trigger';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Saiba como Ermeson Dev trata dados pessoais, utiliza cookies e protege as informações dos visitantes do portfólio.',
  robots: {
    index: true,
    follow: true,
  },
};

const policyDate = '6 de dezembro de 2026';

export default function PrivacyPolicyPage() {
  return (
    <main className='mx-auto w-full max-w-5xl px-5 py-14 text-light-gray-2 sm:px-8 sm:py-20'>
      <article className='space-y-10'>
        <header className='space-y-4'>
          <p className='text-sm font-medium opacity-70'>Ermeson Dev</p>
          <h1 className='text-3xl font-semibold tracking-tight sm:text-5xl'>
            Política de Privacidade
          </h1>
          <p className='max-w-3xl text-base leading-7 opacity-80'>
            Esta política explica quais informações podem ser tratadas quando você visita este
            portfólio, entra em contato, solicita um serviço ou agenda uma conversa.
          </p>
          <p className='text-sm opacity-70'>Última atualização: {policyDate}</p>
        </header>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>1. Quem é responsável pelos dados</h2>
          <p className='leading-7 opacity-90'>
            O responsável pelo tratamento das informações enviadas diretamente por meio deste
            portfólio é Ermeson Correia Gomes, que atua como Ermeson Dev.
          </p>
          <p className='leading-7 opacity-90'>
            Para dúvidas, solicitações ou exercício dos seus direitos relacionados à privacidade,
            entre em contato pelo e-mail{' '}
            <a
              className='underline underline-offset-4'
              href='mailto:ermesoncgomes.dev@gmail.com'
            >
              ermesoncgomes.dev@gmail.com
            </a>
            .
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>2. Quais informações podem ser tratadas</h2>
          <ul className='list-disc space-y-2 pl-6 leading-7 opacity-90'>
            <li>
              <strong>Contato e solicitações:</strong> nome, e-mail, telefone ou WhatsApp,
              serviço de interesse e conteúdo da mensagem, conforme os campos preenchidos.
            </li>
            <li>
              <strong>Agendamentos:</strong> nome, e-mail, horário escolhido e informações
              fornecidas durante o agendamento realizado por meio do Cal.com.
            </li>
            <li>
              <strong>Navegação e desempenho:</strong> informações técnicas e de utilização,
              como página acessada, tipo de dispositivo e navegador, horário da visita e
              indicadores de desempenho.
            </li>
            <li>
              <strong>Preferências:</strong> a escolha feita no aviso de cookies, armazenada
              localmente no navegador para que o site respeite sua decisão em visitas futuras.
            </li>
          </ul>
          <p className='leading-7 opacity-90'>
            Não envie pelo formulário dados pessoais sensíveis ou informações de terceiros que
            não sejam necessárias para o atendimento da sua solicitação.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>3. Para que usamos as informações</h2>
          <ul className='list-disc space-y-2 pl-6 leading-7 opacity-90'>
            <li>Responder mensagens, dúvidas e pedidos de orçamento.</li>
            <li>Entrar em contato sobre serviços solicitados e organizar reuniões.</li>
            <li>Manter a segurança, estabilidade e funcionamento do portfólio.</li>
            <li>Entender o desempenho e melhorar a experiência de navegação, quando aplicável.</li>
            <li>Cumprir obrigações legais e atender solicitações legítimas dos titulares.</li>
          </ul>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>4. Cookies, armazenamento local e Analytics</h2>
          <p className='leading-7 opacity-90'>
            O site utiliza armazenamento local do navegador para lembrar sua preferência de
            cookies e, quando aplicável, configurações de interface. Esse armazenamento permite
            que a escolha seja respeitada em visitas posteriores.
          </p>
          <p className='leading-7 opacity-90'>
            O Google Analytics 4 é utilizado para medir visitas e interações. A tag do Google
            Analytics deste portfólio só é carregada depois que você seleciona “Aceitar” ou
            habilita a opção correspondente em “Configurar”. Se você rejeitar ou deixar a opção
            desativada, a tag do Google Analytics não será carregada para essa medição.
          </p>
          <p className='leading-7 opacity-90'>
            O site também utiliza Vercel Analytics e Speed Insights para métricas agregadas e
            indicadores técnicos de desempenho. A Vercel informa que o Web Analytics é
            desenvolvido para fornecer métricas agregadas sem identificadores pessoais usados
            para rastrear pessoas entre diferentes sites. Consulte a documentação do provedor
            para detalhes sobre o tratamento.
          </p>
          <p className='leading-7 opacity-90'>
            Ao abrir recursos externos, como o agendamento do Cal.com, esses serviços podem
            utilizar tecnologias próprias de armazenamento e suas respectivas políticas de
            privacidade passam a ser aplicáveis à interação realizada diretamente na plataforma.
          </p>
          <p className='leading-7 opacity-90'>
            Você pode alterar sua escolha a qualquer momento pelo link “Preferências de cookies”
            disponível no rodapé.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>5. Serviços de terceiros</h2>
          <p className='leading-7 opacity-90'>
            Para operar recursos do portfólio, determinados dados podem ser tratados por
            prestadores de serviços, de acordo com a funcionalidade utilizada:
          </p>
          <ul className='list-disc space-y-2 pl-6 leading-7 opacity-90'>
            <li>
              <strong>EmailJS:</strong> transmissão das mensagens enviadas pelos formulários de
              contato.
            </li>
            <li>
              <strong>Cal.com:</strong> disponibilização do agendamento e processamento dos
              dados fornecidos durante a reserva.
            </li>
            <li>
              <strong>Netlify:</strong> hospedagem e disponibilização do site.
            </li>
            <li>
              <strong>Vercel:</strong> ferramentas de análise agregada e medição de desempenho
              utilizadas no projeto.
            </li>
            <li>
              <strong>Google:</strong> Google Analytics 4, quando a medição analítica tiver sido
              autorizada por você.
            </li>
          </ul>
          <p className='leading-7 opacity-90'>
            Esses provedores tratam informações conforme seus próprios termos, políticas e
            funções técnicas. Este portfólio não comercializa dados pessoais.
          </p>
          <ul className='list-disc space-y-2 pl-6 leading-7 opacity-90'>
            <li>
              <a className='underline underline-offset-4' href='https://www.emailjs.com/legal/privacy-policy/' target='_blank' rel='noreferrer'>
                Política de Privacidade do EmailJS
              </a>
            </li>
            <li>
              <a className='underline underline-offset-4' href='https://cal.com/privacy' target='_blank' rel='noreferrer'>
                Política de Privacidade do Cal.com
              </a>
            </li>
            <li>
              <a className='underline underline-offset-4' href='https://vercel.com/docs/analytics/privacy-policy' target='_blank' rel='noreferrer'>
                Privacidade do Vercel Analytics
              </a>
            </li>
            <li>
              <a className='underline underline-offset-4' href='https://policies.google.com/privacy' target='_blank' rel='noreferrer'>
                Política de Privacidade do Google
              </a>
            </li>
            <li>
              <a className='underline underline-offset-4' href='https://www.netlify.com/privacy/' target='_blank' rel='noreferrer'>
                Política de Privacidade da Netlify
              </a>
            </li>
          </ul>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>6. Compartilhamento e transferências</h2>
          <p className='leading-7 opacity-90'>
            As informações são compartilhadas apenas quando necessário para operar os recursos
            descritos nesta política, cumprir obrigações legais ou proteger direitos. Alguns
            fornecedores podem processar dados em infraestrutura localizada fora do Brasil.
            Nesses casos, o tratamento deve observar as garantias e exigências previstas na
            legislação aplicável.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>7. Retenção e segurança</h2>
          <p className='leading-7 opacity-90'>
            As informações são mantidas pelo período necessário para responder à solicitação,
            administrar o relacionamento, cumprir obrigações legais ou proteger o funcionamento
            do site. O prazo pode variar conforme a finalidade e os serviços envolvidos.
          </p>
          <p className='leading-7 opacity-90'>
            São adotadas medidas técnicas e administrativas razoáveis para proteger as
            informações. Nenhum sistema de transmissão ou armazenamento é completamente
            livre de riscos.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>8. Seus direitos</h2>
          <p className='leading-7 opacity-90'>
            Nos termos da legislação aplicável, especialmente da Lei Geral de Proteção de Dados
            Pessoais (LGPD), você pode solicitar confirmação do tratamento, acesso, correção,
            anonimização, bloqueio ou eliminação de dados, informações sobre compartilhamento e
            revogação do consentimento, quando essa for a base legal utilizada.
          </p>
          <p className='leading-7 opacity-90'>
            Para exercer seus direitos, escreva para{' '}
            <a
              className='underline underline-offset-4'
              href='mailto:ermesoncgomes.dev@gmail.com'
            >
              ermesoncgomes.dev@gmail.com
            </a>
            . Poderemos solicitar informações razoáveis para confirmar sua identidade e
            localizar os dados relacionados ao pedido.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>9. Alterações nesta política</h2>
          <p className='leading-7 opacity-90'>
            Esta política pode ser atualizada para refletir mudanças no site, nos serviços
            utilizados ou nas exigências legais. A versão atualizada será publicada nesta
            página, acompanhada da data da última revisão.
          </p>
        </section>

        <section id='preferencias-de-cookies' className='space-y-3 rounded-2xl border border-border-color p-5'>
          <h2 className='text-xl font-semibold'>Gerenciar preferências de cookies</h2>
          <p className='leading-7 opacity-90'>
            Você pode rever ou alterar sua escolha sobre a medição opcional do Google Analytics
            quando desejar.
          </p>
          <CookiePreferencesTrigger />
        </section>
      </article>
    </main>
  );
}

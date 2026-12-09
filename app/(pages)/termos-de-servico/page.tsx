import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Termos de Serviço',
  description:
    'Conheça as condições gerais de uso do portfólio Ermeson Dev e de contratação de serviços de desenvolvimento e soluções digitais.',
  robots: {
    index: true,
    follow: true,
  },
};

const lastUpdated = '9 de dezembro de 2026';

export default function TermsOfServicePage() {
  return (
    <main className='mx-auto w-full max-w-5xl px-5 py-14 text-light-gray-2 sm:px-8 sm:py-20'>
      <article className='space-y-10'>
        <header className='space-y-4'>
          <p className='text-sm font-medium opacity-70'>Ermeson Dev</p>
          <h1 className='text-3xl font-semibold tracking-tight sm:text-5xl'>
            Termos de Serviço
          </h1>
          <p className='max-w-3xl text-base leading-7 opacity-80'>
            Estes termos apresentam as condições gerais de navegação neste portfólio e de
            solicitação ou contratação dos serviços apresentados por Ermeson Dev.
          </p>
          <p className='text-sm opacity-70'>Última atualização: {lastUpdated}</p>
        </header>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>1. Identificação e contato</h2>
          <p className='leading-7 opacity-90'>
            O portfólio é mantido por Ermeson Dev. Para dúvidas sobre estes termos, solicitações
            ou assuntos relacionados a serviços, entre em contato pelo e-mail{' '}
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
          <h2 className='text-xl font-semibold'>2. Finalidade do portfólio</h2>
          <p className='leading-7 opacity-90'>
            Este site apresenta informações profissionais, projetos, tecnologias, formas de
            contato e serviços relacionados ao desenvolvimento de software e soluções digitais.
            A navegação no site não cria, por si só, uma relação contratual nem garante a
            disponibilidade imediata de agenda ou de execução de um serviço.
          </p>
          <p className='leading-7 opacity-90'>
            Informações publicadas que constituam oferta suficientemente precisa serão tratadas
            conforme a legislação aplicável. As condições específicas de cada projeto devem ser
            registradas em proposta ou instrumento contratual próprio.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>3. Solicitação e contratação de serviços</h2>
          <p className='leading-7 opacity-90'>
            O envio de formulário, e-mail ou pedido de agendamento representa uma solicitação de
            contato ou orçamento, e não significa aceitação automática de um projeto. Antes do
            início do trabalho, as partes deverão alinhar e registrar, por escrito, as condições
            específicas da contratação.
          </p>
          <p className='leading-7 opacity-90'>
            A proposta ou contrato de cada projeto deverá indicar, conforme aplicável, o escopo,
            entregáveis, etapas, prazos, valores, forma e calendário de pagamento, quantidade de
            revisões incluídas, responsabilidades de cada parte, suporte e manutenção, além de
            custos de serviços de terceiros.
          </p>
          <p className='leading-7 opacity-90'>
            O trabalho começa após a aceitação expressa da proposta e o cumprimento das condições
            iniciais nela previstas, como pagamento de entrada, envio de materiais ou concessão de
            acessos necessários.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>4. Responsabilidades do cliente</h2>
          <p className='leading-7 opacity-90'>
            Para a execução do projeto, o cliente deverá fornecer informações, textos, imagens,
            arquivos, aprovações e acessos necessários de forma correta e dentro dos prazos
            combinados. O cliente declara possuir autorização para utilizar e compartilhar os
            materiais que fornecer.
          </p>
          <p className='leading-7 opacity-90'>
            Atrasos na entrega de materiais, aprovações ou informações podem afetar o cronograma.
            Qualquer impacto relevante em prazo, escopo ou custo deverá ser comunicado e alinhado
            entre as partes.
          </p>
          <p className='leading-7 opacity-90'>
            Senhas e credenciais devem ser compartilhadas apenas quando indispensáveis, por meio
            seguro e com o nível de acesso mínimo necessário. Sempre que possível, devem ser
            utilizadas permissões individuais e temporárias.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>5. Escopo, alterações e aprovações</h2>
          <p className='leading-7 opacity-90'>
            Os serviços são executados conforme o escopo aprovado. Solicitações que alterem
            funcionalidades, conteúdo, integrações, plataformas ou entregáveis poderão exigir
            revisão de orçamento e prazo. Alterações relevantes serão iniciadas somente após
            alinhamento e aprovação por escrito.
          </p>
          <p className='leading-7 opacity-90'>
            As etapas de validação, critérios de aceite e revisões incluídas devem ser definidos
            na proposta do projeto. Itens não previstos no escopo inicial não são considerados
            incluídos automaticamente.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>6. Valores e pagamentos</h2>
          <p className='leading-7 opacity-90'>
            Valores, datas de vencimento, parcelamento, forma de pagamento, tributos aplicáveis e
            eventuais despesas adicionais serão informados na proposta ou contrato específico.
            Nenhum valor ou condição comercial será presumido apenas com base nesta página.
          </p>
          <p className='leading-7 opacity-90'>
            Custos de domínio, hospedagem, licenças, APIs, ferramentas, serviços de terceiros ou
            infraestrutura serão tratados na proposta, que deverá indicar se estão incluídos no
            preço ou se serão contratados e pagos separadamente pelo cliente.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>7. Entrega, suporte e manutenção</h2>
          <p className='leading-7 opacity-90'>
            Os prazos e formatos de entrega serão definidos para cada projeto. Suporte contínuo,
            manutenção, atualizações, monitoramento, hospedagem e novas funcionalidades não estão
            incluídos automaticamente após a entrega, salvo quando previstos na proposta ou em
            contrato separado.
          </p>
          <p className='leading-7 opacity-90'>
            Dependências de plataformas, provedores, bibliotecas, APIs e serviços externos podem
            afetar disponibilidade ou funcionamento. Quando houver dependência relevante, ela
            deverá ser identificada no alinhamento do projeto.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>8. Propriedade intelectual</h2>
          <p className='leading-7 opacity-90'>
            A proposta ou contrato deverá definir as condições de titularidade, cessão ou licença
            de uso dos entregáveis produzidos especificamente para o cliente e o momento em que
            esses direitos passam a valer.
          </p>
          <p className='leading-7 opacity-90'>
            Ferramentas, bibliotecas, componentes, métodos, conhecimentos técnicos e materiais
            preexistentes permanecem sujeitos aos direitos de seus respectivos titulares. Softwares
            e recursos de terceiros, inclusive componentes de código aberto, são utilizados de
            acordo com suas próprias licenças.
          </p>
          <p className='leading-7 opacity-90'>
            Marcas, imagens, textos e demais materiais fornecidos pelo cliente continuam sob
            responsabilidade de seus respectivos titulares. O cliente declara possuir os direitos
            ou autorizações necessários para seu uso no projeto.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>9. Cancelamento e direito de arrependimento</h2>
          <p className='leading-7 opacity-90'>
            Regras de cancelamento, encerramento antecipado, valores por etapas executadas e
            eventuais reembolsos deverão constar da proposta ou contrato, observados os direitos
            previstos na legislação aplicável.
          </p>
          <p className='leading-7 opacity-90'>
            Quando a relação for de consumo e a contratação ocorrer fora do estabelecimento
            comercial, inclusive por meios eletrônicos, será respeitado o direito de
            arrependimento previsto no artigo 49 do Código de Defesa do Consumidor, quando
            aplicável, com os efeitos legais correspondentes.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>10. Uso adequado do site</h2>
          <p className='leading-7 opacity-90'>
            O visitante compromete-se a não utilizar o site para atividades ilícitas, tentativas
            de acesso não autorizado, envio de conteúdo malicioso, interferência no funcionamento
            da plataforma ou violação de direitos de terceiros.
          </p>
          <p className='leading-7 opacity-90'>
            O conteúdo do portfólio, incluindo textos, identidade visual, fotografias, marcas e
            elementos gráficos, não pode ser reproduzido ou utilizado de forma que viole direitos
            de propriedade intelectual. Arquivos ou repositórios que possuam licença própria
            permanecem sujeitos aos termos dessa licença específica.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>11. Privacidade e dados pessoais</h2>
          <p className='leading-7 opacity-90'>
            O tratamento de dados pessoais relacionado à navegação, formulários, agendamentos e
            preferências de cookies é explicado na{' '}
            <Link
              href='/politica-de-privacidade'
              className='underline underline-offset-4 hover:opacity-80'
            >
              Política de Privacidade
            </Link>
            . Ao utilizar os formulários, o visitante deve evitar enviar dados sensíveis ou
            informações de terceiros que não sejam necessárias à solicitação.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>12. Disponibilidade e alterações</h2>
          <p className='leading-7 opacity-90'>
            São adotados esforços razoáveis para manter o site disponível e atualizado, mas não
            é possível garantir funcionamento ininterrupto ou ausência de falhas. O site poderá
            passar por manutenção, atualizações ou ajustes técnicos.
          </p>
          <p className='leading-7 opacity-90'>
            Estes termos podem ser atualizados para refletir mudanças nos serviços, no site ou
            na legislação. A versão vigente será publicada nesta página com a respectiva data
            de atualização.
          </p>
        </section>

        <section className='space-y-3'>
          <h2 className='text-xl font-semibold'>13. Legislação aplicável e contato</h2>
          <p className='leading-7 opacity-90'>
            Estes termos devem ser interpretados conforme as leis brasileiras aplicáveis,
            incluindo a legislação de proteção ao consumidor e de proteção de dados pessoais,
            quando incidentes sobre a relação.
          </p>
          <p className='leading-7 opacity-90'>
            Para dúvidas sobre estes termos ou sobre uma proposta de serviço, entre em contato
            pelo e-mail{' '}
            <a
              className='underline underline-offset-4'
              href='mailto:ermesoncgomes.dev@gmail.com'
            >
              ermesoncgomes.dev@gmail.com
            </a>
            .
          </p>
        </section>

        <footer className='border-t border-border-color pt-6 text-sm leading-6 opacity-70'>
          <p>
            Estes termos apresentam condições gerais. As condições particulares de cada
            contratação devem ser registradas em proposta ou contrato específico. Nada nesta
            página limita direitos que não possam ser afastados por acordo.
          </p>
          <p className='mt-3'>
            Referências legais: Código de Defesa do Consumidor (Lei nº 8.078/1990), especialmente
            arts. 30, 31, 46 e 49; Decreto nº 7.962/2013; e Lei Geral de Proteção de Dados
            Pessoais (Lei nº 13.709/2018).
          </p>
        </footer>
      </article>
    </main>
  );
}

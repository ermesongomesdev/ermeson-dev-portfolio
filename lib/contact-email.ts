const DEFAULT_CONTACT_EMAIL = 'ermesoncgomes.dev@gmail.com';

/**
 * Destinatário dos botões "Enviar e-mail" do portfólio.
 * Pode ser personalizado pelo NEXT_PUBLIC_TO_EMAIL no .env.local.
 */
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_TO_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL;

export function getContactMailtoUrl() {
  const subject = 'Contato pelo portfólio Ermeson Dev';
  const body = [
    'Olá, Ermeson!',
    '',
    'Gostaria de conversar sobre um projeto.',
    '',
    'Nome:',
    'Assunto:',
    'Mensagem:',
  ].join('\n');

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

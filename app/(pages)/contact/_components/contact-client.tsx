'use client';

import { Calendar1, Mail } from 'lucide-react';
import { getCalApi } from '@calcom/embed-react';
import { motion } from 'motion/react';
import Link from 'next/link';

import SectionHeading from '@/components/section-heading';
import { ICONS } from '@/components/icons';
import ContactForm from './contact-form';
import Button from '@/components/ui/button';
import { SITE_CONFIG } from '@/config/site-config';

const openGmailCompose = () => {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: 'ermesoncgomes.dev@gmail.com',
    su: 'Contato pelo portfólio Ermeson Dev',
    body: 'Olá, Ermeson! Gostaria de entrar em contato pelo seu portfólio.',
  });

  window.open(
    `https://mail.google.com/mail/?${params.toString()}`,
    '_blank',
    'noopener,noreferrer'
  );
};

// Abre o calendário do Cal.com dentro do próprio portfólio.
const openCalBooking = async () => {
  const { calUsername, namespace, defaultLayout } = SITE_CONFIG.booking;

  try {
    const cal = await getCalApi({ namespace });

    cal('ui', {
      hideEventTypeDetails: false,
      layout: defaultLayout,
    });

    cal('modal', {
      calLink: `${calUsername}/${namespace}`,
      config: {
        layout: defaultLayout,
      },
    });
  } catch (error) {
    console.error('Erro ao abrir o calendário:', error);
  }
};

const contactButtonClass =
  'contact-reflect-button group !relative !isolate !overflow-hidden w-full min-[420px]:w-max !whitespace-nowrap [&_p]:!whitespace-nowrap !rounded-xl !border !border-white/15 !bg-[#171719] !text-white !shadow-[0_5px_18px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.10)] transition-all duration-300 ease-out hover:!bg-[#29292c] hover:!border-white/30 hover:!shadow-[0_12px_28px_rgba(0,0,0,0.35)] active:!scale-[0.98] [&_p]:!text-white [&_p]:!opacity-100 [&_svg]:!text-white [&_svg]:!opacity-100 [&_div]:!opacity-100';

export default function ContactSection() {
  return (
    <div className='space-y-10'>
      <SectionHeading
        title='Vamos conversar?'
        description='Entre em contato. Vamos criar algo incrível juntos!'
        icon={
          <ICONS.email
            width={30}
            height={30}
          />
        }
      >
        <div className='relative flex h-min w-full flex-none flex-wrap items-start justify-start gap-3 p-0 sm:gap-4'>
          {/* BOTÃO ENVIAR E-MAIL */}
          <motion.div
            className='w-full min-[420px]:w-auto'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{
              duration: 0.3,
              delay: 0.2,
              stiffness: 200,
              type: 'spring',
            }}
          >
            <Button
              position='left'
              className={contactButtonClass}
              icon={
                <Mail
                  size={18}
                  className='text-white'
                />
              }
              title='Enviar e-mail'
              onClick={openGmailCompose}
            />
          </motion.div>

          {/* BOTÃO AGENDAR CONVERSA */}
          <motion.div
            className='w-full min-[420px]:w-auto'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{
              duration: 0.3,
              delay: 0.3,
              stiffness: 200,
              type: 'spring',
            }}
          >
            <Button
              position='left'
              className={contactButtonClass}
              icon={
                <Calendar1
                  size={18}
                  className='text-white'
                />
              }
              title='Agendar conversa'
              onClick={openCalBooking}
            />
          </motion.div>
        </div>
      </SectionHeading>

      <ContactForm />

      <p className='mx-auto -mt-6 max-w-2xl text-center text-sm leading-6 text-light-gray-2 opacity-80'>
        As informações enviadas neste formulário serão utilizadas para responder à sua mensagem
        e tratar da sua solicitação. Para saber mais sobre o uso e a proteção dos seus dados,
        consulte nossa{' '}
        <Link
          href='/politica-de-privacidade'
          className='underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
        >
          Política de Privacidade
        </Link>
        .
      </p>
    </div>
  );
}

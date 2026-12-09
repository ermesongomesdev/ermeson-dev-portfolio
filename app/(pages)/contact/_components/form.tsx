/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { AnimatePresence, motion } from 'motion/react';
import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Sparkles } from 'lucide-react';

import { SERVICES } from '@/config/site-config';
import { formVariants } from '@/lib/animations/varients';
import Loader from './loader';
import SuccessForm from './success-form';

type ContactData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  customService: string;
  message: string;
};

const trackSuccessfulLead = () => {
  try {
    const consent = window.localStorage.getItem('ermeson-cookie-consent-v1');
    const analyticsWindow = window as Window & {
      gtag?: (...args: unknown[]) => void;
    };

    // Só registra o evento quando o visitante autorizou o Google Analytics.
    if (consent !== 'accepted' || typeof analyticsWindow.gtag !== 'function') {
      return;
    }

    // Não envia nome, e-mail, telefone ou mensagem ao Analytics.
    analyticsWindow.gtag('event', 'generate_lead', {
      method: 'contact_form',
    });
  } catch {
    // Falhas de medição não devem impedir o envio do formulário.
  }
};

const INITIAL_DATA: ContactData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  customService: '',
  message: '',
};

const SERVICE_OPTIONS = [...SERVICES.map((service) => service.title), 'Personalizado'];

function formatBrazilianPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function Form() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loader, setLoader] = useState(false);
  const [errorOnSubmit, setErrorOnSubmit] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [serviceError, setServiceError] = useState(false);
  const serviceSelectRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<ContactData>(INITIAL_DATA);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!serviceSelectRef.current?.contains(event.target as Node)) {
        setIsServiceOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsServiceOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const finishStatus = () => {
    window.setTimeout(() => setIsSubmitting(false), 6500);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!data.service || (data.service === 'Personalizado' && !data.customService.trim())) {
      setServiceError(true);
      setIsServiceOpen(true);
      return;
    }

    setIsSubmitting(true);
    setLoader(true);
    setErrorOnSubmit(false);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS: confira as variáveis NEXT_PUBLIC_EMAILJS_* no .env.local.');
      setLoader(false);
      setErrorOnSubmit(true);
      finishStatus();
      return;
    }

    const selectedService =
      data.service === 'Personalizado'
        ? `Personalizado: ${data.customService.trim()}`
        : data.service;

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: data.name.trim(),
            reply_to: data.email.trim(),
            phone: data.phone.trim(),
            service: selectedService,
            message: data.message.trim(),
          },
        }),
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(details || `EmailJS respondeu com status ${response.status}.`);
      }

      trackSuccessfulLead();
      setData(INITIAL_DATA);
      setLoader(false);
      setErrorOnSubmit(false);
      finishStatus();
    } catch (error) {
      console.error('Falha ao enviar formulário pelo EmailJS:', error);
      setLoader(false);
      setErrorOnSubmit(true);
      finishStatus();
    }
  };

  const updateField = <K extends keyof ContactData>(field: K, value: ContactData[K]) => {
    setData((current) => ({ ...current, [field]: value }));
  };

  return (
    <motion.div
      initial='hidden'
      animate='visible'
      variants={formVariants as any}
      viewport={{ once: true }}
      className='flex w-full flex-col gap-0'
    >
      {isSubmitting ? (
        <div className='relative flex min-h-87.5 h-full w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-[#171719] select-none'>
          {loader ? <Loader /> : <SuccessForm action={errorOnSubmit ? 'error' : 'success'} />}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className='grid gap-4'>
          {/* Nome + telefone */}
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <input
              className='input-box !border-white/10 !bg-[#171719] !text-white placeholder:!text-white/50 caret-white focus:!border-white/30'
              name='name'
              placeholder='Nome completo'
              type='text'
              aria-label='Nome completo'
              autoComplete='name'
              value={data.name}
              onChange={(event) => updateField('name', event.target.value)}
              required
              minLength={3}
            />

            <input
              className='input-box !border-white/10 !bg-[#171719] !text-white placeholder:!text-white/50 caret-white focus:!border-white/30'
              name='phone'
              placeholder='WhatsApp / Telefone'
              type='tel'
              inputMode='tel'
              aria-label='WhatsApp ou telefone com DDD'
              autoComplete='tel-national'
              value={data.phone}
              onChange={(event) => updateField('phone', formatBrazilianPhone(event.target.value))}
              required
              minLength={14}
            />
          </div>

          {/* E-mail + seletor de serviço */}
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <input
              className='input-box !border-white/10 !bg-[#171719] !text-white placeholder:!text-white/50 caret-white focus:!border-white/30'
              name='email'
              placeholder='E-mail'
              type='email'
              aria-label='Endereço de e-mail'
              autoComplete='email'
              value={data.email}
              onChange={(event) => updateField('email', event.target.value)}
              required
            />

            <div ref={serviceSelectRef} className='relative min-w-0'>
              <button
                type='button'
                aria-haspopup='listbox'
                aria-expanded={isServiceOpen}
                aria-label='Escolher serviço desejado'
                onClick={() => setIsServiceOpen((open) => !open)}
                aria-describedby={serviceError ? 'service-select-error' : undefined}
                className={`input-box flex min-h-[58px] items-center justify-between gap-3 !bg-[#171719] !text-left !text-white focus:!border-white/30 ${serviceError ? '!border-rose-400/70' : '!border-white/10'}`}
              >
                <span className={data.service ? 'truncate text-white' : 'truncate text-white/50'}>
                  {data.service || 'Serviço desejado'}
                </span>
                <motion.span
                  animate={{ rotate: isServiceOpen ? 180 : 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className='shrink-0 text-white/65'
                >
                  <ChevronDown size={19} />
                </motion.span>
              </button>

              <AnimatePresence>
                {isServiceOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.985 }}
                    animate={{ opacity: 1, y: 7, scale: 1 }}
                    exit={{ opacity: 0, y: -5, scale: 0.985 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    role='listbox'
                    aria-label='Serviços disponíveis'
                    className='absolute left-0 right-0 top-full z-30 max-h-64 overflow-y-auto rounded-xl border border-white/10 bg-[#19191c] p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.5)]'
                  >
                    {SERVICE_OPTIONS.map((service, index) => {
                      const selected = data.service === service;
                      const isCustom = service === 'Personalizado';
                      return (
                        <motion.button
                          key={service}
                          type='button'
                          role='option'
                          aria-selected={selected}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.025 }}
                          onClick={() => {
                            updateField('service', service);
                            setServiceError(false);
                            if (service !== 'Personalizado') updateField('customService', '');
                            setIsServiceOpen(false);
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors ${selected ? 'bg-white/10 text-white' : 'text-white/75 hover:bg-white/[0.07] hover:text-white'} ${isCustom ? 'mt-1 border-t border-white/10 pt-4 text-violet-200' : ''}`}
                        >
                          <span className='flex min-w-0 items-center gap-2'>
                            {isCustom && <Sparkles size={15} className='shrink-0' />}
                            <span>{service}</span>
                          </span>
                          {selected && <Check size={16} className='shrink-0 text-violet-300' />}
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
              {serviceError && (
                <p id='service-select-error' className='mt-1.5 text-xs text-rose-300'>Selecione um serviço para continuar.</p>
              )}
            </div>
          </div>

          {/* Serviço personalizado */}
          <AnimatePresence initial={false}>
            {data.service === 'Personalizado' && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.24, ease: 'easeInOut' }}
                className='overflow-hidden'
              >
                <input
                  className='input-box !border-white/10 !bg-[#171719] !text-white placeholder:!text-white/50 caret-white focus:!border-white/30'
                  name='customService'
                  placeholder='Conte qual serviço você precisa'
                  aria-label='Descreva o serviço personalizado'
                  value={data.customService}
                  onChange={(event) => {
                    updateField('customService', event.target.value);
                    if (event.target.value.trim()) setServiceError(false);
                  }}
                  required
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mensagem */}
          <textarea
            className='input-box max-h-96 min-h-56 resize-y !border-white/10 !bg-[#171719] !text-white placeholder:!text-white/50 caret-white focus:!border-white/30'
            name='message'
            placeholder='Conte um pouco sobre seu projeto ou necessidade...'
            rows={8}
            aria-label='Mensagem'
            value={data.message}
            onChange={(event) => updateField('message', event.target.value)}
            required
          />

          <motion.button
            type='submit'
            disabled={loader}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ y: -1, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 520, damping: 24, mass: 0.45 }}
            className='contact-reflect-button contact-form-submit relative isolate w-full overflow-hidden rounded-xl border border-white/15 bg-[#171719] p-4 font-semibold text-white shadow-[0_5px_18px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.10)] transition-all duration-200 hover:border-white/30 hover:bg-[#252528] hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 disabled:cursor-not-allowed disabled:opacity-60'
          >
            <span className='relative z-[1]'>Enviar mensagem</span>
          </motion.button>
        </form>
      )}
    </motion.div>
  );
}

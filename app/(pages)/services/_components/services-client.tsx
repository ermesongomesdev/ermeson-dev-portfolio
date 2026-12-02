
'use client';

import { motion } from 'motion/react';
import { Mail } from 'lucide-react';

import { SERVICES_PLANS } from '@/config/site-config';
import { ADDITIONAL_SERVICE_PLANS } from '@/config/services-additions';
import SectionHeading from '@/components/section-heading';
import { ICONS } from '@/components/icons';
import InfoRow from '../info-row';

const ALL_SERVICE_PLANS = [...SERVICES_PLANS, ...ADDITIONAL_SERVICE_PLANS];

function createServiceEmailUrl(service: string, price: string) {
  const subject = `Solicitação de serviço | ${service}`;

  const body = [
    'Olá, Ermeson!',
    '',
    `Tenho interesse em contratar o serviço de ${service}.`,
    `Valor apresentado no portfólio: ${price}${price !== 'Sob consulta' ? ' por hora' : ''}.`,
    '',
    'Gostaria de conversar sobre o projeto e agendar uma conversa.',
    '',
    'Meu nome:',
    'Meu telefone/WhatsApp:',
    'Meu e-mail:',
    'Melhor dia e horário para contato:',
    '',
    'Detalhes do projeto:',
  ].join('\n');

  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: 'ermesoncgomes.dev@gmail.com',
    su: subject,
    body,
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function ServicesSection() {
  return (
    <div className='space-y-11 sm:space-y-10'>
      <SectionHeading
        title='Meus serviços'
        description='Soluções digitais planejadas para atender às necessidades do seu projeto.'
        icon={
          <ICONS.zap
            width={30}
            height={30}
          />
        }
      />

      <div className='relative grid h-min w-full auto-rows-min grid-cols-1 items-stretch justify-center gap-3 overflow-visible p-0 lg:auto-rows-fr lg:grid-cols-2'>
        {ALL_SERVICE_PLANS.map((plan, index) => {
          const Icon = plan.icon;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: 'easeOut',
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              className='relative h-full w-full'
            >
              <div className='service-plan-card bg-very-dark-gray border-dark-gray-3 relative flex h-full w-full flex-col items-stretch justify-between gap-5 overflow-hidden rounded-2xl border p-4 sm:p-6'>
                <div className='relative flex h-min w-full flex-col gap-4 p-0'>
                  <div className='flex h-min w-full flex-wrap items-center justify-between gap-3'>
                    <div className='flex min-w-0 flex-1 items-center gap-2'>
                      <div className='service-plan-icon bg-dark-gray-3 border-border-color flex w-auto shrink-0 items-center justify-center rounded-lg border p-2'>
                        <div className='aspect-square h-6 w-6 overflow-hidden'>
                          <Icon
                            width={24}
                            height={24}
                            className='h-full w-full object-cover object-center'
                          />
                        </div>
                      </div>

                      <div className='flex min-w-0 flex-1 flex-col justify-start'>
                        <p className='break-words text-lg font-bold text-very-light-gray sm:text-[20px]'>
                          {plan.service}
                        </p>
                      </div>
                    </div>

                    <div className='flex shrink-0 items-center gap-0'>
                      {plan.price === 'Sob consulta' ? (
                        <p className='whitespace-nowrap rounded-full border border-dark-gray-3 px-3 py-1 text-[13px] font-semibold text-light-gray-3 sm:text-[14px]'>
                          {plan.price}
                        </p>
                      ) : (
                        <>
                          <p className='text-light-gray-3 text-[18px] font-semibold'>
                            {plan.price}/
                          </p>
                          <p className='text-light-gray-2 text-[14px] font-medium'>
                            hora
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className='flex h-auto w-full flex-col whitespace-pre-wrap'>
                    <p className='text-light-gray-2 text-[15px] font-semibold leading-relaxed'>
                      {plan.description}
                    </p>
                  </div>
                </div>

                {'infoRows' in plan ? (
                  <div className='border-dark-gray-3 flex h-auto w-full flex-col gap-2 rounded-xl border py-2'>
                    {plan.infoRows.map((row) => (
                      <InfoRow
                        key={row.label}
                        label={row.label}
                        value={row.value}
                      />
                    ))}
                  </div>
                ) : (
                  <div className='border-dark-gray-3 flex h-auto w-full flex-col gap-2 rounded-xl border py-2'>
                    <InfoRow
                      label='Trabalhos concluídos'
                      value={plan.completedWorks}
                    />
                    <InfoRow
                      label='Experiência'
                      value={plan.experience}
                    />
                    <InfoRow
                      label='Total de horas trabalhadas'
                      value={plan.totalHoursWorked}
                    />
                  </div>
                )}

                {/* SOLICITAR SERVIÇO POR E-MAIL */}
                <div className='service-plan-schedule h-auto w-full'>
                 
<a
  href={createServiceEmailUrl(plan.service, plan.price)}
  target='_blank'
  rel='noopener noreferrer'
  aria-label={`Solicitar o serviço ${plan.service} por e-mail`}
  className='service-plan-email-link group relative flex h-min w-full cursor-pointer flex-nowrap items-center justify-center gap-2 overflow-hidden rounded-[10px] p-[14px_18px] text-center transition-transform duration-300'
>
  <Mail
    size={18}
    className='relative z-10 shrink-0 transition-transform duration-300 group-hover:scale-110'
  />

  <span className='relative z-10 font-IBM_Plex_Mono text-[14px] font-semibold uppercase sm:text-[15px]'>
    Solicitar serviço
  </span>
</a>

                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

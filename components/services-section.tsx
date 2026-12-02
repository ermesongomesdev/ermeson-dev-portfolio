import { ICONS } from './icons';
import SectionHeading from './section-heading';
import ServiceItemLists from './service-item-lists';

export default function ServicesSection() {
  return (
    <section
      id='servicos'
      aria-labelledby='my-services'
      className='relative flex h-min w-full scroll-mt-28 flex-none flex-col flex-nowrap items-start justify-start gap-7.5 overflow-visible'
    >
      <div className='relative h-auto w-full flex-none'>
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
      </div>
      <ServiceItemLists />
    </section>
  );
}

import { ICONS } from './icons';
import SectionHeading from './section-heading';
import StackLists from './stack-lists';

export default function StackSection() {
  return (
    <section
      id='tecnologias'
      className='relative flex h-min w-full scroll-mt-28 flex-none flex-col flex-nowrap items-start justify-start gap-7.5 overflow-visible'
      aria-labelledby='my-stacks'
    >
      <div className='relative h-auto w-full flex-none'>
        <SectionHeading
          title='Tecnologias que utilizo'
          description='Ferramentas e tecnologias que fazem parte do meu processo de desenvolvimento.'
          icon={
            <ICONS.stack
              width={30}
              height={30}
            />
          }
        />
      </div>

      <StackLists />
    </section>
  );
}

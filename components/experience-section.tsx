import ExperienceItem from './experience-item';
import { ICONS } from './icons';
import SectionHeading from './section-heading';

export default function ExperienceSection() {
  return (
    <div
      id='experiencia'
      className='relative flex h-min w-full scroll-mt-28 flex-none flex-col flex-nowrap items-start justify-start gap-7.5 overflow-visible'
      aria-label='Minha experiência'
    >
      <div className='relative h-auto w-full flex-none'>
        <SectionHeading
          title='Minha experiência'
          description='Experiências e aprendizados que contribuíram para minha evolução profissional.'
          icon={
            <ICONS.briefcase
              width={30}
              height={30}
            />
          }
        />
      </div>
      <ExperienceItem />
    </div>
  );
}

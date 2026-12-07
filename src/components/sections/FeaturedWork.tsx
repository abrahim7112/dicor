import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { projects } from '@/data/projects';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ProjectCard } from '@/components/shared/ProjectCard';
import { Reveal } from '@/components/shared/Reveal';

export function FeaturedWork() {
  const featured = [
    projects.find((project) => project.slug === 'family-majlis')!,
    projects.find((project) => project.slug === 'classic-hall')!,
    projects.find((project) => project.slug === 'marble-kitchen')!,
  ];

  return (
    <section className="bg-ivory py-20 sm:py-24 lg:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="أعمال مختارة"
          title="مساحات تُروى بالتفاصيل."
          description="مجموعة من النماذج التي توضح أسلوبنا في المواد والإضاءة والتوزيع. يمكن استبدالها بصور مشاريعك الفعلية بسهولة."
          action={
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 border-b border-charcoal/25 pb-2 text-[12px] tracking-[0.14em] text-charcoal transition-colors hover:border-charcoal"
            >
              استعرض المعرض
              <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-4 sm:gap-5 lg:mt-16 lg:h-[720px] lg:grid-cols-12 lg:grid-rows-2">
          <Reveal className="h-[360px] sm:h-[440px] lg:col-span-7 lg:row-span-2 lg:h-full" y={30}>
            <ProjectCard project={featured[0]} className="h-full" />
          </Reveal>
          <Reveal delay={0.1} className="h-[280px] sm:h-[340px] lg:col-span-5 lg:h-full" y={30}>
            <ProjectCard project={featured[1]} className="h-full" />
          </Reveal>
          <Reveal delay={0.18} className="h-[280px] sm:h-[340px] lg:col-span-5 lg:h-full" y={30}>
            <ProjectCard project={featured[2]} className="h-full" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

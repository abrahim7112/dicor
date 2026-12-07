import { Link } from 'react-router-dom';
import { ArrowUpLeft } from 'lucide-react';
import type { Project } from '@/data/projects';
import { SmartImage } from './SmartImage';
import { cn } from '@/lib/utils';

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <Link to={`/projects/${project.slug}`} className={cn('group relative block overflow-hidden bg-sand', className)}>
      <SmartImage
        name={project.image}
        alt={project.imageAlt}
        className="h-full w-full"
        imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <span className="text-[10px] tracking-[0.18em] text-ivory/60">{project.categoryLabel}</span>
          <h3 className="mt-2 font-display text-lg font-normal text-ivory sm:text-xl">{project.title}</h3>
          <p className="mt-1 text-[11px] tracking-wide text-ivory/55">
            {project.space} · {project.style}
          </p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ivory/35 text-ivory transition-all duration-500 group-hover:bg-ivory group-hover:text-charcoal">
          <ArrowUpLeft className="size-4" />
        </span>
      </div>
    </Link>
  );
}

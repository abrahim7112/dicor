import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { Reveal } from './Reveal';
import { cn } from '@/lib/utils';

type Crumb = { label: string; to?: string };

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
};

export function PageHeader({ eyebrow, title, description, crumbs, children, className }: PageHeaderProps) {
  return (
    <header className={cn('relative overflow-hidden bg-ivory pt-32 pb-14 sm:pt-36 lg:pt-44 lg:pb-20', className)}>
      <div className="pointer-events-none absolute -top-24 start-[-8rem] size-[26rem] rounded-full border border-line/60" />
      <div className="pointer-events-none absolute -top-10 start-[-2rem] size-[18rem] rounded-full border border-line/40" />
      <div className="container-luxe relative">
        {crumbs && (
          <nav aria-label="مسار التنقل" className="mb-10 flex flex-wrap items-center gap-2 text-[11px] text-smoke">
            <Link to="/" className="transition-colors hover:text-charcoal">
              الرئيسية
            </Link>
            {crumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-2">
                <ChevronLeft className="size-3 text-line" />
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors hover:text-charcoal">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-charcoal">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <Reveal y={12}>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
        )}
        <Reveal delay={0.05}>
          <h1 className="display-xl mt-5 max-w-5xl text-charcoal">{title}</h1>
        </Reveal>
        {description && (
          <Reveal delay={0.12}>
            <p className="body-lg mt-7 max-w-2xl">{description}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.18}>{children}</Reveal>}
      </div>
    </header>
  );
}

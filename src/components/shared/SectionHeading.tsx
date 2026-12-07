import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: 'start' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  tone = 'dark',
  className,
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between',
        align === 'center' && 'items-center text-center lg:flex-col lg:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <Reveal y={14}>
            <span className={cn('eyebrow', tone === 'light' && 'text-clay')}>{eyebrow}</span>
          </Reveal>
        )}
        <Reveal delay={0.06}>
          <h2
            className={cn(
              'display-lg mt-5',
              tone === 'light' ? 'text-ivory' : 'text-charcoal',
            )}
          >
            {title}
          </h2>
        </Reveal>
        {description && (
          <Reveal delay={0.12}>
            <p className={cn('body-lg mt-6 max-w-xl', align === 'center' && 'mx-auto', tone === 'light' && 'text-ivory/65')}>
              {description}
            </p>
          </Reveal>
        )}
      </div>
      {action && <Reveal delay={0.16}>{action}</Reveal>}
    </div>
  );
}

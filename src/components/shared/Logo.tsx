import { Link } from 'react-router-dom';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <path d="M7 38V19.5C7 11.5 13.5 5 22 5s15 6.5 15 14.5V38" stroke="currentColor" strokeWidth="1.4" />
      <path d="M15.5 38V21a6.5 6.5 0 0 1 13 0v17" stroke="currentColor" strokeWidth="1.4" />
      <path d="M22 38v-9.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="22" cy="25" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Link
      to="/"
      aria-label={`${site.name} — الصفحة الرئيسية`}
      className={cn('group flex items-center gap-3', className)}
    >
      <LogoMark
        className={cn(
          'size-9 shrink-0 transition-transform duration-700 group-hover:-translate-y-0.5',
          tone === 'light' ? 'text-ivory' : 'text-charcoal',
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[21px] font-medium tracking-[-0.02em]',
            tone === 'light' ? 'text-ivory' : 'text-charcoal',
          )}
        >
          {site.name}
        </span>
        <span
          className={cn(
            'mt-1 text-[8.5px] tracking-[0.3em]',
            tone === 'light' ? 'text-ivory/55' : 'text-smoke',
          )}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}

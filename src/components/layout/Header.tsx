import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { Magnetic } from '@/components/shared/Magnetic';
import { navLinks, site, telLink } from '@/data/site';
import { services } from '@/data/services';
import { cn } from '@/lib/utils';
import { MobileNav } from './MobileNav';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const transparent = isHome && !scrolled;
  const lightText = transparent;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        transparent ? 'bg-transparent' : 'glass border-b border-line/70',
      )}
    >
      <div className="container-luxe flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        <Logo tone={lightText ? 'light' : 'dark'} />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="التنقل الرئيسي">
          {navLinks.map((link) => {
            const active = isActive(link.to);
            const isServices = link.to === '/services';
            return (
              <div key={link.to} className={cn('relative', isServices && 'group')}>
                <Link
                  to={link.to}
                  className={cn(
                    'relative inline-flex items-center gap-1.5 py-2 text-[12.5px] tracking-wide transition-colors',
                    lightText ? 'text-ivory/80 hover:text-ivory' : 'text-charcoal/70 hover:text-charcoal',
                    active && (lightText ? 'text-ivory' : 'text-charcoal'),
                  )}
                >
                  {link.label}
                  {isServices && <ChevronDown className="size-3 transition-transform duration-300 group-hover:rotate-180" />}
                  <span
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-bronze transition-transform duration-500',
                      active && 'scale-x-100',
                    )}
                  />
                </Link>

                {isServices && (
                  <div className="invisible absolute start-0 top-full w-[300px] translate-y-2 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="border border-line bg-cream p-2 shadow-[0_30px_70px_-30px_rgba(18,17,16,0.35)]">
                      {services.map((service, index) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className="flex items-center justify-between gap-3 px-3 py-2.5 text-[12.5px] text-charcoal/75 transition-colors hover:bg-sand hover:text-charcoal"
                        >
                          <span>{service.title}</span>
                          <span className="text-[9px] tracking-[0.18em] text-smoke/50">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={telLink}
            className={cn(
              'hidden items-center gap-2 text-[12px] tracking-wide transition-colors xl:flex',
              lightText ? 'text-ivory/75 hover:text-ivory' : 'text-charcoal/65 hover:text-charcoal',
            )}
            dir="ltr"
          >
            <Phone className="size-3.5" />
            {site.phoneDisplay}
          </a>
          <Magnetic className="hidden sm:inline-flex">
            <Button asChild variant={lightText ? 'light' : 'default'} size="sm" className="px-5">
              <Link to="/quote">
                اطلب عرض سعر
                <ArrowLeft className="transition-transform duration-500 group-hover/btn:-translate-x-0.5" />
              </Link>
            </Button>
          </Magnetic>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

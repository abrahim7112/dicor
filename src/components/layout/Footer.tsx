import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { navLinks, site, telLink, whatsappLink } from '@/data/site';
import { services } from '@/data/services';
import { scrollToTop } from '@/hooks/useLenis';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="border-b border-ivory/10">
        <div className="container-luxe flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-light text-ivory sm:text-2xl">
            هل لديك مساحة تريد منحها حياة جديدة؟
          </p>
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-3 text-[12px] tracking-[0.16em] text-clay transition-colors hover:text-ivory"
          >
            {site.email}
            <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
          </a>
        </div>
      </div>

      <div className="container-luxe grid gap-12 py-14 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1fr] lg:gap-10 lg:py-20">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-xs text-[13px] leading-7 text-ivory/50">
            دهانات، ديكورات، باركيه، ترميم وتشطيبات في الرياض. نعمل بعناية حرفية وإشراف مباشر، من المعاينة حتى التسليم.
          </p>
          <div className="mt-7 flex items-center gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تواصل عبر واتساب"
              className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
            >
              <WhatsAppIcon className="size-4" />
            </a>
            <a
              href={telLink}
              aria-label="اتصل بنا"
              className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
            >
              <Phone className="size-4" />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="راسلنا"
              className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] tracking-[0.24em] text-ivory/35">الخدمات</h3>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="text-[12.5px] text-ivory/60 transition-colors hover:text-ivory"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] tracking-[0.24em] text-ivory/35">الموقع</h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-[12.5px] text-ivory/60 transition-colors hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/quote" className="text-[12.5px] text-clay transition-colors hover:text-ivory">
                طلب عرض سعر
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] tracking-[0.24em] text-ivory/35">تواصل</h3>
          <ul className="mt-5 space-y-4 text-[12.5px] text-ivory/60">
            <li>
              <a href={telLink} className="flex items-start gap-3 transition-colors hover:text-ivory" dir="ltr">
                <Phone className="mt-0.5 size-3.5 shrink-0 text-bronze" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-start gap-3 transition-colors hover:text-ivory">
                <Mail className="mt-0.5 size-3.5 shrink-0 text-bronze" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-ivory"
              >
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-bronze" />
                {site.address.display}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-3.5 shrink-0 text-bronze" />
              <span>
                {site.hours.map((item) => (
                  <span key={item.day} className="block">
                    {item.day}: {item.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col gap-4 py-6 text-[10.5px] text-ivory/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. جميع الحقوق محفوظة.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {site.showDemoNotice && <span>{site.demoNotice}</span>}
            <button
              type="button"
              onClick={() => scrollToTop(false)}
              className="inline-flex items-center gap-2 transition-colors hover:text-ivory"
            >
              إلى الأعلى
              <ArrowUp className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="-mb-[0.18em] text-center font-display text-[22vw] leading-none font-semibold tracking-[-0.04em] text-ivory/[0.035]">
          {site.name}
        </p>
      </div>
    </footer>
  );
}

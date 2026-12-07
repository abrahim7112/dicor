import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { navLinks, site, telLink, whatsappLink } from '@/data/site';
import { services } from '@/data/services';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="فتح القائمة"
        className="grid size-11 place-items-center rounded-full border border-current/20 text-current lg:hidden"
      >
        <span className="flex w-5 flex-col gap-[5px]">
          <span className="h-px w-full bg-current" />
          <span className="h-px w-full bg-current" />
          <span className="h-px w-3.5 bg-current" />
        </span>
      </button>
      <DialogContent
        className="max-w-md border-none bg-charcoal text-ivory [&>button]:border-ivory/20 [&>button]:text-ivory [&>button]:hover:bg-ivory [&>button]:hover:text-charcoal"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">قائمة التنقل</DialogTitle>
        <div className="mt-10">
          <Logo tone="light" />
        </div>

        <nav className="mt-12 flex flex-col" aria-label="قائمة الجوال">
          {navLinks.map((link, index) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={close}
              className="group flex items-center justify-between border-b border-ivory/10 py-4 font-display text-2xl font-light text-ivory transition-colors hover:text-clay"
            >
              <span>{link.label}</span>
              <span className="text-[10px] tracking-[0.2em] text-ivory/30">
                {String(index + 1).padStart(2, '0')}
              </span>
            </Link>
          ))}
        </nav>

        <div className="mt-8">
          <p className="text-[10px] tracking-[0.24em] text-ivory/35">خدماتنا</p>
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                onClick={close}
                className="text-[12.5px] text-ivory/65 transition-colors hover:text-ivory"
              >
                {service.navLabel}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          <Button asChild variant="light" size="lg" className="w-full" onClick={close}>
            <Link to="/quote">
              اطلب عرض سعر
              <ArrowLeft />
            </Link>
          </Button>
          <Button asChild size="lg" className="w-full border border-ivory/20 bg-transparent text-ivory hover:bg-ivory hover:text-charcoal">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" />
              تواصل عبر واتساب
            </a>
          </Button>
        </div>

        <div className="mt-10 space-y-3 border-t border-ivory/10 pt-6 text-[12px] text-ivory/55">
          <a href={telLink} className="flex items-center gap-3 transition-colors hover:text-ivory" dir="ltr">
            <Phone className="size-3.5 text-bronze" />
            {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-ivory">
            <Mail className="size-3.5 text-bronze" />
            {site.email}
          </a>
          <p className="flex items-center gap-3">
            <MapPin className="size-3.5 text-bronze" />
            {site.address.display}
          </p>
          <p className="flex items-center gap-3">
            <Clock className="size-3.5 text-bronze" />
            {site.hours[0].day} · {site.hours[0].time}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

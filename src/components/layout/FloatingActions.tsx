import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { site, telLink, whatsappLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { cn } from '@/lib/utils';

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed bottom-5 left-5 z-40 flex flex-col items-center gap-3 transition-all duration-500 sm:bottom-7 sm:left-7',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <a
        href={telLink}
        aria-label={`اتصل بنا على ${site.phoneDisplay}`}
        className="group grid size-12 place-items-center rounded-full border border-charcoal/15 bg-ivory text-charcoal shadow-[0_14px_40px_-14px_rgba(18,17,16,0.45)] transition-all duration-300 hover:bg-charcoal hover:text-ivory sm:hidden"
      >
        <Phone className="size-5" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        className="group relative grid size-14 place-items-center rounded-full bg-[#1f6b4f] text-white shadow-[0_18px_45px_-14px_rgba(31,107,79,0.75)] transition-all duration-300 hover:scale-105 hover:bg-[#185a41]"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#1f6b4f]/25 [animation-duration:2.6s]" />
        <WhatsAppIcon className="relative size-6" />
        <span className="pointer-events-none absolute start-full ms-3 hidden whitespace-nowrap rounded-full bg-charcoal px-3 py-1.5 text-[11px] text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block">
          تواصل عبر واتساب
        </span>
      </a>
    </div>
  );
}

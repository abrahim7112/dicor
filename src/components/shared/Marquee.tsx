import { Asterisk } from 'lucide-react';

const items = ['دهانات داخلية', 'دهانات خارجية', 'ديكورات وتصاميم', 'باركيه وأرضيات', 'ترميم وإعادة تأهيل', 'تشطيبات متكاملة'];

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-sand py-4" dir="ltr">
      <div className="flex w-max animate-marquee items-center gap-8 hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
            {items.map((item) => (
              <div key={`${copy}-${item}`} className="flex items-center gap-8">
                <span className="whitespace-nowrap font-display text-[11px] tracking-[0.18em] text-charcoal/60">
                  {item}
                </span>
                <Asterisk className="size-3 text-bronze/70" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

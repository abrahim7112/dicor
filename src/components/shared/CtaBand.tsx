import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { site, telLink, whatsappLink } from '@/data/site';
import { Button } from '@/components/ui/button';
import { Magnetic } from './Magnetic';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Parallax } from './Parallax';

type CtaBandProps = {
  title?: string;
  description?: string;
  eyebrow?: string;
};

export function CtaBand({
  eyebrow = 'لنبدأ مشروعك',
  title = 'مساحتك تستحق تفاصيل تُنفّذ بعناية.',
  description = 'أخبرنا عن المساحة والخدمة التي تحتاجها، وسنرتب معاينة ونرسل لك عرض سعر واضحاً بالبنود والمواعيد.',
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-ivory sm:py-24 lg:py-28">
      <Parallax className="absolute inset-0 opacity-30" strength={40}>
        <SmartImage
          name="cta-bg"
          alt=""
          className="h-[120%] w-full"
          sizes="100vw"
        />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-l from-ink/90 via-ink/80 to-ink/55" />
      <div className="container-luxe relative grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
        <div>
          <Reveal y={14}>
            <span className="eyebrow text-clay">{eyebrow}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="display-lg mt-5 max-w-3xl text-ivory">{title}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-[15px] leading-8 text-ivory/65">{description}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button asChild variant="light" size="lg">
                  <Link to="/quote">
                    اطلب عرض سعر
                    <ArrowLeft className="transition-transform duration-500 group-hover/btn:-translate-x-1" />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild variant="outline" size="lg" className="border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-4" />
                    واتساب
                  </a>
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="lg:text-end">
          <p className="text-[11px] tracking-[0.2em] text-ivory/45">اتصال مباشر</p>
          <a
            href={telLink}
            className="mt-3 inline-flex items-center gap-3 font-display text-xl text-ivory transition-colors hover:text-clay"
            dir="ltr"
          >
            <Phone className="size-4 text-bronze" />
            {site.phoneDisplay}
          </a>
          <p className="mt-4 text-[12px] leading-6 text-ivory/45">
            {site.hours[0].day} · {site.hours[0].time}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

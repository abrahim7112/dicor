import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SmartImage } from '@/components/shared/SmartImage';
import { Magnetic } from '@/components/shared/Magnetic';
import { Counter } from '@/components/shared/Counter';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { whatsappLink } from '@/data/site';
import { stats } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const context = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);
    return () => context.revert();
  }, [reduced]);

  const lines = ['نُعيد للمكان', 'روحه وفخامته.'];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink pt-28 text-ivory"
    >
      <div ref={imageRef} className="absolute inset-0 -bottom-[10%]">
        <SmartImage
          name="hero"
          alt="فيلا عصرية فاخرة بمسبح وواجهات زجاجية في الرياض"
          className="h-full w-full"
          sizes="100vw"
          priority
          imgClassName="scale-[1.02]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-l from-ink/60 via-transparent to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />

      <div className="container-luxe relative pb-8 pt-32 sm:pb-10 lg:pb-12">
        <motion.span
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="eyebrow text-clay"
        >
          الرياض · دهانات · ديكور · ترميم
        </motion.span>

        <h1 className="mt-6 max-w-5xl text-[clamp(2.9rem,7.6vw,7.2rem)] leading-[0.98] font-light tracking-[-0.035em] text-ivory">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={reduced ? false : { y: '112%' }}
                animate={reduced ? undefined : { y: 0 }}
                transition={{ duration: 1.05, delay: 0.28 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-xl text-[14.5px] leading-8 text-ivory/70 sm:text-[15.5px]"
        >
          دهانات، ديكورات، باركيه، ترميم وتشطيبات في الرياض. تنفيذ هادئ، إشراف مباشر، وتفاصيل تُرى عن قرب.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.74, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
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
                تواصل عبر واتساب
              </a>
            </Button>
          </Magnetic>
        </motion.div>

        <div className="mt-14 flex flex-col gap-8 border-t border-ivory/15 pt-7 sm:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-light text-ivory sm:text-3xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-[10.5px] tracking-wide text-ivory/50">{stat.label}</p>
              </div>
            ))}
          </div>
          <a
            href="#services"
            className="group hidden items-center gap-3 text-[10px] tracking-[0.24em] text-ivory/50 transition-colors hover:text-ivory lg:flex"
          >
            اكتشف المزيد
            <span className="grid size-9 place-items-center rounded-full border border-ivory/25 transition-transform duration-500 group-hover:translate-y-1">
              <ArrowDown className="size-3.5" />
            </span>
          </a>
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-24 start-6 hidden text-[9px] tracking-[0.3em] text-ivory/35 [writing-mode:vertical-rl] xl:block">
        RIYADH · SAUDI ARABIA
      </span>
    </section>
  );
}

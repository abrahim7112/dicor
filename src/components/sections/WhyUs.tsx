import {
  CalendarDays,
  HardHat,
  Layers,
  ReceiptText,
  Sparkles,
  SprayCan,
  type LucideIcon,
} from 'lucide-react';
import { values } from '@/data/content';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { SmartImage } from '@/components/shared/SmartImage';
import { Parallax } from '@/components/shared/Parallax';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/shared/Reveal';

const icons: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  layers: Layers,
  hardhat: HardHat,
  calendar: CalendarDays,
  receipt: ReceiptText,
  broom: SprayCan,
};

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-32">
      <div className="container-luxe">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative">
            <Parallax strength={34}>
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <SmartImage
                  name="hero-detail"
                  alt="تفاصيل جلسة معيشة هادئة بدرجات محايدة وإضاءة دافئة"
                  className="h-full w-full"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              </div>
            </Parallax>
            <Reveal delay={0.15} className="relative -mt-16 me-6 ms-6 lg:-mt-20 lg:me-10 lg:ms-10">
              <div className="border border-line bg-ivory p-6 shadow-[0_30px_60px_-40px_rgba(18,17,16,0.4)] sm:p-7">
                <p className="font-display text-xl font-light leading-relaxed text-charcoal sm:text-2xl">
                  «التفاصيل هي ما يجعل المساحة تبدو مكتملة.»
                </p>
                <p className="mt-4 text-[10px] tracking-[0.22em] text-bronze">فلسفة العمل</p>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="لماذا مِساحة"
              title="نُدير التفاصيل، لتستمتع بالنتيجة."
              description="لا نبيع وعوداً كبيرة. نلتزم بخطوات واضحة، ومواد مناسبة، وتنفيذ يمكنك فحصه بنفسك قبل التسليم."
            />
            <StaggerGroup className="mt-10 grid gap-x-8 gap-y-0 sm:grid-cols-2">
              {values.map((value) => {
                const Icon = icons[value.icon] ?? Sparkles;
                return (
                  <StaggerItem key={value.title} className="border-t border-line py-6">
                    <div className="flex items-start gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-bronze/25 bg-bronze/[0.06] text-bronze">
                        <Icon className="size-4" strokeWidth={1.5} />
                      </span>
                      <div>
                        <h3 className="font-display text-[16px] font-medium text-charcoal">{value.title}</h3>
                        <p className="mt-2 text-[13px] leading-[1.7] text-smoke">{value.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

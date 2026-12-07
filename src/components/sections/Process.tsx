import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { processSteps } from '@/data/content';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/shared/Reveal';

export function Process() {
  return (
    <section className="bg-cream py-20 sm:py-24 lg:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="كيف نعمل"
          title="أربع مراحل واضحة، من الفكرة إلى التسليم."
          description="لا مفاجآت في المنتصف. تعرف في كل مرحلة ما تم إنجازه، وما سيأتي بعدها."
        />

        <StaggerGroup className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {processSteps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="group border-t border-line pt-6">
                <span
                  className="block font-display text-[52px] leading-none font-light text-transparent transition-colors duration-500 group-hover:text-clay/20"
                  style={{ WebkitTextStroke: '1px var(--color-clay)' }}
                >
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-[17px] font-medium text-charcoal">{step.title}</h3>
                <p className="mt-3 text-[13px] leading-[1.8] text-smoke">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.2} className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="max-w-lg text-[13px] leading-7 text-smoke">
            ابدأ بخطوة واحدة: أخبرنا عن المساحة، وسنرتب معاينة ونوضح لك الخيارات المناسبة.
          </p>
          <Link
            to="/quote"
            className="group inline-flex items-center gap-3 text-[12px] tracking-[0.14em] text-charcoal"
          >
            اطلب معاينة وعرض سعر
            <span className="grid size-10 place-items-center rounded-full border border-charcoal/20 transition-all duration-500 group-hover:bg-charcoal group-hover:text-ivory">
              <ArrowLeft className="size-4" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

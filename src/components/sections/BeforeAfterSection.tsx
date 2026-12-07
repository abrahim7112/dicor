import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { BeforeAfterSlider } from '@/components/shared/BeforeAfterSlider';
import { Reveal } from '@/components/shared/Reveal';

const points = ['تشخيص سبب المشكلة قبل الترميم', 'معالجة الرطوبة والشقوق', 'إعادة تشطيب متناسقة مع الطابع الأصلي'];

export function BeforeAfterSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-ivory sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -start-40 top-10 size-[30rem] rounded-full border border-ivory/[0.06]" />
      <div className="container-luxe relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal y={14}>
            <span className="eyebrow text-clay">قبل وبعد</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="display-lg mt-5 text-ivory">الفرق الذي تصنعه العناية.</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md text-[15px] leading-8 text-ivory/60">
              الترميم الحقيقي لا يخفي المشكلة، بل يعالجها. نبدأ من السبب، ثم نعيد التشطيب بمواد ودرجات تنسجم مع المساحة.
            </p>
          </Reveal>
          <ul className="mt-8 space-y-4">
            {points.map((point, index) => (
              <Reveal key={point} delay={0.16 + index * 0.05}>
                <li className="flex items-center gap-3 text-[13.5px] text-ivory/70">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border border-clay/40 text-clay">
                    <Check className="size-3" />
                  </span>
                  {point}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <Link
              to="/services/restoration"
              className="group mt-9 inline-flex items-center gap-3 border-b border-ivory/25 pb-2 text-[12px] tracking-[0.14em] text-ivory transition-colors hover:border-ivory"
            >
              تعرّف على خدمة الترميم
              <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={30}>
          <BeforeAfterSlider
            before="before"
            after="after"
            beforeAlt="مساحة أثناء أعمال الترميم قبل التشطيب"
            afterAlt="صالة معيشة بعد الترميم بألوان محايدة وإضاءة هادئة"
            className="shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]"
          />
          <p className="mt-4 text-[10.5px] text-ivory/35">
            صورة توضيحية للمقارنة — تُستبدل بصور المشروع الفعلية قبل وبعد.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { Check } from 'lucide-react';
import { Seo } from '@/components/seo/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { SmartImage } from '@/components/shared/SmartImage';
import { Parallax } from '@/components/shared/Parallax';
import { Reveal } from '@/components/shared/Reveal';
import { CtaBand } from '@/components/shared/CtaBand';
import { aboutContent, serviceAreas, stats } from '@/data/content';
import { Counter } from '@/components/shared/Counter';
import { site } from '@/data/site';

export default function About() {
  return (
    <>
      <Seo
        title="من نحن | استوديو دهانات وديكور وترميم في الرياض"
        description="تعرّف على مِساحة: استوديو متخصص في الدهانات والديكورات والترميم والتشطيبات في الرياض، يعمل بخطوات واضحة وإشراف مباشر وعناية بالتفاصيل."
        schema={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'من نحن',
          url: `${site.url}/about`,
          about: { '@type': 'Organization', name: site.name, url: site.url },
        }}
      />
      <PageHeader
        eyebrow="من نحن"
        title="نصنع مساحات تُشبه أصحابها."
        description={aboutContent.intro}
        crumbs={[{ label: 'من نحن' }]}
      />

      <section className="bg-ivory pb-20 sm:pb-24 lg:pb-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="relative">
            <Parallax strength={30}>
              <div className="aspect-[4/5] overflow-hidden bg-sand">
                <SmartImage
                  name="about-studio"
                  alt="تفاصيل داخلية هادئة تعكس أسلوب الاستوديو في اختيار المواد"
                  className="h-full w-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Parallax>
            <Reveal delay={0.15} className="absolute -bottom-8 -start-4 hidden w-40 border-4 border-ivory sm:block lg:w-48">
              <div className="aspect-square overflow-hidden bg-sand">
                <SmartImage
                  name="detail-texture"
                  alt="تفصيل من ملمس الرخام الطبيعي"
                  className="h-full w-full"
                  sizes="200px"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-6">
            <span className="eyebrow">قصتنا</span>
            <h2 className="display-md mt-5 text-charcoal">بدأنا من التفاصيل التي تُهمَل عادة.</h2>
            <div className="mt-6 space-y-5">
              {aboutContent.story.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
                  <p className="text-[14.5px] leading-8 text-smoke">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-5 border-t border-line pt-7">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-light text-charcoal">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1.5 text-[10.5px] text-smoke">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <div className="container-luxe grid gap-5 md:grid-cols-2">
          <Reveal className="bg-charcoal p-8 text-ivory sm:p-10">
            <span className="text-[10px] tracking-[0.24em] text-clay">الرؤية</span>
            <p className="mt-6 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-light leading-[1.6]">
              {aboutContent.vision}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="border border-line bg-ivory p-8 sm:p-10">
            <span className="text-[10px] tracking-[0.24em] text-bronze">الرسالة</span>
            <p className="mt-6 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-light leading-[1.6] text-charcoal">
              {aboutContent.mission}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <span className="eyebrow">مبادئنا</span>
            <h2 className="display-md mt-5 max-w-md text-charcoal">ما لا نتنازل عنه في أي مشروع.</h2>
            <p className="mt-5 max-w-sm text-[14px] leading-8 text-smoke">
              هذه ليست شعارات تسويقية، بل طريقة عمل نراجع بها كل مرحلة قبل الانتقال إلى التي تليها.
            </p>
          </div>
          <div>
            {aboutContent.principles.map((principle, index) => (
              <Reveal key={principle} delay={index * 0.05}>
                <div className="flex items-center gap-5 border-t border-line py-6">
                  <span className="font-display text-[11px] tracking-[0.18em] text-bronze">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="flex-1 text-[15px] text-charcoal/80">{principle}</p>
                  <span className="grid size-6 place-items-center rounded-full border border-bronze/30 text-bronze">
                    <Check className="size-3" />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand py-16 sm:py-20">
        <div className="container-luxe">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-md">
              <span className="eyebrow">نطاق الخدمة</span>
              <h2 className="display-md mt-4 text-charcoal">نخدم الرياض وأحياءها.</h2>
              <p className="mt-4 text-[13.5px] leading-7 text-smoke">
                ننفذ مشاريعنا داخل الرياض. أرسل الحي والمساحة التقريبية وسنؤكد إمكانية المعاينة.
              </p>
            </div>
            <div className="flex max-w-2xl flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span key={area} className="rounded-full border border-charcoal/15 px-3.5 py-1.5 text-[11.5px] text-charcoal/65">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

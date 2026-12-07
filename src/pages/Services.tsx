import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { Seo } from '@/components/seo/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { StaggerGroup, StaggerItem, Reveal } from '@/components/shared/Reveal';
import { CtaBand } from '@/components/shared/CtaBand';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { services } from '@/data/services';
import { generalFaqs } from '@/data/content';
import { site } from '@/data/site';

const guidance = [
  'حدد المساحة التي تريد تحسينها، وهل هي مأهولة أثناء التنفيذ.',
  'اجمع صوراً للمكان الحالي، فهي تسرّع التقدير الأولي.',
  'أخبرنا إن كانت هناك مشكلة محددة: رطوبة، شقوق، أو ألوان لا تناسبك.',
];

export default function Services() {
  return (
    <>
      <Seo
        title="خدمات الدهانات والديكور والترميم في الرياض | مِساحة"
        description="خدمات متكاملة في الرياض: دهانات داخلية وخارجية، ديكورات، تركيب باركيه، ترميم منازل وفلل، وتشطيبات وتحسين مساحات."
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'خدمات مِساحة',
          itemListElement: services.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: service.title,
            url: `${site.url}/services/${service.slug}`,
          })),
        }}
      />
      <PageHeader
        eyebrow="الخدمات"
        title="خدمات نبدأ منها، ونتائج تبقى."
        description="ست خدمات مترابطة تغطي الدهان والديكور والأرضيات والترميم والتشطيب. يمكن تنفيذ خدمة واحدة، أو دمج أكثر من خدمة ضمن خطة واحدة."
        crumbs={[{ label: 'الخدمات' }]}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            to="/quote"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-charcoal px-7 text-[13px] text-ivory transition-colors hover:bg-ink"
          >
            اطلب عرض سعر
            <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
          </Link>
          <span className="text-[11px] text-smoke">معاينة أولية · عرض سعر مكتوب · دون التزام</span>
        </div>
      </PageHeader>

      <section className="bg-ivory pb-20 sm:pb-24 lg:pb-28">
        <div className="container-luxe">
          <StaggerGroup className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <StaggerItem key={service.slug}>
                <ServiceCard service={service} index={index} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-20 sm:py-24">
        <div className="container-luxe grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <span className="eyebrow">قبل الطلب</span>
            <h2 className="display-md mt-5 max-w-md text-charcoal">كيف تختار الخدمة المناسبة؟</h2>
            <p className="mt-5 max-w-md text-[14px] leading-8 text-smoke">
              لا تحتاج إلى معرفة المصطلحات. أخبرنا بما تريد تغييره، وسنساعدك في تحديد النطاق المناسب.
            </p>
          </div>
          <div className="space-y-0">
            {guidance.map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <div className="flex items-start gap-4 border-t border-line py-6">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-bronze/30 text-bronze">
                    <Check className="size-3.5" />
                  </span>
                  <p className="text-[14px] leading-7 text-charcoal/75">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-luxe grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="eyebrow">أسئلة شائعة</span>
            <h2 className="display-md mt-5 text-charcoal">ما يسأل عنه العملاء عادة.</h2>
            <p className="mt-5 max-w-sm text-[14px] leading-8 text-smoke">
              إن لم تجد إجابتك، تواصل معنا مباشرة وسنوضح لك.
            </p>
          </div>
          <Accordion type="single" collapsible className="border-t border-line">
            {generalFaqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Phone } from 'lucide-react';
import { Seo } from '@/components/seo/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { ImageReveal } from '@/components/shared/ImageReveal';
import { SmartImage } from '@/components/shared/SmartImage';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/shared/Reveal';
import { CtaBand } from '@/components/shared/CtaBand';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { getService, services } from '@/data/services';
import { site, telLink, whatsappLink } from '@/data/site';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <NotFound />;

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const quoteMessage = `مرحباً ${site.name}، أرغب في طلب عرض سعر لخدمة ${service.title}.`;

  return (
    <>
      <Seo
        title={`${service.seo.title} | ${site.name}`}
        description={service.seo.description}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            serviceType: service.title,
            description: service.seo.description,
            areaServed: { '@type': 'City', name: site.address.city },
            provider: {
              '@type': 'HomeAndConstructionBusiness',
              name: site.name,
              telephone: site.phoneHref,
              url: site.url,
            },
            url: `${site.url}/services/${service.slug}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: site.url },
              { '@type': 'ListItem', position: 2, name: 'الخدمات', item: `${site.url}/services` },
              {
                '@type': 'ListItem',
                position: 3,
                name: service.title,
                item: `${site.url}/services/${service.slug}`,
              },
            ],
          },
        ]}
      />

      <PageHeader
        eyebrow={`خدمة · ${service.navLabel}`}
        title={service.title}
        description={service.short}
        crumbs={[{ label: 'الخدمات', to: '/services' }, { label: service.title }]}
      />

      <section className="bg-ivory pb-14 sm:pb-16 lg:pb-20">
        <div className="container-luxe">
          <ImageReveal className="aspect-[16/10] w-full bg-sand sm:aspect-[21/9]">
            <SmartImage
              name={service.image}
              alt={service.imageAlt}
              className="h-full w-full"
              sizes="100vw"
              priority
            />
          </ImageReveal>
        </div>
      </section>

      <section className="bg-ivory pb-20 sm:pb-24 lg:pb-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
          <div>
            <Reveal>
              <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-light leading-[1.55] text-charcoal">
                {service.tagline}
              </p>
            </Reveal>
            <div className="mt-7 space-y-5">
              {service.intro.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.05 + index * 0.05}>
                  <p className="text-[14.5px] leading-8 text-smoke">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-16">
              <span className="eyebrow">المميزات</span>
              <h2 className="display-md mt-4 text-charcoal">ما يجعل التنفيذ مختلفاً.</h2>
              <StaggerGroup className="mt-8 grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {service.highlights.map((item) => (
                  <StaggerItem key={item.title} className="border-t border-line py-6">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full border border-bronze/30 text-bronze">
                        <Check className="size-3" />
                      </span>
                      <div>
                        <h3 className="font-display text-[15px] font-medium text-charcoal">{item.title}</h3>
                        <p className="mt-2 text-[13px] leading-[1.75] text-smoke">{item.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <div className="mt-16">
              <span className="eyebrow">خطوات التنفيذ</span>
              <h2 className="display-md mt-4 text-charcoal">من المعاينة إلى التسليم.</h2>
              <div className="mt-8">
                {service.steps.map((step, index) => (
                  <Reveal key={step.title} delay={index * 0.05}>
                    <div className="grid grid-cols-[48px_1fr] gap-5 border-t border-line py-6 sm:grid-cols-[70px_1fr] sm:gap-8">
                      <span
                        className="font-display text-3xl font-light text-transparent"
                        style={{ WebkitTextStroke: '1px var(--color-clay)' }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-[16px] font-medium text-charcoal">{step.title}</h3>
                        <p className="mt-2 max-w-xl text-[13.5px] leading-7 text-smoke">{step.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <span className="eyebrow">من أعمالنا</span>
              <h2 className="display-md mt-4 text-charcoal">لمحات من التنفيذ.</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {service.gallery.map((image, index) => (
                  <Reveal key={image.src} delay={index * 0.06}>
                    <div className="image-zoom aspect-[4/5] bg-sand">
                      <SmartImage
                        name={image.src}
                        alt={image.alt}
                        className="h-full w-full"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <span className="eyebrow">أسئلة شائعة</span>
              <h2 className="display-md mt-4 text-charcoal">تفاصيل قد تهمك.</h2>
              <Accordion type="single" collapsible className="mt-6 border-t border-line">
                {service.faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-charcoal p-7 text-ivory sm:p-8">
              <span className="text-[10px] tracking-[0.24em] text-clay">الخطوة التالية</span>
              <h2 className="mt-4 font-display text-2xl font-light leading-snug">
                هل تريد تنفيذ {service.title} في مساحتك؟
              </h2>
              <p className="mt-4 text-[13px] leading-7 text-ivory/55">
                أرسل تفاصيل المساحة، وسنرتب معاينة ونرسل عرض سعر واضحاً بالبنود والمواعيد.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <Link
                  to={`/quote?service=${service.slug}`}
                  className="group inline-flex h-12 items-center justify-between rounded-full bg-ivory px-5 text-[12.5px] text-charcoal transition-colors hover:bg-cream"
                >
                  اطلب عرض سعر
                  <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
                </Link>
                <a
                  href={whatsappLink(quoteMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ivory/25 text-[12.5px] text-ivory transition-colors hover:bg-ivory hover:text-charcoal"
                >
                  <WhatsAppIcon className="size-4" />
                  واتساب
                </a>
              </div>
              <a
                href={telLink}
                className="mt-6 flex items-center gap-3 border-t border-ivory/15 pt-5 text-[12px] text-ivory/65 transition-colors hover:text-ivory"
                dir="ltr"
              >
                <Phone className="size-4 text-bronze" />
                {site.phoneDisplay}
              </a>
            </div>

            <div className="mt-8 border border-line p-6">
              <p className="text-[10px] tracking-[0.22em] text-bronze">خدمات أخرى</p>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/services/${item.slug}`}
                      className="group flex items-center justify-between gap-3 text-[13px] text-charcoal/75 transition-colors hover:text-charcoal"
                    >
                      {item.title}
                      <ArrowLeft className="size-3.5 text-bronze transition-transform duration-500 group-hover:-translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        eyebrow="خدمات مرتبطة"
        title="يمكن دمج أكثر من خدمة في خطة واحدة."
        description="دهان وديكور وأرضيات وترميم ضمن رؤية متناسقة. أخبرنا بما تحتاجه وسنقترح الترتيب الأنسب."
      />
    </>
  );
}

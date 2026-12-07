import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Seo } from '@/components/seo/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { Reveal } from '@/components/shared/Reveal';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { generalFaqs } from '@/data/content';
import { site, telLink, whatsappLink } from '@/data/site';
import { scrollToElement } from '@/hooks/useLenis';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'اكتب اسمك (حرفان على الأقل).'),
  phone: z
    .string()
    .trim()
    .min(9, 'اكتب رقم جوال سعودي صحيح.')
    .refine((value) => /^(?:\+966|966|0)?5\d{8}$/.test(value.replace(/[\s-]/g, '')), 'اكتب رقم جوال سعودي يبدأ بـ 05.'),
  message: z.string().trim().min(10, 'اكتب رسالتك (10 أحرف على الأقل).').max(800, 'الرسالة طويلة جداً.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-start text-[11px] leading-5 text-red-700">
      {message}
    </p>
  );
}

export default function Contact() {
  const [sentLink, setSentLink] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', phone: '', message: '' },
  });

  const onSubmit = (values: ContactFormValues) => {
    const message = [`رسالة من ${values.name}`, `الجوال: ${values.phone}`, '', values.message].join('\n');
    const url = whatsappLink(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentLink(url);
  };

  useEffect(() => {
    if (sentLink) scrollToElement(successRef.current);
  }, [sentLink]);

  const contactCards = [
    {
      icon: Phone,
      label: 'اتصال مباشر',
      value: site.phoneDisplay,
      href: telLink,
      ltr: true,
    },
    {
      icon: Mail,
      label: 'البريد الإلكتروني',
      value: site.email,
      href: `mailto:${site.email}`,
      ltr: true,
    },
    {
      icon: MapPin,
      label: 'الموقع',
      value: site.address.display,
      href: site.mapsLink,
      ltr: false,
    },
  ];

  return (
    <>
      <Seo
        title="تواصل معنا | دهانات وديكورات وترميم في الرياض"
        description="تواصل مع مِساحة في الرياض عبر الهاتف أو واتساب أو البريد. نستقبل استفسارات الدهانات والديكورات والباركيه والترميم والتشطيبات."
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'تواصل معنا',
          url: `${site.url}/contact`,
          mainEntity: {
            '@type': 'Organization',
            name: site.name,
            telephone: site.phoneHref,
            email: site.email,
            address: {
              '@type': 'PostalAddress',
              addressLocality: site.address.city,
              addressCountry: 'SA',
            },
          },
        }}
      />
      <PageHeader
        eyebrow="تواصل"
        title="حديث قصير، وخطوة واضحة."
        description="أخبرنا بما تحتاجه، وسنرد عليك خلال أوقات العمل. للاستفسارات العاجلة، واتساب هو أسرع طريق."
        crumbs={[{ label: 'تواصل معنا' }]}
      />

      <section className="bg-ivory pb-20 sm:pb-24">
        <div className="container-luxe grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-charcoal p-6 text-ivory transition-colors hover:bg-ink sm:col-span-2"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-10 place-items-center rounded-full border border-ivory/20 text-clay">
                    <WhatsAppIcon className="size-4" />
                  </span>
                  <ArrowLeft className="size-4 text-ivory/40 transition-transform duration-500 group-hover:-translate-x-1" />
                </div>
                <p className="mt-6 text-[10px] tracking-[0.22em] text-ivory/40">الأسرع للرد</p>
                <p className="mt-2 font-display text-xl text-ivory">تواصل عبر واتساب</p>
                <p className="mt-1 text-[12px] text-ivory/50" dir="ltr">
                  {site.phoneDisplay}
                </p>
              </a>

              {contactCards.map((card) => (
                <a
                  key={card.label}
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group border border-line p-6 transition-colors hover:border-charcoal/30"
                >
                  <span className="grid size-9 place-items-center rounded-full border border-bronze/25 bg-bronze/[0.06] text-bronze">
                    <card.icon className="size-4" />
                  </span>
                  <p className="mt-5 text-[10px] tracking-[0.2em] text-smoke">{card.label}</p>
                  <p className="mt-2 text-[13px] leading-6 text-charcoal" dir={card.ltr ? 'ltr' : undefined}>
                    {card.value}
                  </p>
                </a>
              ))}

              <div className="border border-line p-6">
                <span className="grid size-9 place-items-center rounded-full border border-bronze/25 bg-bronze/[0.06] text-bronze">
                  <Clock className="size-4" />
                </span>
                <p className="mt-5 text-[10px] tracking-[0.2em] text-smoke">أوقات العمل</p>
                <ul className="mt-3 space-y-2 text-[12px]">
                  {site.hours.map((item) => (
                    <li key={item.day} className="flex items-center justify-between gap-4">
                      <span className="text-charcoal/75">{item.day}</span>
                      <span className="text-smoke">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border border-line bg-cream p-6 sm:p-9">
            {sentLink ? (
              <div ref={successRef}>
                <span className="grid size-12 place-items-center rounded-full bg-charcoal text-ivory">
                  <Check className="size-5" />
                </span>
                <h2 className="display-md mt-6 text-charcoal">تم تجهيز رسالتك.</h2>
                <p className="mt-4 text-[13.5px] leading-7 text-smoke">
                  فتحنا واتساب مع نص الرسالة. راجعها ثم اضغط إرسال من حسابك.
                </p>
                <a
                  href={sentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-charcoal px-5 text-[12px] text-ivory transition-colors hover:bg-ink"
                >
                  <WhatsAppIcon className="size-4" />
                  فتح واتساب مرة أخرى
                </a>
                <button
                  type="button"
                  onClick={() => setSentLink(null)}
                  className="ms-2 mt-6 inline-flex h-11 items-center rounded-full px-4 text-[12px] text-smoke transition-colors hover:text-charcoal"
                >
                  رسالة جديدة
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <p className="text-[10px] tracking-[0.22em] text-bronze">أرسل رسالة</p>
                <h2 className="mt-3 font-display text-2xl font-light text-charcoal">كيف يمكننا مساعدتك؟</h2>
                <div className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-name">الاسم</Label>
                    <input
                      id="contact-name"
                      autoComplete="name"
                      className={`field ${errors.name ? 'field-error' : ''}`}
                      placeholder="اسمك"
                      {...register('name')}
                    />
                    <FieldError message={errors.name?.message} />
                  </div>
                  <div>
                    <Label htmlFor="contact-phone">رقم الجوال</Label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      dir="ltr"
                      className={`field text-left ${errors.phone ? 'field-error' : ''}`}
                      placeholder="05XXXXXXXX"
                      {...register('phone')}
                    />
                    <FieldError message={errors.phone?.message} />
                  </div>
                </div>
                <div className="mt-6">
                  <Label htmlFor="contact-message">رسالتك</Label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    className={`field resize-y ${errors.message ? 'field-error' : ''}`}
                    placeholder="اكتب استفسارك أو وصفاً مختصراً للمشروع."
                    {...register('message')}
                  />
                  <FieldError message={errors.message?.message} />
                </div>
                <button
                  type="submit"
                  className="group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal px-7 text-[13px] text-ivory transition-colors hover:bg-ink"
                >
                  <WhatsAppIcon className="size-4" />
                  إرسال عبر واتساب
                  <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
                </button>
                <p className="mt-4 text-[10.5px] leading-6 text-smoke/70">
                  سيُفتح واتساب مع نص رسالتك. راجعها ثم أرسلها من حسابك.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-16 sm:py-20">
        <div className="container-luxe grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <span className="eyebrow">الموقع</span>
            <h2 className="display-md mt-4 text-charcoal">نعمل داخل الرياض.</h2>
            <p className="mt-4 max-w-sm text-[13.5px] leading-7 text-smoke">
              {site.address.display}. للزيارة، يُرجى التنسيق مسبقاً عبر الهاتف أو واتساب.
            </p>
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-3 border-b border-charcoal/25 pb-2 text-[12px] tracking-[0.14em] text-charcoal"
            >
              فتح الموقع على الخريطة
              <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            </a>
          </div>
          <Reveal className="aspect-[16/10] overflow-hidden border border-line bg-sand">
            <iframe
              title="موقع الرياض على الخريطة"
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full grayscale-[0.35] contrast-[1.05]"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-luxe grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="eyebrow">أسئلة شائعة</span>
            <h2 className="display-md mt-4 text-charcoal">قبل أن تتواصل.</h2>
          </div>
          <Accordion type="single" collapsible className="border-t border-line">
            {generalFaqs.slice(0, 4).map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}

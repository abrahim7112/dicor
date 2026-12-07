import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Check, Mail, Phone, ShieldCheck } from 'lucide-react';
import { Seo } from '@/components/seo/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { FileUploader } from '@/components/shared/FileUploader';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { Reveal } from '@/components/shared/Reveal';
import { Select } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { services, getService } from '@/data/services';
import { site, telLink, whatsappLink } from '@/data/site';
import { scrollToElement } from '@/hooks/useLenis';

const quoteSchema = z.object({
  name: z.string().trim().min(2, 'اكتب الاسم الكامل (حرفان على الأقل).').max(60, 'الاسم طويل جداً.'),
  phone: z
    .string()
    .trim()
    .min(9, 'اكتب رقم جوال سعودي صحيح.')
    .refine((value) => /^(?:\+966|966|0)?5\d{8}$/.test(value.replace(/[\s-]/g, '')), 'اكتب رقم جوال سعودي يبدأ بـ 05.'),
  service: z.string().min(1, 'اختر نوع الخدمة المطلوبة.'),
  city: z.string().trim().min(2, 'اكتب المدينة.').max(40, 'اسم المدينة طويل.'),
  district: z.string().trim().min(2, 'اكتب الحي.').max(60, 'اسم الحي طويل.'),
  area: z
    .string()
    .trim()
    .min(1, 'اكتب المساحة التقريبية.')
    .refine((value) => /^\d[\d,]*$/.test(value) && Number(value.replace(/,/g, '')) > 0, 'اكتب المساحة بالأرقام فقط.'),
  details: z.string().trim().min(10, 'أضف وصفاً مختصراً (10 أحرف على الأقل).').max(1200, 'الوصف طويل جداً.'),
  consent: z.boolean().refine((value) => value, 'نحتاج موافقتك للتواصل معك.'),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;
type SubmitChannel = 'whatsapp' | 'email';

const serviceOptions = services.map((service) => ({ value: service.slug, label: service.title }));

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-start text-[11px] leading-5 text-red-700">
      {message}
    </p>
  );
}

export default function Quote() {
  const [searchParams] = useSearchParams();
  const requestedService = getService(searchParams.get('service') ?? '')?.slug ?? '';
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<'idle' | 'preparing' | 'success'>('idle');
  const [lastLinks, setLastLinks] = useState<{ whatsapp: string; email: string } | null>(null);
  const [submitted, setSubmitted] = useState<QuoteFormValues | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: '',
      phone: '',
      service: requestedService,
      city: 'الرياض',
      district: '',
      area: '',
      details: '',
      consent: false,
    },
  });

  const selectedService = watch('service');

  useEffect(() => {
    if (requestedService) setValue('service', requestedService);
  }, [requestedService, setValue]);

  const selectedServiceTitle = useMemo(
    () => services.find((service) => service.slug === selectedService)?.title ?? '',
    [selectedService],
  );

  const buildMessage = (values: QuoteFormValues) =>
    [
      `طلب عرض سعر — ${site.name}`,
      '',
      `الاسم: ${values.name}`,
      `الجوال: ${values.phone}`,
      `الخدمة: ${selectedServiceTitle}`,
      `المدينة: ${values.city}`,
      `الحي: ${values.district}`,
      `المساحة التقريبية: ${values.area} م²`,
      files.length > 0 ? `صور مرفقة: ${files.length} (سيتم إرفاقها في المحادثة)` : '',
      '',
      'تفاصيل الطلب:',
      values.details,
    ]
      .filter(Boolean)
      .join('\n');

  const submit = (values: QuoteFormValues, channel: SubmitChannel) => {
    if (status === 'preparing') return;
    const message = buildMessage(values);
    const waUrl = whatsappLink(message);
    const mailUrl = `mailto:${site.email}?subject=${encodeURIComponent(`طلب عرض سعر — ${selectedServiceTitle}`)}&body=${encodeURIComponent(message)}`;

    setStatus('preparing');
    setLastLinks({ whatsapp: waUrl, email: mailUrl });
    setSubmitted(values);

    if (channel === 'whatsapp') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = mailUrl;
    }

    window.setTimeout(() => setStatus('success'), 500);
  };

  useEffect(() => {
    if (status !== 'success') return;
    scrollToElement(successRef.current);
  }, [status]);

  const startOver = () => {
    reset({
      name: '',
      phone: '',
      service: requestedService,
      city: 'الرياض',
      district: '',
      area: '',
      details: '',
      consent: false,
    });
    setFiles([]);
    setSubmitted(null);
    setLastLinks(null);
    setStatus('idle');
  };

  return (
    <>
      <Seo
        title="طلب عرض سعر | دهانات وديكورات وترميم في الرياض"
        description="اطلب عرض سعر لخدمات الدهانات والديكورات والباركيه والترميم والتشطيبات في الرياض. أرسل تفاصيل المساحة وصوراً للمكان وسنتواصل معك."
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'طلب عرض سعر',
          url: `${site.url}/quote`,
          mainEntity: {
            '@type': 'Organization',
            name: site.name,
            telephone: site.phoneHref,
            email: site.email,
          },
        }}
      />
      <PageHeader
        eyebrow="طلب عرض سعر"
        title="لنبدأ بخطوة واضحة."
        description="أخبرنا عن المساحة والخدمة التي تحتاجها. نراجع الطلب، نتواصل لتأكيد المعاينة، ثم نرسل عرض سعر مكتوباً بالبنود والمواعيد."
        crumbs={[{ label: 'طلب عرض سعر' }]}
      />

      <section className="bg-ivory pb-20 sm:pb-24 lg:pb-28">
        <div className="container-luxe grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <div className="border border-line bg-cream p-6 sm:p-9">
            {status === 'success' && submitted ? (
              <div ref={successRef}>
                <span className="grid size-14 place-items-center rounded-full bg-charcoal text-ivory">
                  <Check className="size-6" />
                </span>
                <h2 className="display-md mt-6 text-charcoal">تم تجهيز طلبك.</h2>
                <p className="mt-4 max-w-xl text-[14px] leading-8 text-smoke">
                  فتحنا لك قناة الإرسال مع تفاصيل الطلب. راجع الرسالة واضغط إرسال في واتساب أو البريد، وأرفق الصور إن كانت لديك.
                </p>
                <div className="mt-6 border border-line bg-ivory p-5 text-[12.5px] leading-7 text-charcoal/75">
                  <p>
                    <span className="text-smoke">الاسم:</span> {submitted.name}
                  </p>
                  <p>
                    <span className="text-smoke">الخدمة:</span> {selectedServiceTitle}
                  </p>
                  <p>
                    <span className="text-smoke">الحي:</span> {submitted.district}، {submitted.city}
                  </p>
                  <p>
                    <span className="text-smoke">المساحة:</span> {submitted.area} م²
                  </p>
                  {files.length > 0 && (
                    <p>
                      <span className="text-smoke">الصور المختارة:</span> {files.length}
                    </p>
                  )}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {lastLinks && (
                    <>
                      <a
                        href={lastLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-charcoal px-5 text-[12px] text-ivory transition-colors hover:bg-ink"
                      >
                        <WhatsAppIcon className="size-4" />
                        فتح واتساب
                      </a>
                      <a
                        href={lastLinks.email}
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-charcoal/20 px-5 text-[12px] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                      >
                        <Mail className="size-4" />
                        إرسال بالبريد
                      </a>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={startOver}
                    className="inline-flex h-11 items-center rounded-full px-5 text-[12px] text-smoke transition-colors hover:text-charcoal"
                  >
                    طلب جديد
                  </button>
                </div>
                <p className="mt-6 text-[10.5px] leading-6 text-smoke/70">
                  لا يمكن إرفاق الصور تلقائياً عبر رابط واتساب. بعد فتح المحادثة، أرفق الصور التي اخترتها من معرض جهازك.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit((values) => submit(values, 'whatsapp'))} noValidate>
                <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">
                      الاسم <span className="text-bronze">*</span>
                    </Label>
                    <input
                      id="name"
                      autoComplete="name"
                      className={`field ${errors.name ? 'field-error' : ''}`}
                      placeholder="الاسم الكامل"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      {...register('name')}
                    />
                    <FieldError message={errors.name?.message} />
                  </div>

                  <div>
                    <Label htmlFor="phone">
                      رقم الجوال <span className="text-bronze">*</span>
                    </Label>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      dir="ltr"
                      className={`field text-left ${errors.phone ? 'field-error' : ''}`}
                      placeholder="05XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      {...register('phone')}
                    />
                    <FieldError message={errors.phone?.message} />
                  </div>

                  <div>
                    <Label htmlFor="service">
                      نوع الخدمة <span className="text-bronze">*</span>
                    </Label>
                    <Select
                      id="service"
                      value={selectedService}
                      onValueChange={(value) => setValue('service', value, { shouldValidate: true })}
                      options={serviceOptions}
                      placeholder="اختر الخدمة"
                      invalid={Boolean(errors.service)}
                      className="h-auto rounded-none border-0 border-b border-line bg-transparent px-0 py-3.5 focus:border-charcoal"
                    />
                    <FieldError message={errors.service?.message} />
                  </div>

                  <div>
                    <Label htmlFor="city">
                      المدينة <span className="text-bronze">*</span>
                    </Label>
                    <input
                      id="city"
                      className={`field ${errors.city ? 'field-error' : ''}`}
                      placeholder="الرياض"
                      aria-invalid={Boolean(errors.city)}
                      {...register('city')}
                    />
                    <FieldError message={errors.city?.message} />
                  </div>

                  <div>
                    <Label htmlFor="district">
                      الحي <span className="text-bronze">*</span>
                    </Label>
                    <input
                      id="district"
                      className={`field ${errors.district ? 'field-error' : ''}`}
                      placeholder="مثال: الملقا"
                      aria-invalid={Boolean(errors.district)}
                      {...register('district')}
                    />
                    <FieldError message={errors.district?.message} />
                  </div>

                  <div>
                    <Label htmlFor="area">
                      المساحة التقريبية (م²) <span className="text-bronze">*</span>
                    </Label>
                    <input
                      id="area"
                      inputMode="numeric"
                      className={`field ${errors.area ? 'field-error' : ''}`}
                      placeholder="مثال: 320"
                      aria-invalid={Boolean(errors.area)}
                      {...register('area')}
                    />
                    <FieldError message={errors.area?.message} />
                  </div>
                </div>

                <div className="mt-7">
                  <Label htmlFor="details">
                    تفاصيل الطلب <span className="text-bronze">*</span>
                  </Label>
                  <textarea
                    id="details"
                    rows={5}
                    className={`field resize-y ${errors.details ? 'field-error' : ''}`}
                    placeholder="ما نوع المساحة؟ ما الذي تريد تنفيذه؟ هل توجد مشكلة محددة كالرطوبة أو الشقوق؟"
                    aria-invalid={Boolean(errors.details)}
                    {...register('details')}
                  />
                  <FieldError message={errors.details?.message} />
                </div>

                <div className="mt-7">
                  <Label>صور المشروع (اختياري)</Label>
                  <div className="mt-2">
                    <FileUploader files={files} onChange={setFiles} />
                  </div>
                </div>

                <div className="mt-7 flex items-start gap-3">
                  <input
                    id="consent"
                    type="checkbox"
                    className="mt-0.5 size-4 shrink-0 accent-charcoal"
                    aria-invalid={Boolean(errors.consent)}
                    {...register('consent')}
                  />
                  <div>
                    <label htmlFor="consent" className="text-[12px] leading-6 text-charcoal/75">
                      أوافق على التواصل معي عبر واتساب أو الهاتف بخصوص هذا الطلب.
                    </label>
                    <FieldError message={errors.consent?.message} />
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={isSubmitting || status === 'preparing'}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-charcoal px-7 text-[13px] text-ivory transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === 'preparing' ? (
                      <>
                        <span className="size-3.5 animate-spin rounded-full border border-ivory/40 border-t-ivory" />
                        جارٍ التجهيز
                      </>
                    ) : (
                      <>
                        <WhatsAppIcon className="size-4" />
                        إرسال الطلب عبر واتساب
                        <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit((values) => submit(values, 'email'))}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-charcoal/20 px-6 text-[12.5px] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                  >
                    <Mail className="size-4" />
                    إرسال نسخة بالبريد
                  </button>
                </div>
                <p className="mt-4 text-[10.5px] leading-6 text-smoke/70">
                  بالضغط على الإرسال، سيُفتح واتساب أو تطبيق البريد مع تفاصيل طلبك. راجع الرسالة ثم أرسلها من حسابك.
                </p>
              </form>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="bg-charcoal p-7 text-ivory">
              <span className="text-[10px] tracking-[0.24em] text-clay">ماذا بعد؟</span>
              <ol className="mt-5 space-y-5">
                {[
                  'نراجع تفاصيل الطلب والصور.',
                  'نتواصل لتأكيد المعاينة والموعد.',
                  'نرسل عرض سعر مكتوباً بالبنود والمدة.',
                ].map((item, index) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-ivory/20 text-[10px] text-clay">
                      {index + 1}
                    </span>
                    <span className="text-[12.5px] leading-6 text-ivory/65">{item}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 border-t border-ivory/15 pt-5">
                <a
                  href={telLink}
                  className="flex items-center gap-3 text-[12px] text-ivory/70 transition-colors hover:text-ivory"
                  dir="ltr"
                >
                  <Phone className="size-4 text-bronze" />
                  {site.phoneDisplay}
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-3 text-[12px] text-ivory/70 transition-colors hover:text-ivory"
                >
                  <WhatsAppIcon className="size-4 text-bronze" />
                  واتساب مباشر
                </a>
              </div>
            </div>

            <div className="border border-line p-6">
              <div className="flex items-center gap-2 text-bronze">
                <ShieldCheck className="size-4" />
                <span className="text-[10px] tracking-[0.2em]">خصوصيتك</span>
              </div>
              <p className="mt-3 text-[12px] leading-7 text-smoke">
                تُستخدم بياناتك للتواصل بخصوص طلبك فقط. لا نشاركها مع أي طرف آخر، ولا نرسل رسائل تسويقية دون موافقتك.
              </p>
            </div>

            <div className="border border-line p-6">
              <p className="text-[10px] tracking-[0.2em] text-smoke">أوقات التواصل</p>
              <ul className="mt-3 space-y-2 text-[12px] text-charcoal/70">
                {site.hours.map((item) => (
                  <li key={item.day} className="flex items-center justify-between gap-4">
                    <span>{item.day}</span>
                    <span className="text-smoke">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-cream py-14">
        <div className="container-luxe flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Reveal>
            <p className="font-display text-lg text-charcoal">تفضّل الاتصال المباشر؟</p>
            <p className="mt-1 text-[12px] text-smoke">نجيب على استفساراتك خلال أوقات العمل.</p>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            <a
              href={telLink}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-charcoal/20 px-5 text-[12px] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
            >
              <Phone className="size-4" />
              اتصل بنا
            </a>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-charcoal px-5 text-[12px] text-ivory transition-colors hover:bg-ink"
            >
              صفحة التواصل
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

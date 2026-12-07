/**
 * بيانات الموقع القابلة للتخصيص.
 * استبدل الاسم والشعار والهاتف والبريد والعنوان بالبيانات الفعلية قبل النشر.
 * القيم الحالية نموذجية ومكتوبة بصيغة واضحة كي لا تُفهم على أنها بيانات حقيقية.
 */
export const site = {
  name: 'مِساحة',
  nameLatin: 'MISAHA',
  tagline: 'دهانات · ديكور · ترميم',
  legalName: 'استوديو مِساحة للدهانات والديكور',
  description:
    'استوديو متخصص في الدهانات والديكورات والترميم والتشطيبات في الرياض، ينفّذ مشاريع الفلل والمنازل والمساحات التجارية بعناية حرفية وإشراف مباشر.',
  url: 'https://misaha.example.com',
  locale: 'ar_SA',
  phoneDisplay: '+966 50 000 0000',
  phoneHref: '+966500000000',
  whatsapp: '966500000000',
  email: 'hello@misaha.example.com',
  address: {
    city: 'الرياض',
    region: 'منطقة الرياض',
    country: 'المملكة العربية السعودية',
    display: 'الرياض، المملكة العربية السعودية',
    street: '',
    postalCode: '',
  },
  geo: { lat: 24.7136, lng: 46.6753 },
  mapsEmbed: 'https://www.google.com/maps?q=Riyadh,Saudi+Arabia&z=11&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Riyadh%2C+Saudi+Arabia',
  hours: [
    { day: 'الأحد – الخميس', time: '٩:٠٠ ص – ٧:٠٠ م' },
    { day: 'السبت', time: '١٠:٠٠ ص – ٤:٠٠ م' },
    { day: 'الجمعة', time: 'مغلق' },
  ],
  social: {
    instagram: '',
    x: '',
    tiktok: '',
  },
  showDemoNotice: true,
  demoNotice: 'البيانات المعروضة نموذجية وقابلة للتخصيص قبل النشر.',
} as const;

export const navLinks = [
  { label: 'الرئيسية', to: '/' },
  { label: 'الخدمات', to: '/services' },
  { label: 'أعمالنا', to: '/projects' },
  { label: 'من نحن', to: '/about' },
  { label: 'تواصل معنا', to: '/contact' },
] as const;

export const whatsappLink = (message?: string) => {
  const text = message ?? `مرحباً ${site.name}، أرغب في الاستفسار عن خدماتكم.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
};

export const telLink = `tel:${site.phoneHref}`;
export const mailLink = `mailto:${site.email}`;

export const seoKeywords = [
  'شركة دهانات في الرياض',
  'معلم دهانات بالرياض',
  'شركة ديكورات بالرياض',
  'تركيب باركيه بالرياض',
  'شركة ترميم منازل بالرياض',
  'مقاول ترميم وتشطيبات الرياض',
  'دهانات داخلية وخارجية الرياض',
  'تشطيبات فلل الرياض',
];

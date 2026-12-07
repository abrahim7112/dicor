import { Seo } from '@/components/seo/Seo';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/shared/Marquee';
import { ServicesPreview } from '@/components/sections/ServicesPreview';
import { WhyUs } from '@/components/sections/WhyUs';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { BeforeAfterSection } from '@/components/sections/BeforeAfterSection';
import { Process } from '@/components/sections/Process';
import { Testimonials } from '@/components/sections/Testimonials';
import { CtaBand } from '@/components/shared/CtaBand';
import { services } from '@/data/services';
import { site } from '@/data/site';

export default function Home() {
  return (
    <>
      <Seo
        title={`${site.name} | شركة دهانات وديكورات وترميم في الرياض`}
        description="شركة دهانات وديكورات وترميم في الرياض: دهانات داخلية وخارجية، تركيب باركيه، تشطيبات وترميم فلل ومنازل بإشراف مباشر. اطلب معاينة وعرض سعر."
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
      <Hero />
      <Marquee />
      <ServicesPreview />
      <WhyUs />
      <FeaturedWork />
      <BeforeAfterSection />
      <Process />
      <Testimonials />
      <CtaBand />
    </>
  );
}

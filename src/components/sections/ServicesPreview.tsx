import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { services } from '@/data/services';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { StaggerGroup, StaggerItem } from '@/components/shared/Reveal';

export function ServicesPreview() {
  return (
    <section id="services" className="scroll-mt-24 bg-ivory py-20 sm:py-24 lg:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="ما نقدمه"
          title="خدمات متكاملة، برؤية واحدة."
          description="من أول طبقة تحضير إلى آخر تفصيل في التشطيب، نعمل على أن تبدو المساحة متناسقة من كل زاوية."
          action={
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 border-b border-charcoal/25 pb-2 text-[12px] tracking-[0.14em] text-charcoal transition-colors hover:border-charcoal"
            >
              جميع الخدمات
              <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            </Link>
          }
        />

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, index) => (
            <StaggerItem key={service.slug}>
              <ServiceCard service={service} index={index} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

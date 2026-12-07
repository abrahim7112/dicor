import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { Service } from '@/data/services';
import { SmartImage } from './SmartImage';
import { arabicDigits } from '@/lib/utils';

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link to={`/services/${service.slug}`} className="group block">
      <div className="image-zoom relative aspect-[4/5] bg-sand">
        <SmartImage
          name={service.image}
          alt={service.imageAlt}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.05]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="absolute end-5 top-5 font-display text-[11px] tracking-[0.2em] text-ivory/80">
          {arabicDigits(String(index + 1).padStart(2, '0'))}
        </span>
        <span className="absolute bottom-5 start-5 grid size-11 place-items-center rounded-full border border-ivory/40 bg-ink/20 text-ivory backdrop-blur-sm transition-all duration-500 group-hover:bg-ivory group-hover:text-charcoal">
          <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-0.5" />
        </span>
      </div>
      <div className="border-b border-line pb-6 pt-5">
        <h3 className="font-display text-xl font-normal text-charcoal transition-colors duration-300 group-hover:text-wood">
          {service.title}
        </h3>
        <p className="mt-2.5 text-[13.5px] leading-6 text-smoke">{service.short}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.16em] text-bronze">
          اكتشف الخدمة
          <ArrowLeft className="size-3.5 transition-transform duration-500 group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

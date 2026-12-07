import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import { testimonials } from '@/data/content';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Reveal } from '@/components/shared/Reveal';

export function Testimonials() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="overflow-hidden bg-sand py-20 sm:py-24 lg:py-28">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="آراء العملاء"
          title="تجربة تُحكى بعد التسليم."
          description="نماذج توضيحية لآراء قابلة للاستبدال بآراء العملاء الفعلية."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="الرأي السابق"
                onClick={() => swiperRef.current?.slidePrev()}
                className="grid size-11 place-items-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
              >
                <ArrowRight className="size-4" />
              </button>
              <button
                type="button"
                aria-label="الرأي التالي"
                onClick={() => swiperRef.current?.slideNext()}
                className="grid size-11 place-items-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
              >
                <ArrowLeft className="size-4" />
              </button>
            </div>
          }
        />

        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <Swiper
            modules={[Pagination]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            dir="rtl"
            slidesPerView={1}
            spaceBetween={28}
            loop
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
            pagination={{ clickable: true, el: '.testimonials-pagination' }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.quote} className="h-auto">
                <figure className="flex h-full min-h-[290px] flex-col justify-between border border-line bg-ivory p-7 sm:p-9">
                  <div>
                    <Quote className="size-7 text-bronze/50" strokeWidth={1.2} />
                    <blockquote className="mt-6 font-display text-[18px] font-light leading-[1.9] text-charcoal sm:text-xl">
                      {testimonial.quote}
                    </blockquote>
                  </div>
                  <figcaption className="mt-8 border-t border-line pt-5">
                    <p className="text-[12.5px] font-medium text-charcoal">{testimonial.role}</p>
                    <p className="mt-1 text-[10.5px] tracking-[0.16em] text-bronze">{testimonial.service}</p>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="testimonials-pagination mt-8 flex justify-center gap-2" />
        </Reveal>
      </div>
    </section>
  );
}

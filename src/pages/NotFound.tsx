import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Seo } from '@/components/seo/Seo';
import { LogoMark } from '@/components/shared/Logo';
import { site } from '@/data/site';

export default function NotFound() {
  return (
    <>
      <Seo
        title={`الصفحة غير موجودة | ${site.name}`}
        description="الصفحة التي تبحث عنها غير موجودة. يمكنك العودة إلى الرئيسية أو استعراض الخدمات."
        noindex
      />
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ivory pt-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 start-[-10rem] size-[34rem] rounded-full border border-line/60" />
          <div className="absolute -top-16 start-[-4rem] size-[22rem] rounded-full border border-line/40" />
        </div>
        <div className="container-luxe relative">
          <LogoMark className="size-12 text-bronze" />
          <p className="mt-8 text-[10px] tracking-[0.3em] text-bronze">خطأ 404</p>
          <h1 className="display-xl mt-4 max-w-3xl text-charcoal">هذه المساحة لم تُشطّب بعد.</h1>
          <p className="body-lg mt-6 max-w-lg">
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها. يمكنك العودة إلى الرئيسية، أو استعراض خدماتنا وأعمالنا.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-charcoal px-7 text-[13px] text-ivory transition-colors hover:bg-ink"
            >
              العودة إلى الرئيسية
              <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            </Link>
            <Link
              to="/services"
              className="inline-flex h-12 items-center rounded-full border border-charcoal/20 px-7 text-[13px] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
            >
              استعراض الخدمات
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { Seo } from '@/components/seo/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { ImageReveal } from '@/components/shared/ImageReveal';
import { SmartImage } from '@/components/shared/SmartImage';
import { ProjectCard } from '@/components/shared/ProjectCard';
import { Reveal } from '@/components/shared/Reveal';
import { CtaBand } from '@/components/shared/CtaBand';
import { getProject, projects } from '@/data/projects';
import { site } from '@/data/site';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) return <NotFound />;

  const related = projects.filter((item) => item.slug !== project.slug && item.category === project.category).slice(0, 3);
  const fallbackRelated = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const suggestions = related.length >= 2 ? related : fallbackRelated;

  return (
    <>
      <Seo
        title={`${project.title} | أعمال مِساحة في الرياض`}
        description={`${project.summary} — ${project.categoryLabel} في الرياض.`}
        image={`/images/${project.image}.webp`}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.title,
            description: project.summary,
            image: `${site.url}/images/${project.image}.webp`,
            url: `${site.url}/projects/${project.slug}`,
            about: project.categoryLabel,
            creator: { '@type': 'Organization', name: site.name, url: site.url },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: site.url },
              { '@type': 'ListItem', position: 2, name: 'الأعمال', item: `${site.url}/projects` },
              {
                '@type': 'ListItem',
                position: 3,
                name: project.title,
                item: `${site.url}/projects/${project.slug}`,
              },
            ],
          },
        ]}
      />

      <PageHeader
        eyebrow={`${project.categoryLabel} · ${project.style}`}
        title={project.title}
        description={project.summary}
        crumbs={[{ label: 'أعمالنا', to: '/projects' }, { label: project.title }]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-line px-3 py-1 text-[10px] tracking-[0.16em] text-smoke">
            نموذج توضيحي
          </span>
          <span className="text-[11px] text-smoke">الرياض · {project.space}</span>
        </div>
      </PageHeader>

      <section className="bg-ivory pb-14 sm:pb-16 lg:pb-20">
        <div className="container-luxe">
          <ImageReveal className="aspect-[16/10] w-full bg-sand sm:aspect-[21/9]">
            <SmartImage
              name={project.image}
              alt={project.imageAlt}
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
            <span className="eyebrow">عن المشروع</span>
            <div className="mt-6 space-y-5">
              {project.description.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.05}>
                  <p className="text-[14.5px] leading-8 text-smoke">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12">
              <span className="eyebrow">نطاق العمل</span>
              <div className="mt-6 grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {project.scope.map((item) => (
                  <div key={item} className="flex items-center gap-3 border-t border-line py-4 text-[13.5px] text-charcoal/75">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full border border-bronze/30 text-bronze">
                      <Check className="size-2.5" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <span className="eyebrow">صور المشروع</span>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.gallery.map((image, index) => (
                  <Reveal key={`${image.src}-${index}`} delay={index * 0.05} className={index === 0 ? 'sm:col-span-2' : ''}>
                    <div className="image-zoom aspect-[4/3] bg-sand">
                      <SmartImage
                        name={image.src}
                        alt={image.alt}
                        className="h-full w-full"
                        sizes={index === 0 ? '100vw' : '(max-width: 640px) 100vw, 50vw'}
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Link
              to="/projects"
              className="group mt-10 inline-flex items-center gap-3 border-b border-charcoal/25 pb-2 text-[12px] tracking-[0.14em] text-charcoal"
            >
              العودة إلى المعرض
              <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            </Link>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-line p-7">
              <p className="text-[10px] tracking-[0.22em] text-bronze">تفاصيل المشروع</p>
              <dl className="mt-5 space-y-4 text-[13px]">
                <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-smoke">التصنيف</dt>
                  <dd className="text-charcoal">{project.categoryLabel}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-smoke">نوع المساحة</dt>
                  <dd className="text-charcoal">{project.space}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-smoke">الطابع</dt>
                  <dd className="text-charcoal">{project.style}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-smoke">المدينة</dt>
                  <dd className="text-charcoal">{site.address.city}</dd>
                </div>
              </dl>
              <Link
                to={`/quote?service=${project.category}`}
                className="group mt-6 inline-flex h-12 w-full items-center justify-between rounded-full bg-charcoal px-5 text-[12.5px] text-ivory transition-colors hover:bg-ink"
              >
                اطلب مشروعاً مشابهاً
                <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-cream py-16 sm:py-20">
        <div className="container-luxe">
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="eyebrow">أعمال أخرى</span>
              <h2 className="display-md mt-4 text-charcoal">قد تعجبك أيضاً.</h2>
            </div>
            <Link to="/projects" className="hidden text-[11.5px] tracking-[0.14em] text-charcoal/60 transition-colors hover:text-charcoal sm:block">
              كل الأعمال
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((item) => (
              <ProjectCard key={item.slug} project={item} className="aspect-[4/3]" />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

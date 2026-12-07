import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Seo } from '@/components/seo/Seo';
import { PageHeader } from '@/components/shared/PageHeader';
import { ProjectCard } from '@/components/shared/ProjectCard';
import { CtaBand } from '@/components/shared/CtaBand';
import { projects, projectCategories } from '@/data/projects';
import { cn } from '@/lib/utils';
import { site } from '@/data/site';

const aspectClasses = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/3]'];

export default function Gallery() {
  const [category, setCategory] = useState<string>('all');
  const reduced = useReducedMotion();

  const filtered = useMemo(
    () => (category === 'all' ? projects : projects.filter((project) => project.category === category)),
    [category],
  );

  return (
    <>
      <Seo
        title="معرض الأعمال | دهانات وديكورات وترميم في الرياض"
        description="معرض أعمال دهانات وديكورات وباركيه وترميم في الرياض. تصفح النماذج حسب نوع الخدمة واستلهم تفاصيل مساحتك القادمة."
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'معرض أعمال مِساحة',
          url: `${site.url}/projects`,
          hasPart: projects.map((project) => ({
            '@type': 'CreativeWork',
            name: project.title,
            url: `${site.url}/projects/${project.slug}`,
          })),
        }}
      />
      <PageHeader
        eyebrow="المعرض"
        title="أعمال تترك أثراً هادئاً."
        description="مجموعة من النماذج التي توضح تعاملنا مع الضوء والمواد والتفاصيل. استخدم التصنيفات لاستعراض ما يهمك."
        crumbs={[{ label: 'أعمالنا' }]}
      />

      <section className="bg-ivory pb-20 sm:pb-24 lg:pb-28">
        <div className="container-luxe">
          <div className="sticky top-[76px] z-30 -mx-5 border-y border-line glass px-5 py-4 sm:-mx-8 sm:px-8 lg:top-[88px] lg:-mx-12 lg:px-12 xl:-mx-16 xl:px-16">
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="tablist" aria-label="تصنيفات الأعمال">
              {projectCategories.map((item) => {
                const count =
                  item.value === 'all'
                    ? projects.length
                    : projects.filter((project) => project.category === item.value).length;
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="tab"
                    aria-selected={category === item.value}
                    onClick={() => setCategory(item.value)}
                    className={cn(
                      'shrink-0 rounded-full border px-4 py-2 text-[11.5px] transition-colors duration-300',
                      category === item.value
                        ? 'border-charcoal bg-charcoal text-ivory'
                        : 'border-line text-charcoal/65 hover:border-charcoal/40 hover:text-charcoal',
                    )}
                  >
                    {item.label}
                    <span className={cn('ms-1.5 text-[9px]', category === item.value ? 'text-ivory/50' : 'text-smoke/45')}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <motion.div
                  layout
                  key={project.slug}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-5 break-inside-avoid"
                >
                  <ProjectCard
                    project={project}
                    className={cn('w-full', aspectClasses[index % aspectClasses.length])}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="mt-8 border-t border-line pt-5 text-[10.5px] text-smoke/70">
            النماذج المعروضة توضيحية لأسلوب التنفيذ، وتُستبدل بصور المشاريع الفعلية عند النشر.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="مشروعك القادم"
        title="هل تريد نتيجة مشابهة في مساحتك؟"
        description="أرسل صوراً للمكان ووصفاً مختصراً، وسنقترح الخدمة والخطوات والمدة التقديرية."
      />
    </>
  );
}

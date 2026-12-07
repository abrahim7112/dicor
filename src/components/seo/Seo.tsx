import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { seoKeywords, site } from '@/data/site';

type SeoProps = {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
};

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${site.url}/#business`,
  name: site.name,
  alternateName: site.nameLatin,
  legalName: site.legalName,
  description: site.description,
  url: site.url,
  telephone: site.phoneHref,
  email: site.email,
  image: `${site.url}/og-image.jpg`,
  logo: `${site.url}/favicon.svg`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: 'SA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  areaServed: {
    '@type': 'City',
    name: site.address.city,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '09:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '10:00',
      closes: '16:00',
    },
  ],
  knowsAbout: [
    'الدهانات الداخلية',
    'الدهانات الخارجية',
    'الديكورات',
    'تركيب الباركيه',
    'ترميم المنازل',
    'التشطيبات',
  ],
};

export function Seo({ title, description, image = '/og-image.jpg', type = 'website', noindex, schema }: SeoProps) {
  const { pathname } = useLocation();
  const canonical = `${site.url}${pathname === '/' ? '' : pathname}`;
  const fullImage = image.startsWith('http') ? image : `${site.url}${image}`;
  const schemas = [businessSchema, ...(Array.isArray(schema) ? schema : schema ? [schema] : [])];

  useEffect(() => {
    document.title = title;
    const descriptionTag = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', description);
    } else {
      const tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      tag.setAttribute('content', description);
      document.head.appendChild(tag);
    }
  }, [title, description]);

  return (
    <Helmet>
      <html lang="ar" dir="rtl" />
      <meta name="description" content={description} />
      <meta name="keywords" content={seoKeywords.join('، ')} />
      <meta name="author" content={site.legalName} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={site.locale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${site.name} — ${site.tagline}`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />

      {schemas.map((item, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}

import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, Calendar } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { TRAVEL_ARTICLES } from '../data/articles';
import { COMPANY_INFO } from '../data/packages';
import { Language, TourPackage } from '../types';
import { getOptimizedCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';

interface ArticleDetailPageProps {
  currentLanguage: Language;
  packages: TourPackage[];
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  currentLanguage,
  packages,
}) => {
  const { id } = useParams<{ id: string }>();
  const isId = currentLanguage === 'id';

  const article = TRAVEL_ARTICLES.find((a) => a.id === id) || TRAVEL_ARTICLES[0];
  const relatedPackage = packages.find((p) => p.id === article.relatedPackageId) || packages[0];
  const otherArticles = TRAVEL_ARTICLES.filter((a) => a.id !== article.id);

  const pageTitle = isId ? article.title : article.titleEn;
  const pageDescription = isId ? article.metaDescription : article.metaDescriptionEn;

  // Sync document SEO metadata & Schema.org BlogPosting JSON-LD dynamically
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${pageTitle} | BaliBestTour`;

    const metaDescEl = document.querySelector('meta[name="description"]');
    const previousDesc = metaDescEl?.getAttribute('content') || '';
    if (metaDescEl) {
      metaDescEl.setAttribute('content', pageDescription);
    }

    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) {
      ogTitleEl.setAttribute('content', pageTitle);
    }

    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) {
      ogDescEl.setAttribute('content', pageDescription);
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonicalEl?.getAttribute('href') || '';
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://gedebalitrip.com/artikel/${article.id}`);
    }

    const scriptId = 'article-structured-data';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: pageTitle,
      description: pageDescription,
      image: article.coverImage,
      author: {
        '@type': 'Person',
        name: article.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'BaliBestTour',
        logo: {
          '@type': 'ImageObject',
          url: COMPANY_INFO.logoUrl,
        },
      },
      datePublished: '2026-11-22',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://gedebalitrip.com/artikel/${article.id}`,
      },
      keywords: article.seoKeywords.join(', '),
    });

    return () => {
      document.title = previousTitle;
      if (metaDescEl && previousDesc) metaDescEl.setAttribute('content', previousDesc);
      if (canonicalEl && previousCanonical) canonicalEl.setAttribute('href', previousCanonical);
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
    };
  }, [article, pageTitle, pageDescription]);

  return (
    <div className="w-full bg-white">
      <PageHeaderBanner
        currentLanguage={currentLanguage}
        title={isId ? article.category : article.categoryEn}
        titleEn={article.categoryEn}
        breadcrumb={isId ? 'Panduan Wisata' : 'Travel Guide'}
        breadcrumbEn="Travel Guide"
        backgroundImage={article.coverImage}
        packages={packages}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/artikel"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-600 hover:text-amber-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isId ? 'Kembali ke Semua Artikel' : 'Back to All Travel Guides'}</span>
          </Link>
        </div>

        {/* Editorial Article Header */}
        <header className="mb-8 pb-8 border-b border-neutral-200">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-4">
            <span className="text-amber-700">{isId ? article.category : article.categoryEn}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{isId ? article.readTime : article.readTimeEn}</span>
            <span aria-hidden="true">·</span>
            <span>{article.author}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-neutral-900 tracking-tight leading-[1.2] text-balance">
            {pageTitle}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
            {isId ? article.excerpt : article.excerptEn}
          </p>
        </header>

        {/* Featured Editorial Photo */}
        <figure className="mb-10">
          <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-neutral-100 aspect-16/9 shadow-sm">
            <img
              src={getOptimizedCloudinaryUrl(article.coverImage, { width: 1200 })}
              srcSet={getCloudinarySrcSet(article.coverImage, [480, 768, 1200])}
              sizes="(max-width: 768px) 100vw, 896px"
              alt={article.coverAlt}
              width="1200"
              height="675"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs sm:text-sm text-neutral-500 italic">
            {isId ? article.coverCaption : article.coverCaptionEn}
          </figcaption>
        </figure>

        {/* Long-form Article Body */}
        <div className="max-w-3xl mx-auto space-y-10">
          {article.sections.map((section, sectionIdx) => {
            const heading = isId ? section.heading : section.headingEn;
            const paragraphs = isId ? section.paragraphs : section.paragraphsEn;
            const tips = isId ? section.tips : section.tipsEn;

            return (
              <section key={sectionIdx} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                  {heading}
                </h2>

                {paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-neutral-700 text-base sm:text-[17px] leading-[1.78] ${
                      sectionIdx === 0 && pIdx === 0
                        ? 'first-letter:text-5xl first-letter:font-serif-italic first-letter:font-bold first-letter:text-neutral-900 first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}

                {tips && tips.length > 0 && (
                  <div className="mt-5 p-5 sm:p-6 rounded-2xl bg-neutral-50 border border-neutral-200">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-amber-700 mb-3">
                      {isId ? 'Tips Praktis Driver Lokal' : 'Local Driver Tips'}
                    </h3>
                    <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed list-disc pl-5">
                      {tips.map((tip, tIdx) => (
                        <li key={tIdx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            );
          })}

          {/* Internal Conversion CTA Card linking to Tour Package */}
          {relatedPackage && (
            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-neutral-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-lg">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 block">
                  {isId ? 'Rekomendasi Paket Terkait' : 'Recommended Private Tour'}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {isId ? relatedPackage.title : relatedPackage.titleEn}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {isId ? relatedPackage.description : relatedPackage.descriptionEn}
                </p>
                <div className="text-sm font-bold text-amber-400 pt-1 tabular-nums">
                  {relatedPackage.priceFormatted}{' '}
                  <span className="text-neutral-400 font-normal">
                    {isId ? relatedPackage.priceNote : relatedPackage.priceNoteEn}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 shrink-0">
                <Link
                  to={`/paket/${relatedPackage.id}`}
                  className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{isId ? 'Lihat Detail & Jadwal' : 'View Package & Book'}</span>
                </Link>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                    `Hello BaliBestTour, I just read "${pageTitle}" and would like to ask about private tours in Bali.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>{isId ? 'Tanya via WhatsApp' : 'Ask via WhatsApp'}</span>
                </a>
              </div>
            </div>
          )}

          {/* Related Articles */}
          {otherArticles.length > 0 && (
            <div className="pt-12 border-t border-neutral-200">
              <h3 className="text-xl font-bold text-neutral-900 mb-6">
                {isId ? 'Panduan Wisata Bali Lainnya' : 'More Bali Travel Guides'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherArticles.map((other) => (
                  <Link
                    key={other.id}
                    to={`/artikel/${other.id}`}
                    className="group p-5 rounded-2xl border border-neutral-200 hover:border-amber-500 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs text-neutral-500 mb-2">
                        <span className="text-amber-700 font-semibold">
                          {isId ? other.category : other.categoryEn}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{isId ? other.readTime : other.readTimeEn}</span>
                      </div>
                      <h4 className="text-base font-bold text-neutral-900 group-hover:text-amber-600 transition-colors leading-snug">
                        {isId ? other.title : other.titleEn}
                      </h4>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-neutral-700 group-hover:text-amber-600">
                      <span>{isId ? 'Baca Artikel' : 'Read Article'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { TRAVEL_ARTICLES } from '../data/articles';
import { Language } from '../types';
import { getOptimizedCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';

interface ArticlesSectionProps {
  currentLanguage: Language;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ currentLanguage }) => {
  const isId = currentLanguage === 'id';

  return (
    <section
      id="travel-articles-section"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto border-t border-neutral-100"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-700 mb-3">
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isId ? 'Panduan & Inspirasi Wisata' : 'Bali Travel Journal'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight text-balance">
            {isId ? (
              <>
                Tips & Panduan Liburan ke{' '}
                <span className="font-serif-italic font-normal text-neutral-600 italic">Bali</span>
              </>
            ) : (
              <>
                Essential Travel Guides for{' '}
                <span className="font-serif-italic font-normal text-neutral-600 italic">Bali</span>
              </>
            )}
          </h2>
          <p className="mt-2.5 text-neutral-600 text-sm sm:text-base leading-relaxed">
            {isId
              ? 'Artikel rute terbaik, estimasi biaya transportasi, dan tips lokal agar perjalanan Anda lebih hemat waktu dan berkesan.'
              : 'Curated local routes, honest transport comparisons, and seasonal planning tips to help you explore Bali stress-free.'}
          </p>
        </div>

        <Link
          to="/artikel"
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-amber-600 transition-colors whitespace-nowrap shrink-0 group"
        >
          <span>{isId ? 'Lihat Semua Artikel' : 'Read All Guides'}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* 3-Column Editorial Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {TRAVEL_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="group bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <Link
                to={`/artikel/${article.id}`}
                className="block relative aspect-4/3 w-full overflow-hidden bg-neutral-100"
              >
                <img
                  src={getOptimizedCloudinaryUrl(article.coverImage, { width: 640 })}
                  srcSet={getCloudinarySrcSet(article.coverImage, [360, 480, 640])}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  alt={article.coverAlt}
                  width="640"
                  height="480"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="p-6">
                {/* Unboxed clean typographic metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 font-medium mb-3">
                  <span className="text-amber-700 font-semibold">
                    {isId ? article.category : article.categoryEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{isId ? article.readTime : article.readTimeEn}</span>
                </div>

                <Link to={`/artikel/${article.id}`} className="block">
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 group-hover:text-amber-600 transition-colors leading-snug line-clamp-2 text-balance">
                    {isId ? article.title : article.titleEn}
                  </h3>
                </Link>

                <p className="mt-3 text-sm text-neutral-600 leading-relaxed line-clamp-3">
                  {isId ? article.excerpt : article.excerptEn}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t border-neutral-100 flex items-center justify-between">
              <span className="text-xs text-neutral-500">{article.author}</span>
              <Link
                to={`/artikel/${article.id}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-neutral-900 hover:text-amber-600 transition-colors"
              >
                <span>{isId ? 'Baca Selengkapnya' : 'Read Article'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

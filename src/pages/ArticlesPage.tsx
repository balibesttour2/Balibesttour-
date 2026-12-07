import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { TRAVEL_ARTICLES } from '../data/articles';
import { Language, TourPackage } from '../types';
import { getOptimizedCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';

interface ArticlesPageProps {
  currentLanguage: Language;
  packages: TourPackage[];
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({
  currentLanguage,
  packages,
}) => {
  const isId = currentLanguage === 'id';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    document.title = isId
      ? 'Artikel & Panduan Wisata Bali | BaliBestTour'
      : 'Bali Travel Guide & Tips | BaliBestTour';
  }, [isId]);

  const categories = [
    { id: 'all', labelId: 'Semua Panduan', labelEn: 'All Guides' },
    { id: 'Ubud Guide', labelId: 'Destinasi Ubud', labelEn: 'Ubud Guide' },
    { id: 'Transport Guide', labelId: 'Tips Transportasi', labelEn: 'Transport Guide' },
    { id: 'Itinerary & Seasons', labelId: 'Rencana Perjalanan', labelEn: 'Itinerary & Seasons' },
  ];

  const filteredArticles =
    selectedCategory === 'all'
      ? TRAVEL_ARTICLES
      : TRAVEL_ARTICLES.filter((article) => article.categoryEn === selectedCategory);

  return (
    <div className="w-full">
      <PageHeaderBanner
        currentLanguage={currentLanguage}
        title={isId ? 'Panduan Wisata Bali' : 'Bali Travel Guide'}
        titleEn="Bali Travel Guide"
        breadcrumb={isId ? 'Artikel & Tips' : 'Travel Guide'}
        breadcrumbEn="Travel Guide"
        backgroundImage="https://res.cloudinary.com/di6ziqvtp/image/upload/v1787397434/c67903ef-d494-4a2d-8614-e2e2964fc934.png"
        packages={packages}
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto">
        {/* Intro & Category Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-neutral-200">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
              {isId
                ? 'Inspirasi & Rute Terbaik di Pulau Dewata'
                : 'Local Insights for Your Bali Vacation'}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed">
              {isId
                ? 'Disusun langsung oleh tim driver lokal berpengalaman untuk membantu Anda merencanakan liburan yang lancar dan efisien.'
                : 'Written by our local Balinese drivers to help you plan smarter routes, save travel time, and uncover authentic spots.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100 rounded-xl self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {isId ? cat.labelId : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {filteredArticles.map((article) => (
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
                    <h3 className="text-lg sm:text-xl font-bold text-neutral-900 group-hover:text-amber-600 transition-colors leading-snug text-balance">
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
                  <span>{isId ? 'Baca Artikel' : 'Read Article'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

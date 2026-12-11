import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { Language, TourPackage } from '../types';
import { CARS } from '../data/cars';
import { COMPANY_INFO } from '../data/packages';
import { getOptimizedCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';
import { formatPackagePrice } from '../utils/price';
import {
  Star,
  Clock,
  CheckCircle2,
  Search,
  Sparkles,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  Car,
} from 'lucide-react';

interface PackagesPageProps {
  currentLanguage: Language;
  packages: TourPackage[];
  onSelectPackage?: (pkg: TourPackage) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({
  currentLanguage,
  packages,
}) => {
  const isId = currentLanguage === 'id';
  const [activeCategory, setActiveCategory] = useState<'all' | 'tour' | 'nusa-penida' | 'honeymoon' | 'activity'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      if (activeCategory === 'tour' && (pkg.isHoneymoon || pkg.isNusaPenida || pkg.isActivity)) return false;
      if (activeCategory === 'nusa-penida' && !pkg.isNusaPenida) return false;
      if (activeCategory === 'honeymoon' && !pkg.isHoneymoon) return false;
      if (activeCategory === 'activity' && !pkg.isActivity) return false;
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase();
      const matchTitle = pkg.title.toLowerCase().includes(query) || pkg.titleEn.toLowerCase().includes(query);
      const matchDest = pkg.destinations.some((d) => d.toLowerCase().includes(query));
      const matchDesc = pkg.description.toLowerCase().includes(query) || pkg.descriptionEn.toLowerCase().includes(query);
      return matchTitle || matchDest || matchDesc;
    });
  }, [packages, searchQuery, activeCategory]);

  return (
    <div className="w-full">
      {/* Short Scenic Bali Header Banner */}
      <PageHeaderBanner
        currentLanguage={currentLanguage}
        title={isId ? 'Paket Tour' : 'Tour Packages'}
        titleEn="Tour Packages"
        breadcrumb={isId ? 'Paket Tour' : 'Tour Packages'}
        breadcrumbEn="Tour Packages"
        backgroundImage="https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767969/558720c6-5250-4840-877f-7baab5c6d63a.png"
        packages={packages}
      />

      <section className="pt-10 sm:pt-14 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto">
        {/* Category Filter Tabs & Search Input Box */}
        <div className="max-w-3xl mx-auto flex flex-col gap-4 mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {isId ? 'Semua Paket' : 'All Packages'}
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('tour')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'tour'
                  ? 'bg-amber-500 text-neutral-950 shadow-sm'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {isId ? 'Private Day Tour' : 'Private Day Tours'}
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('nusa-penida')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'nusa-penida'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              Nusa Penida
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('honeymoon')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'honeymoon'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {isId ? 'Paket Honeymoon (3 Hari)' : 'Honeymoon Packages (3 Days)'}
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('activity')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'activity'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {isId ? 'Activity' : 'Activity'}
            </button>
          </div>

          <div className="relative flex-1">
            <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isId ? 'Cari destinasi...' : 'Search destinations...'}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-neutral-300 text-neutral-900 placeholder-neutral-400 text-xs sm:text-sm focus:outline-hidden focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 shadow-xs"
            />
          </div>
        </div>

        {/* Packages Listing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              id={`pkg-card-${pkg.id}`}
              className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link to={`/paket/${pkg.id}`} className="block relative h-48 sm:h-52 w-full overflow-hidden bg-neutral-100 group">
                  <img
                    src={getOptimizedCloudinaryUrl(pkg.image, { width: 600 })}
                    srcSet={pkg.image.includes('res.cloudinary.com') ? getCloudinarySrcSet(pkg.image, [360, 480, 640]) : undefined}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    alt={pkg.title}
                    width="400"
                    height="225"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-neutral-950 shadow-md">
                      {pkg.tag}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white px-2.5 py-0.5 rounded-full text-[11px] font-semibold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{pkg.rating}</span>
                  </div>
                </Link>

                <div className="p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500 font-semibold mb-2">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{isId ? pkg.duration : pkg.durationEn}</span>
                  </div>
                  <Link to={`/paket/${pkg.id}`} className="block group">
                    <h4 className="text-base sm:text-lg font-bold text-neutral-900 group-hover:text-amber-600 transition-colors leading-snug line-clamp-2 mb-2">
                      {isId ? pkg.title : pkg.titleEn}
                    </h4>
                  </Link>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-3.5 line-clamp-2">
                    {isId ? pkg.description : pkg.descriptionEn}
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {pkg.isNusaPenida
                        ? (isId ? 'FastBoat PP, Lunch & Air Mineral' : 'Return FastBoat, Lunch & Mineral Water')
                        : pkg.isActivity
                          ? (isId ? 'Peralatan Safety, Guide & Air Mineral' : 'Safety Gear, Guide & Mineral Water')
                          : (isId ? 'Termasuk AC, BBM & Air Mineral' : 'Includes AC Car, Fuel & Mineral Water')}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 pt-3 border-t border-neutral-100 bg-neutral-50/60 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold text-neutral-500 block">
                    {pkg.isHoneymoon
                      ? (isId ? 'Harga Couple' : 'Couple Rate')
                      : pkg.isNusaPenida
                        ? 'All-In FastBoat'
                        : pkg.isActivity
                          ? (isId ? 'Harga Activity' : 'Bali Activity')
                          : pkg.allInPrice
                            ? (isId ? 'Harga 1 • Mobil Saja' : 'Option 1 • Car Only')
                            : (isId ? 'Harga Private' : 'Private Rate')}
                  </span>
                  <div className="text-base sm:text-lg font-extrabold text-neutral-900 leading-tight">
                    {formatPackagePrice(pkg, currentLanguage)}{' '}
                    {!pkg.priceOnRequest && (
                      <span className="text-[10px] text-neutral-500 font-normal">
                        {isId ? pkg.priceUnit || '/ car' : pkg.priceUnitEn || '/ car'}
                      </span>
                    )}
                  </div>
                  {pkg.allInPrice && (
                    <div className="mt-1 inline-flex items-center text-[10px] sm:text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                      {isId
                        ? `Include Ticket: USD $${pkg.allInPrice} (min. 2 org)`
                        : `Include Ticket: USD $${pkg.allInPrice} (min. 2 pax)`}
                    </div>
                  )}
                </div>
                <Link
                  to={`/paket/${pkg.id}`}
                  className="bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-1.5 group cursor-pointer shrink-0"
                >
                  <span>{isId ? 'Detail & Pesan' : 'Book Tour'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Footer / CTA remains... */}
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { TourPackage, Language } from '../types';
import { Star, Clock, ArrowRight, Heart, CheckCircle2, Droplets, CalendarDays } from 'lucide-react';
import { getOptimizedCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';

interface HoneymoonSectionProps {
  packages: TourPackage[];
  currentLanguage: Language;
  showAllLink?: boolean;
}

export const HoneymoonSection: React.FC<HoneymoonSectionProps> = ({
  packages,
  currentLanguage,
  showAllLink = true,
}) => {
  const isId = currentLanguage === 'id';
  const honeymoonPackages = packages.filter((p) => p.isHoneymoon);

  if (honeymoonPackages.length === 0) return null;

  return (
    <section
      id="honeymoon-section"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto bg-gradient-to-b from-amber-50/40 via-white to-white rounded-[32px]"
    >
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100 text-rose-900 text-xs sm:text-sm font-semibold mb-3">
          <Heart className="w-4 h-4 text-rose-600 fill-rose-500" />
          <span>{isId ? 'Paket Honeymoon Bali 3 Hari' : '3-Day Bali Honeymoon Packages'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
          {isId
            ? 'Pilihan Paket Honeymoon 3 Hari di Bali'
            : 'Romantic 3-Day Bali Honeymoon Options'}
        </h2>
        <p className="mt-2.5 text-neutral-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          {isId
            ? 'Tiga pilihan itinerary privat 3 hari khusus untuk pasangan (2 orang). Sudah termasuk mobil AC privat, driver, BBM, antar-jemput hotel, dan air mineral.'
            : 'Three curated 3-day private honeymoon itineraries for couples (2 persons). Every option includes a private AC car, driver, fuel, hotel transfers, and mineral water.'}
        </p>
      </div>

      {/* 3-Column Grid for Option 1, Option 2, Option 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
        {honeymoonPackages.map((pkg, idx) => (
          <div
            key={pkg.id}
            id={`honeymoon-card-${pkg.id}`}
            className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Cover Image */}
              <Link to={`/paket/${pkg.id}`} className="block relative h-52 sm:h-56 w-full overflow-hidden bg-neutral-100">
                <img
                  src={getOptimizedCloudinaryUrl(pkg.image, { width: 720 })}
                  srcSet={getCloudinarySrcSet(pkg.image, [360, 480, 720])}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  alt={isId ? pkg.title : pkg.titleEn}
                  width="480"
                  height="240"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-neutral-950 shadow-md">
                    {`Option ${idx + 1} • 3 Days`}
                  </span>
                </div>
                <div className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-xs text-white px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 shadow-md">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{pkg.rating}</span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 mb-0.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{isId ? pkg.duration : pkg.durationEn}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight leading-snug">
                    {isId ? pkg.title : pkg.titleEn}
                  </h3>
                </div>
              </Link>

              {/* Day-by-Day Itinerary Preview */}
              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {isId ? pkg.description : pkg.descriptionEn}
                </p>

                {pkg.dayByDay && (
                  <div className="space-y-2.5">
                    {pkg.dayByDay.map((d, dIdx) => (
                      <div
                        key={dIdx}
                        className="p-3 rounded-2xl bg-neutral-50 border border-neutral-200/70"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 mb-1.5">
                          <CalendarDays className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>
                            {isId ? d.day : d.dayEn} — {isId ? d.title : d.titleEn}
                          </span>
                        </div>
                        <ul className="space-y-1 text-xs text-neutral-700">
                          {d.spots.map((spot, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-1.5">
                              <span className="text-amber-600 font-bold leading-tight">•</span>
                              <span className="leading-snug">{spot}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Condition & Inclusions (Always includes Mineral Water) */}
                <div className="pt-3 border-t border-neutral-100 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {isId
                        ? 'Private mobil AC, driver & BBM (3 hari)'
                        : 'Private AC car, driver & fuel (3 days)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-semibold">
                    <Droplets className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>{isId ? 'Termasuk air mineral (Mineral water)' : 'Mineral water included'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Price & Action Footer */}
            <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3.5 border-t border-neutral-100 flex items-center justify-between gap-3 bg-neutral-50/60">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 block">
                  {isId ? 'Harga Paket' : 'Package Rate'}
                </span>
                <div className="text-lg sm:text-xl font-extrabold text-neutral-900 leading-tight">
                  USD ${pkg.price}{' '}
                  <span className="text-xs text-neutral-600 font-medium">
                    {isId ? pkg.priceUnit || pkg.priceNote : pkg.priceUnitEn || pkg.priceNoteEn}
                  </span>
                </div>
              </div>

              <Link
                to={`/paket/${pkg.id}`}
                className="cursor-pointer inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md shrink-0"
              >
                <span>{isId ? 'Detail & Pesan' : 'View & Book'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {showAllLink && (
        <div className="mt-10 text-center">
          <Link
            to="/paket-honeymoon"
            id="btn-lihat-paket-honeymoon"
            className="inline-flex items-center gap-2.5 bg-neutral-900 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            <span>{isId ? 'Lihat Detail Halaman Paket Honeymoon' : 'Explore Full Honeymoon Page'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </section>
  );
};

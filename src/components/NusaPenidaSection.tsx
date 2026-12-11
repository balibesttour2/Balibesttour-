import React from 'react';
import { Link } from 'react-router-dom';
import { TourPackage, Language } from '../types';
import { Star, Clock, ArrowRight, Compass, CheckCircle2, Droplets, Ship } from 'lucide-react';
import { getOptimizedCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';
import { formatPackagePrice } from '../utils/price';

interface NusaPenidaSectionProps {
  packages: TourPackage[];
  currentLanguage: Language;
  showAllLink?: boolean;
}

export const NusaPenidaSection: React.FC<NusaPenidaSectionProps> = ({
  packages,
  currentLanguage,
  showAllLink = true,
}) => {
  const isId = currentLanguage === 'id';
  const nusaPenidaPackages = packages.filter((p) => p.isNusaPenida);

  if (nusaPenidaPackages.length === 0) return null;

  return (
    <section
      id="nusa-penida-section"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto"
    >
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-900 text-xs sm:text-sm font-semibold mb-3">
          <Ship className="w-4 h-4 text-sky-600" />
          <span>{isId ? 'Paket Tour Nusa Penida' : 'Nusa Penida Island Tour Packages'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
          {isId
            ? 'Jelajahi Surga Nusa Penida — West, East, Mix & Snorkeling'
            : 'Explore Nusa Penida — West, East, Mix & Snorkeling'}
        </h2>
        <p className="mt-2.5 text-neutral-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          {isId
            ? 'Termasuk antar-jemput hotel Bali, tiket FastBoat PP, mobil AC privat + driver, makan siang restoran, tiket masuk, retribusi, asuransi, dan air mineral.'
            : 'Includes Bali hotel transfers, return FastBoat tickets, private AC car + driver, restaurant lunch, entrance & retribution tickets, insurance, and mineral water.'}
        </p>
      </div>

      {/* Packages Grid (3 cols on lg, wraps 2nd row cleanly for 5 items) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        {nusaPenidaPackages.map((pkg) => (
          <div
            key={pkg.id}
            id={`nusa-penida-card-${pkg.id}`}
            className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Cover Image */}
              <Link to={`/paket/${pkg.id}`} className="block relative h-52 sm:h-56 w-full overflow-hidden bg-neutral-100">
                <img
                  src={getOptimizedCloudinaryUrl(pkg.image, { width: 720 })}
                  srcSet={pkg.image.includes('res.cloudinary.com') ? getCloudinarySrcSet(pkg.image, [360, 480, 720]) : undefined}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  alt={isId ? pkg.title : pkg.titleEn}
                  width="480"
                  height="240"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-neutral-950 shadow-md">
                    {pkg.tag}
                  </span>
                </div>
                <div className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-xs text-white px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 shadow-md">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{pkg.rating}</span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-300 mb-0.5">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{isId ? pkg.duration : pkg.durationEn}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight leading-snug">
                    {isId ? pkg.title : pkg.titleEn}
                  </h3>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-2">
                  {isId ? pkg.description : pkg.descriptionEn}
                </p>

                {/* Island Points */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                    <Compass className="w-3.5 h-3.5 text-sky-600" />
                    <span>{isId ? 'Destinasi & Aktivitas' : 'Tour Points'}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pkg.destinations.map((dest, dIdx) => (
                      <span
                        key={dIdx}
                        className="text-[11px] font-medium bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-lg border border-neutral-200/60"
                      >
                        {dest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Inclusions Highlights */}
                <div className="pt-3 border-t border-neutral-100 space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{isId ? 'Return FastBoat, Private Car, Lunch & Tickets' : 'Return FastBoat, Private Car, Lunch & Tickets'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                    <Droplets className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>{isId ? 'Termasuk air mineral (Mineral water)' : 'Mineral water included'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Price & Button */}
            <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3.5 border-t border-neutral-100 flex items-center justify-between gap-3 bg-neutral-50/60">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 block">
                  {isId ? 'Harga Paket' : 'All-In Rate'}
                </span>
                <div className="text-lg sm:text-xl font-extrabold text-neutral-900 leading-tight">
                  {formatPackagePrice(pkg, currentLanguage)}{' '}
                  {!pkg.priceOnRequest && (
                    <span className="text-xs text-neutral-600 font-medium">
                      {isId ? pkg.priceUnit || '/ pax' : pkg.priceUnitEn || '/ pax'}
                    </span>
                  )}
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
            to="/paket-nusa-penida"
            id="btn-lihat-paket-nusa-penida"
            className="inline-flex items-center gap-2.5 bg-neutral-900 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Ship className="w-4 h-4 text-sky-400" />
            <span>{isId ? 'Lihat Halaman Paket Nusa Penida' : 'Explore Full Nusa Penida Page'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </section>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { TourPackage, Language } from '../types';
import { Star, Clock, ArrowRight, Compass, CheckCircle2, Droplets, Flame } from 'lucide-react';
import { getOptimizedCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';
import { formatPackagePrice } from '../utils/price';

interface ActivitySectionProps {
  packages: TourPackage[];
  currentLanguage: Language;
  showAllLink?: boolean;
}

export const ActivitySection: React.FC<ActivitySectionProps> = ({
  packages,
  currentLanguage,
  showAllLink = true,
}) => {
  const isId = currentLanguage === 'id';
  const activityPackages = packages.filter((p) => p.isActivity);

  if (activityPackages.length === 0) return null;

  return (
    <section
      id="activity-section"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto"
    >
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-semibold mb-3">
          <Flame className="w-4 h-4 text-emerald-600" />
          <span>{isId ? 'Aktivitas & Petualangan Bali' : 'Bali Adventure & Activities'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
          {isId
            ? 'Aktivitas Seru di Bali — ATV, Rafting, Watersport & Swing'
            : 'Top Bali Activities — ATV, Rafting, Watersport & Swing'}
        </h2>
        <p className="mt-2.5 text-neutral-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          {isId
            ? 'Lengkapi liburan Anda dengan aktivitas petualangan terbaik di Ubud dan Tanjung Benoa. Lengkap dengan perlengkapan keselamatan, pemandu, asuransi, dan air mineral.'
            : 'Elevate your Bali holiday with top-rated adventures in Ubud and Tanjung Benoa—complete with certified safety gear, guides, insurance, and mineral water.'}
        </p>
      </div>

      {/* 4-Column Activity Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {activityPackages.map((pkg) => (
          <div
            key={pkg.id}
            id={`activity-card-${pkg.id}`}
            className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Cover Image */}
              <Link to={`/paket/${pkg.id}`} className="block relative h-48 sm:h-52 w-full overflow-hidden bg-neutral-100">
                <img
                  src={getOptimizedCloudinaryUrl(pkg.image, { width: 640 })}
                  srcSet={pkg.image.includes('res.cloudinary.com') ? getCloudinarySrcSet(pkg.image, [360, 480, 640]) : undefined}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  alt={isId ? pkg.title : pkg.titleEn}
                  width="400"
                  height="225"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-neutral-950 shadow-md">
                    {pkg.tag}
                  </span>
                </div>
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white px-2.5 py-0.5 rounded-full text-[11px] font-semibold flex items-center gap-1 shadow-md">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{pkg.rating}</span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 mb-0.5">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{isId ? pkg.duration : pkg.durationEn}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold tracking-tight leading-snug line-clamp-2">
                    {isId ? pkg.title : pkg.titleEn}
                  </h3>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-4 sm:p-5 space-y-3.5">
                <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                  {isId ? pkg.description : pkg.descriptionEn}
                </p>

                {/* Activity Highlights */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                    <Compass className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isId ? 'Highlights Aktivitas' : 'Activity Highlights'}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {pkg.destinations.slice(0, 3).map((dest, dIdx) => (
                      <span
                        key={dIdx}
                        className="text-[11px] font-medium bg-neutral-100 text-neutral-800 px-2 py-0.5 rounded-lg border border-neutral-200/60"
                      >
                        {dest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Inclusions Highlights */}
                <div className="pt-2.5 border-t border-neutral-100 space-y-1 text-[11px]">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{isId ? 'Perlengkapan Safety, Guide & Asuransi' : 'Safety Gear, Guide & Insurance'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                    <Droplets className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>{isId ? 'Termasuk air mineral (Mineral water)' : 'Mineral water included'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Price & Button */}
            <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2 bg-neutral-50/60">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 block">
                  {isId ? 'Harga Activity' : 'Activity Rate'}
                </span>
                <div className="text-base sm:text-lg font-extrabold text-neutral-900 leading-tight">
                  {formatPackagePrice(pkg, currentLanguage)}
                </div>
              </div>

              <Link
                to={`/paket/${pkg.id}`}
                className="cursor-pointer inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md shrink-0"
              >
                <span>{isId ? 'Detail & Pesan' : 'View & Book'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {showAllLink && (
        <div className="mt-10 text-center">
          <Link
            to="/paket-activity"
            id="btn-lihat-paket-activity"
            className="inline-flex items-center gap-2.5 bg-neutral-900 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Flame className="w-4 h-4 text-emerald-400" />
            <span>{isId ? 'Lihat Halaman Paket Activity' : 'Explore Full Bali Activity Page'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </section>
  );
};

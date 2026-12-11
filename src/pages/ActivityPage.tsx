import React from 'react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ActivitySection } from '../components/ActivitySection';
import { Language, TourPackage } from '../types';
import { COMPANY_INFO } from '../data/packages';
import { MessageCircle, ShieldCheck, Droplets, Flame, Car } from 'lucide-react';

interface ActivityPageProps {
  currentLanguage: Language;
  packages: TourPackage[];
}

export const ActivityPage: React.FC<ActivityPageProps> = ({
  currentLanguage,
  packages,
}) => {
  const isId = currentLanguage === 'id';

  const whatsappInquiry = encodeURIComponent(
    isId
      ? 'Halo BaliBestTour, saya tertarik dengan Paket Activity di Bali (ATV Ubud / Ayung Rafting / Tanjung Benoa Watersport / Bali Swing). Mohon info harga dan jadwal terbaik.'
      : 'Hello BaliBestTour, I would like to inquire about Bali Activity packages (ATV Ubud / Ayung Rafting / Tanjung Benoa Watersport / Bali Swing). Please share best rates and availability.'
  );

  return (
    <div className="w-full">
      <PageHeaderBanner
        currentLanguage={currentLanguage}
        title={isId ? 'Paket Activity Bali' : 'Bali Activity Packages'}
        titleEn="Bali Activity Packages"
        breadcrumb={isId ? 'Paket Activity' : 'Bali Activities'}
        breadcrumbEn="Bali Activities"
        backgroundImage="https://images.unsplash.com/photo-1582959746698-660400376dd6?auto=format&fit=crop&w=1200&q=80"
        packages={packages}
      />

      <div className="pt-6 sm:pt-10 pb-14">
        <ActivitySection
          packages={packages}
          currentLanguage={currentLanguage}
          showAllLink={false}
        />

        {/* Activity Combination & Safety Info Banner */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto mt-6">
          <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                <Flame className="w-4 h-4" />
                <span>{isId ? 'Keunggulan Paket Activity BaliBestTour' : 'Why Book Activities With BaliBestTour?'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                {isId
                  ? 'Bisa Digabung Dengan Private Tour Harian & Air Mineral Gratis'
                  : 'Easily Combine With Any Private Day Tour + Mineral Water Included'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-neutral-300 pt-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isId ? 'Peralatan safety standar internasional & Asuransi' : 'International-standard safety gear & Insurance'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{isId ? 'Bisa ditambah antar-jemput mobil privat ber-AC' : 'Optional private AC car hotel pick-up & drop-off'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{isId ? 'Air mineral gratis (Mineral water included)' : 'Complimentary mineral water'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isId ? 'Harga khusus rombongan & kombo aktivitas' : 'Special group & multi-activity combo deals'}</span>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${whatsappInquiry}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-6 py-4 rounded-2xl shadow-lg transition-all shrink-0"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{isId ? 'Tanya & Pesan via WhatsApp' : 'Inquire & Book on WhatsApp'}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

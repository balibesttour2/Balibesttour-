import React from 'react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { HoneymoonSection } from '../components/HoneymoonSection';
import { Language, TourPackage } from '../types';
import { COMPANY_INFO } from '../data/packages';
import { MessageCircle, ShieldCheck, Droplets, Car, CheckCircle2 } from 'lucide-react';

interface HoneymoonPageProps {
  currentLanguage: Language;
  packages: TourPackage[];
}

export const HoneymoonPage: React.FC<HoneymoonPageProps> = ({
  currentLanguage,
  packages,
}) => {
  const isId = currentLanguage === 'id';

  const whatsappInquiry = encodeURIComponent(
    isId
      ? 'Halo BaliBestTour, saya tertarik dengan Paket Honeymoon Bali 3 Hari (Option 1 / Option 2 / Option 3). Mohon informasi ketersediaan dan detailnya.'
      : 'Hello BaliBestTour, I would like to inquire about the 3-Day Bali Honeymoon Package (Option 1 / Option 2 / Option 3). Please share availability and details.'
  );

  return (
    <div className="w-full">
      <PageHeaderBanner
        currentLanguage={currentLanguage}
        title={isId ? 'Paket Honeymoon 3 Hari' : '3-Day Honeymoon Packages'}
        titleEn="3-Day Honeymoon Packages"
        breadcrumb={isId ? 'Paket Honeymoon' : 'Honeymoon Packages'}
        breadcrumbEn="Honeymoon Packages"
        backgroundImage="https://res.cloudinary.com/di6ziqvtp/image/upload/v1790768100/551bf87a-06ee-4f26-8f8f-c854b502cd31.png"
        packages={packages}
      />

      <div className="pt-6 sm:pt-10 pb-14">
        <HoneymoonSection
          packages={packages}
          currentLanguage={currentLanguage}
          showAllLink={false}
        />

        {/* Shared Honeymoon Conditions Banner */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto mt-6">
          <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>{isId ? 'Syarat & Fasilitas Setiap Paket' : 'Included in Every Honeymoon Option'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                {isId
                  ? 'Perjalanan Privat Nyaman & Termasuk Air Mineral'
                  : 'Private Couple Comfort — Mineral Water Included'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-neutral-300 pt-1">
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{isId ? 'Mobil privat ber-AC + Driver ramah' : 'Private AC car + English-speaking driver'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{isId ? 'Air mineral gratis di setiap perjalanan' : 'Complimentary mineral water every day'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isId ? 'BBM & antar-jemput hotel/villa sudah termasuk' : 'Fuel & hotel/villa pick-up and drop-off'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isId ? 'Harga transparan untuk 2 orang (per couple)' : 'Transparent couple pricing (per 2 persons/pax)'}</span>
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
              <span>{isId ? 'Konsultasi Honeymoon via WhatsApp' : 'Consult Honeymoon via WhatsApp'}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

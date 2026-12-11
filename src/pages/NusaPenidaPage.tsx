import React from 'react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { NusaPenidaSection } from '../components/NusaPenidaSection';
import { Language, TourPackage } from '../types';
import { COMPANY_INFO } from '../data/packages';
import { MessageCircle, Ship, Utensils, ShieldCheck, Droplets } from 'lucide-react';

interface NusaPenidaPageProps {
  currentLanguage: Language;
  packages: TourPackage[];
}

export const NusaPenidaPage: React.FC<NusaPenidaPageProps> = ({
  currentLanguage,
  packages,
}) => {
  const isId = currentLanguage === 'id';

  const whatsappInquiry = encodeURIComponent(
    isId
      ? 'Halo BaliBestTour, saya tertarik dengan Paket Tour Nusa Penida (West / East / Mix / Snorkeling). Mohon info jadwal dan ketersediaan.'
      : 'Hello BaliBestTour, I would like to inquire about Nusa Penida Tour Packages (West / East / Mix / Snorkeling). Please share schedule and availability.'
  );

  return (
    <div className="w-full">
      <PageHeaderBanner
        currentLanguage={currentLanguage}
        title={isId ? 'Paket Tour Nusa Penida' : 'Nusa Penida Tour Packages'}
        titleEn="Nusa Penida Tour Packages"
        breadcrumb={isId ? 'Paket Nusa Penida' : 'Nusa Penida'}
        breadcrumbEn="Nusa Penida"
        backgroundImage="https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767095/perfect-view-kelingking-beach-nusa-penida-island-indonesia-scaled_h8ni6e.webp"
        packages={packages}
      />

      <div className="pt-6 sm:pt-10 pb-14">
        <NusaPenidaSection
          packages={packages}
          currentLanguage={currentLanguage}
          showAllLink={false}
        />

        {/* Nusa Penida Inclusions Overview Banner */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-[1560px] mx-auto mt-6">
          <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>{isId ? 'Apa Saja Yang Termasuk Di Dalam Paket?' : 'What Is Included In Every Package?'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                {isId
                  ? 'All-In FastBoat, Private Car, Lunch & Mineral Water'
                  : 'All-In Return FastBoat, Private Car, Lunch & Mineral Water'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-neutral-300 pt-1">
                <div className="flex items-center gap-2">
                  <Ship className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{isId ? 'Return Ticket FastBoat & Insurance' : 'Return FastBoat Ticket & Insurance'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{isId ? 'Makan siang di restoran (A\'la Carte) & Tiket Masuk' : 'Restaurant Lunch (A\'la Carte) & Entrance Tickets'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{isId ? 'Air mineral gratis (Mineral water included)' : 'Complimentary mineral water'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isId ? 'Pick up & Drop Hotel Bali + Retribusi & Parkir' : 'Bali Hotel Pick-up/Drop + Retribution & Parking'}</span>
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

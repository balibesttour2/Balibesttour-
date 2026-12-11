import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { BookingCalendarModal } from '../components/BookingCalendarModal';
import { TourPackage, Language } from '../types';
import { COMPANY_INFO } from '../data/packages';
import { getOptimizedCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';
import { formatPackagePrice } from '../utils/price';
import {
  Clock,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
  Check,
  X as XIcon,
  MessageCircle,
  CalendarCheck,
  Sparkles,
  ArrowLeft,
  Car,
  AlertCircle,
  Camera,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface PackageDetailPageProps {
  currentLanguage: Language;
  packages: TourPackage[];
}

export const PackageDetailPage: React.FC<PackageDetailPageProps> = ({
  currentLanguage,
  packages,
}) => {
  const { id } = useParams<{ id: string }>();
  const isId = currentLanguage === 'id';

  // Find package by ID, or fallback to first package
  const pkg = packages.find((p) => p.id === id) || packages[0];
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<'car' | 'all-in'>('car');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedTier('car');
  }, [pkg?.id]);

  const galleryPhotos = pkg?.galleryImages && pkg.galleryImages.length > 0 ? pkg.galleryImages : [];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null || galleryPhotos.length === 0) return;
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev !== null && prev < galleryPhotos.length - 1 ? prev + 1 : 0));
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : galleryPhotos.length - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, galleryPhotos.length]);

  if (!pkg) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-bold">Paket Tidak Ditemukan</h2>
        <Link to="/paket" className="mt-4 inline-block text-amber-600 font-semibold underline">
          Kembali ke Daftar Paket
        </Link>
      </div>
    );
  }

  const ctaButtonLabel = isId
    ? (pkg.ctaText ? pkg.ctaText.replace(/^BOOK\s+/i, 'PESAN ') : 'PESAN TOUR INI')
    : (pkg.ctaTextEn || pkg.ctaText || 'BOOK YOUR TOUR');

  return (
    <div className="w-full">
      {/* Short Scenic Bali Header Banner */}
      <PageHeaderBanner
        currentLanguage={currentLanguage}
        title={isId ? pkg.title : pkg.titleEn}
        titleEn={pkg.titleEn}
        breadcrumb={isId ? pkg.title : pkg.titleEn}
        breadcrumbEn={pkg.titleEn}
        backgroundImage="https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767969/558720c6-5250-4840-877f-7baab5c6d63a.png"
        packages={packages}
      />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        {/* Breadcrumb Back Button */}
        <div className="mb-5 sm:mb-6">
          <Link
            to="/paket"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-600 hover:text-amber-600 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isId ? 'Kembali ke Katalog Paket Tour' : 'Back to All Tour Packages'}</span>
          </Link>
        </div>

        {/* 1. Hero Photo Card OR Beautiful Bento Photo Grid */}
        {galleryPhotos.length >= 4 ? (
          <div className="w-full bg-white p-2 sm:p-3 rounded-[26px] sm:rounded-[36px] shadow-2xl border border-neutral-200 mb-6 sm:mb-10">
            <div className="grid grid-cols-12 gap-2 sm:gap-3">
              {/* Left Main Hero Tile */}
              <div
                onClick={() => setActivePhotoIndex(0)}
                className="col-span-12 md:col-span-7 relative h-[280px] sm:h-[380px] md:h-[460px] lg:h-[510px] rounded-[20px] sm:rounded-[28px] overflow-hidden group cursor-pointer bg-neutral-100"
              >
                <img
                  src={getOptimizedCloudinaryUrl(galleryPhotos[0], { width: 1080 })}
                  srcSet={galleryPhotos[0].includes('res.cloudinary.com') ? getCloudinarySrcSet(galleryPhotos[0], [480, 768, 1080]) : undefined}
                  sizes="(max-width: 768px) 100vw, 720px"
                  alt={`${pkg.title} - Main View`}
                  width="900"
                  height="510"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30 pointer-events-none" />

                {/* Top Tag & Rating */}
                <div className="absolute top-4 sm:top-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between gap-2">
                  <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-amber-500 text-neutral-950 shadow-md">
                    {pkg.tag}
                  </span>
                  <div className="bg-black/60 backdrop-blur-xs text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-md">
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                    <span>{pkg.rating} ({pkg.reviewsCount}+ reviews)</span>
                  </div>
                </div>

                {/* Bottom Title & Duration */}
                <div className="absolute bottom-5 sm:bottom-6 left-5 sm:left-6 right-5 sm:right-6 text-white">
                  <div className="inline-flex items-center gap-2 text-amber-300 text-xs sm:text-sm font-semibold mb-1.5">
                    <Car className="w-4 h-4" />
                    <span>
                      {pkg.isHoneymoon
                        ? '💑 HONEYMOON PACKAGE'
                        : pkg.isNusaPenida
                          ? '⛵ NUSA PENIDA TOUR'
                          : pkg.isActivity
                            ? '🏄 BALI ACTIVITY'
                            : '🚗 PRIVATE TOUR'}
                    </span>
                    <span>•</span>
                    <Clock className="w-4 h-4 ml-1" />
                    <span>{isId ? pkg.duration : pkg.durationEn}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight drop-shadow-md leading-tight">
                    {isId ? pkg.title : pkg.titleEn}
                  </h1>
                  <p className="text-amber-200 text-xs sm:text-sm font-medium mt-1">
                    {pkg.tag}
                  </p>
                </div>
              </div>

              {/* Right Bento Grid Cluster (3 Photos) */}
              <div className="col-span-12 md:col-span-5 grid grid-cols-3 md:grid-cols-2 md:grid-rows-2 gap-2 sm:gap-3 h-24 sm:h-32 md:h-[460px] lg:h-[510px]">
                {/* Top Wide Tile on Desktop */}
                <div
                  onClick={() => setActivePhotoIndex(1)}
                  className="col-span-1 md:col-span-2 relative rounded-2xl sm:rounded-[22px] overflow-hidden group cursor-pointer bg-neutral-100"
                >
                  <img
                    src={getOptimizedCloudinaryUrl(galleryPhotos[1], { width: 768 })}
                    srcSet={galleryPhotos[1].includes('res.cloudinary.com') ? getCloudinarySrcSet(galleryPhotos[1], [360, 480, 768]) : undefined}
                    sizes="(max-width: 768px) 33vw, 500px"
                    alt={`${pkg.title} - Experience 2`}
                    width="600"
                    height="250"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors pointer-events-none" />
                </div>

                {/* Bottom Left Tile */}
                <div
                  onClick={() => setActivePhotoIndex(2)}
                  className="col-span-1 relative rounded-2xl sm:rounded-[22px] overflow-hidden group cursor-pointer bg-neutral-100"
                >
                  <img
                    src={getOptimizedCloudinaryUrl(galleryPhotos[2], { width: 480 })}
                    srcSet={galleryPhotos[2].includes('res.cloudinary.com') ? getCloudinarySrcSet(galleryPhotos[2], [240, 360, 480]) : undefined}
                    sizes="(max-width: 768px) 33vw, 250px"
                    alt={`${pkg.title} - Experience 3`}
                    width="300"
                    height="250"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors pointer-events-none" />
                </div>

                {/* Bottom Right Tile with Photo Counter Badge */}
                <div
                  onClick={() => setActivePhotoIndex(3)}
                  className="col-span-1 relative rounded-2xl sm:rounded-[22px] overflow-hidden group cursor-pointer bg-neutral-100"
                >
                  <img
                    src={getOptimizedCloudinaryUrl(galleryPhotos[3], { width: 480 })}
                    srcSet={galleryPhotos[3].includes('res.cloudinary.com') ? getCloudinarySrcSet(galleryPhotos[3], [240, 360, 480]) : undefined}
                    sizes="(max-width: 768px) 33vw, 250px"
                    alt={`${pkg.title} - Experience 4`}
                    width="300"
                    height="250"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent group-hover:from-black/30 transition-colors pointer-events-none" />
                  <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 bg-black/70 backdrop-blur-xs text-white px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold flex items-center gap-1.5 shadow-lg border border-white/20">
                    <Camera className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
                    <span>{galleryPhotos.length} {isId ? 'Foto' : 'Photos'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full rounded-[24px] sm:rounded-[36px] overflow-hidden relative shadow-2xl h-[320px] sm:h-[460px] md:h-[500px] mb-6 sm:mb-10 border border-neutral-200">
            <img
              src={getOptimizedCloudinaryUrl(pkg.image, { width: 1080 })}
              srcSet={pkg.image.includes('res.cloudinary.com') ? getCloudinarySrcSet(pkg.image, [360, 480, 768, 1080]) : undefined}
              sizes="(max-width: 768px) 100vw, 1200px"
              alt={pkg.title}
              width="1200"
              height="500"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30" />

            {/* Top Tag & Reviews Badge */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-amber-500 text-neutral-950 shadow-md">
                {pkg.tag}
              </span>
              <div className="bg-black/60 backdrop-blur-xs text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-md">
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                <span>{pkg.rating} ({pkg.reviewsCount}+ reviews)</span>
              </div>
            </div>

            {/* Bottom Title & Highlights on Image */}
            <div className="absolute bottom-5 sm:bottom-6 left-5 sm:left-6 right-5 sm:right-6 text-white max-w-4xl">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2">
                <Car className="w-4 h-4" />
                <span>
                  {pkg.isHoneymoon
                    ? '💑 HONEYMOON PACKAGE'
                    : pkg.isNusaPenida
                      ? '⛵ NUSA PENIDA TOUR'
                      : pkg.isActivity
                        ? '🏄 BALI ACTIVITY'
                        : '🚗 PRIVATE TOUR'}
                </span>
                <span>•</span>
                <Clock className="w-4 h-4 ml-1" />
                <span>{isId ? pkg.duration : pkg.durationEn}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-md leading-tight">
                {isId ? pkg.title : pkg.titleEn}
              </h1>
              <p className="text-amber-200 text-xs sm:text-base font-medium mt-1">
                {pkg.tag}
              </p>
            </div>
          </div>
        )}

        {/* MOBILE ONLY: Prominent "CHECK AVAILABILITY" Card placed ABOVE "Tentang Paket Tour Ini" and below the image */}
        <div className="block lg:hidden mb-8">
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-neutral-200 shadow-xl space-y-4">
            {/* Price & Tour Type */}
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3.5">
              <div>
                <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">
                  {isId ? (pkg.rateLabel || '🚗 PRIVATE TOUR RATE') : (pkg.rateLabelEn || '🚗 PRIVATE TOUR RATE')}
                </span>
                <div className="text-2xl font-extrabold text-neutral-900 mt-0.5">
                  {pkg.allInPrice && selectedTier === 'all-in'
                    ? `USD $${pkg.allInPrice}`
                    : formatPackagePrice(pkg, currentLanguage)}{' '}
                  {!(pkg.priceOnRequest && !(pkg.allInPrice && selectedTier === 'all-in')) && (
                    <span className="text-xs text-neutral-500 font-normal">
                      {pkg.allInPrice && selectedTier === 'all-in'
                        ? (isId ? '/ min. 2 org' : '/ min. 2 pax')
                        : (isId ? pkg.priceUnit || '/ car' : pkg.priceUnitEn || '/ car')}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200/60 inline-block">
                  {pkg.isHoneymoon
                    ? (isId ? '3 Hari' : '3 Days')
                    : pkg.isNusaPenida
                      ? 'All-In FastBoat'
                      : pkg.isActivity
                        ? 'Bali Activity'
                        : (isId ? '10 Jam' : '10 Hours')}
                </span>
                <span className="text-[10px] text-neutral-400 block mt-1">
                  {pkg.isHoneymoon
                    ? (isId ? pkg.priceNote : pkg.priceNoteEn)
                    : (pkg.isNusaPenida || pkg.isActivity)
                      ? (pkg.priceOnRequest
                          ? (isId ? 'Tanya Admin WA' : 'Ask via WhatsApp')
                          : (isId ? 'FastBoat PP & Lunch' : 'FastBoat & Lunch Inc.'))
                      : (pkg.allInPrice && selectedTier === 'all-in'
                          ? 'Include Ticket'
                          : 'Car Only • Extra: $5/hour/car')}
                </span>
              </div>
            </div>

            {/* 2-Tier Price Selector (Mobile) */}
            {pkg.allInPrice && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTier('car')}
                  className={`p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                    selectedTier === 'car'
                      ? 'border-amber-500 bg-amber-50 ring-1 ring-amber-500'
                      : 'border-neutral-200 bg-neutral-50 hover:bg-neutral-100'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase text-neutral-500">
                    {isId ? 'Harga 1 • Mobil Saja' : 'Option 1 • Car Only'}
                  </div>
                  <div className="text-sm font-extrabold text-neutral-900 mt-0.5">
                    USD ${pkg.price} <span className="text-[10px] font-normal text-neutral-500">/ car</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTier('all-in')}
                  className={`p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                    selectedTier === 'all-in'
                      ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600'
                      : 'border-neutral-200 bg-neutral-50 hover:bg-neutral-100'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase text-emerald-700">
                    {isId ? 'Harga 2 • Include Ticket' : 'Option 2 • Include Ticket'}
                  </div>
                  <div className="text-sm font-extrabold text-neutral-900 mt-0.5">
                    USD ${pkg.allInPrice} <span className="text-[10px] font-normal text-neutral-500">/ min. 2 pax</span>
                  </div>
                </button>
              </div>
            )}

            {/* Surcharge Note if present */}
            {pkg.surchargeNote && (
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{isId ? pkg.surchargeNote : (pkg.surchargeNoteEn || pkg.surchargeNote)}</span>
              </div>
            )}

            {/* Inclusions summary pills */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-700">
              {pkg.isNusaPenida ? (
                <>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Return FastBoat + Insurance</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{pkg.id === 'nusa-penida-snorkeling' ? 'Snorkeling Gear & Guide' : 'Private Car + Driver'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Lunch & Entrance Fees</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{isId ? 'Air Mineral Gratis' : 'Mineral Water Included'}</span>
                  </div>
                </>
              ) : pkg.isActivity ? (
                <>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Safety Gear & Instructor</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Activity Insurance Included</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{isId ? 'Air Mineral Gratis' : 'Mineral Water Included'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Optional Hotel Transfer</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Private AC Car + Driver</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Fuel (BBM) Included</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{isId ? 'Air Mineral Gratis' : 'Mineral Water Included'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Hotel Pick-up & Drop-off</span>
                  </div>
                </>
              )}
            </div>

            {/* CHECK AVAILABILITY PRIMARY BUTTON (MOBILE) */}
            <button
              type="button"
              id="mobile-btn-check-availability"
              onClick={() => setIsCalendarModalOpen(true)}
              className="w-full bg-[#e07e34] hover:bg-[#c96924] active:scale-98 text-white font-bold py-3.5 px-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm tracking-wider uppercase"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{ctaButtonLabel}</span>
            </button>

            <p className="text-[11px] text-center text-neutral-500">
              {isId
                ? 'Pilih tanggal & jumlah peserta untuk konfirmasi instan ke WhatsApp'
                : 'Select date & guests for instant WhatsApp confirmation'}
            </p>
          </div>
        </div>

        {/* 2. Grid Layout: Detail di Kiri (70%) + Sidebar Booking di Kanan (30% on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* SISI KIRI (Detail & Penjelasan Lengkap) */}
          <div className="lg:col-span-8 space-y-8 sm:space-y-10">
            {/* Overview Section */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200 shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>{isId ? 'Tentang Paket Tour Ini' : 'About This Tour Package'}</span>
              </h2>
              <p className="text-neutral-700 text-sm sm:text-base leading-relaxed">
                {isId ? pkg.description : pkg.descriptionEn}
              </p>
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-neutral-800 leading-relaxed">
                ✨ {isId ? pkg.description : pkg.descriptionEn}
              </div>
            </div>

            {/* Tour Highlights */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200 shadow-xs space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-600" />
                <span>✨ TOUR HIGHLIGHTS</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.destinations.map((dest, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-sm font-medium text-neutral-800"
                  >
                    <div className="w-7 h-7 rounded-xl bg-amber-500 text-neutral-950 flex items-center justify-center text-xs font-bold shrink-0">
                      {idx + 1}
                    </div>
                    <span>{dest}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* INCLUDED */}
              <div className="bg-white p-6 rounded-3xl border border-emerald-200 shadow-xs space-y-3.5">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm uppercase tracking-wider">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>INCLUDED</span>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700">
                  {(isId ? pkg.inclusions : pkg.inclusionsEn).map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                {pkg.allInPrice && (
                  <div className="mt-3 pt-3 border-t border-emerald-100 bg-emerald-50/70 p-3 rounded-xl text-xs text-emerald-900 space-y-1">
                    <div className="font-bold">
                      {isId
                        ? `Pilihan Harga 2 — USD $${pkg.allInPrice} (${pkg.allInPriceNote})`
                        : `Option 2 — USD $${pkg.allInPrice} (${pkg.allInPriceNoteEn})`}
                    </div>
                    {(isId ? (pkg.allInInclusions || []) : (pkg.allInInclusionsEn || [])).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px]">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* EXCLUDED & EXTRA */}
              <div className="bg-white p-6 rounded-3xl border border-rose-200 shadow-xs space-y-3.5">
                <div className="flex items-center gap-2 text-rose-800 font-bold text-sm uppercase tracking-wider">
                  <XIcon className="w-5 h-5 text-rose-600" />
                  <span>EXCLUDED</span>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700">
                  {(isId ? (pkg.exclusions || []) : (pkg.exclusionsEn || pkg.exclusions || [])).map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
                {pkg.extraHourNote && (
                  <div className="mt-4 pt-3 border-t border-rose-100 bg-amber-50 p-3 rounded-xl border border-amber-200/70 text-xs font-semibold text-neutral-800">
                    ⏱️ {isId ? pkg.extraHourNote : (pkg.extraHourNoteEn || pkg.extraHourNote)}
                  </div>
                )}
              </div>
            </div>

            {/* Daily Itinerary Timeline (or 3-Day Honeymoon Breakdown) */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber-600" />
                  <span>{isId ? 'Rencana Perjalanan (Itinerary)' : 'Daily Itinerary Timeline'}</span>
                </h3>
                <span className="text-xs font-semibold text-neutral-500 bg-neutral-100 px-3 py-1 rounded-full">
                  {isId ? pkg.duration : pkg.durationEn}
                </span>
              </div>

              {pkg.dayByDay && pkg.dayByDay.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {pkg.dayByDay.map((dayItem, dIdx) => (
                    <div
                      key={dIdx}
                      className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/70 space-y-2.5"
                    >
                      <div className="text-xs font-extrabold text-amber-800 uppercase tracking-wider">
                        {isId ? dayItem.day : dayItem.dayEn}
                      </div>
                      <div className="text-sm font-bold text-neutral-900">
                        {isId ? dayItem.title : dayItem.titleEn}
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700">
                        {dayItem.spots.map((spot, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{spot}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-l-2 border-amber-400/80 ml-3 pl-5 space-y-6">
                {pkg.itinerary.map((item, idx) => (
                  <div key={idx} className="relative group">
                    <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-amber-500 border-2 border-white shadow-xs group-hover:scale-125 transition-transform" />
                    <div className="text-xs font-bold text-amber-700 tracking-wide uppercase">
                      {item.time}
                    </div>
                    <div className="text-sm sm:text-base text-neutral-800 font-medium mt-1">
                      {isId ? item.activity : item.activityEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Guarantee */}
            <div className="bg-neutral-900 text-white p-6 sm:p-8 rounded-3xl space-y-4 shadow-lg">
              <h3 className="text-lg font-bold flex items-center gap-2 text-amber-400">
                <ShieldCheck className="w-5 h-5" />
                <span>{isId ? 'Jaminan Layanan Terbaik BaliBestTour' : 'BaliBestTour Service Guarantee'}</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    {isId
                      ? '100% Private Tour — Tidak digabung dengan tamu lain'
                      : '100% Private Tour — Never combined with other guests'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    {isId
                      ? 'Driver ramah, berlisensi, dan siap bantu foto estetik'
                      : 'Friendly, licensed driver ready to assist with scenic photos'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    {isId
                      ? 'Harga transparan tanpa biaya tersembunyi'
                      : 'Transparent pricing with no hidden fees'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* SISI KANAN: Sticky Booking Sidebar with "CHECK AVAILABILITY" (Desktop Sticky) */}
          <div className="lg:col-span-4 sticky top-24 space-y-5">
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-neutral-200 shadow-xl space-y-6">
              {/* Header Price */}
              <div className="border-b border-neutral-100 pb-5">
                <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block">
                  {isId ? (pkg.rateLabel || '🚗 PRIVATE TOUR RATE') : (pkg.rateLabelEn || '🚗 PRIVATE TOUR RATE')}
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-neutral-900 mt-1">
                  {pkg.allInPrice && selectedTier === 'all-in'
                    ? `USD $${pkg.allInPrice}`
                    : formatPackagePrice(pkg, currentLanguage)}{' '}
                  {!(pkg.priceOnRequest && !(pkg.allInPrice && selectedTier === 'all-in')) && (
                    <span className="text-sm text-neutral-500 font-normal">
                      {pkg.allInPrice && selectedTier === 'all-in'
                        ? (isId ? '/ min. 2 orang' : '/ min. 2 persons')
                        : (isId ? pkg.priceUnit || '/ car' : pkg.priceUnitEn || '/ car')}
                    </span>
                  )}
                </div>
                <div className="text-xs text-amber-700 mt-1 font-semibold">
                  {pkg.isHoneymoon
                    ? (isId ? `3 Hari • ${pkg.priceNote}` : `3 Days • ${pkg.priceNoteEn}`)
                    : (pkg.isNusaPenida || pkg.isActivity)
                      ? `${isId ? pkg.duration : pkg.durationEn} • ${isId ? pkg.priceNote : pkg.priceNoteEn}`
                      : (pkg.allInPrice && selectedTier === 'all-in'
                          ? (isId ? pkg.allInPriceNote : pkg.allInPriceNoteEn)
                          : (pkg.allInPrice ? 'Car Only • 10 Hours • Extra: $5/hr/car' : '10 Hours • Extra: $5/hr/car'))}
                </div>

                {/* 2-Tier Price Selector (Desktop) */}
                {pkg.allInPrice && (
                  <div className="grid grid-cols-1 gap-2 mt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedTier('car')}
                      className={`p-3 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer ${
                        selectedTier === 'car'
                          ? 'border-amber-500 bg-amber-50 ring-1 ring-amber-500'
                          : 'border-neutral-200 bg-neutral-50 hover:bg-neutral-100'
                      }`}
                    >
                      <div>
                        <div className="text-[11px] font-bold text-neutral-500 uppercase">
                          {isId ? 'Harga 1 • Mobil Saja (Car Only)' : 'Option 1 • Car Only'}
                        </div>
                        <div className="text-xs text-neutral-600">
                          {isId ? 'Mobil AC, Driver, BBM & Air Mineral (Tanpa Tiket)' : 'AC Car, Driver, Fuel & Mineral Water (No Tickets)'}
                        </div>
                      </div>
                      <div className="text-base font-extrabold text-neutral-900 shrink-0 ml-2">
                        USD ${pkg.price}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedTier('all-in')}
                      className={`p-3 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer ${
                        selectedTier === 'all-in'
                          ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600'
                          : 'border-neutral-200 bg-neutral-50 hover:bg-neutral-100'
                      }`}
                    >
                      <div>
                        <div className="text-[11px] font-bold text-emerald-700 uppercase">
                          {isId ? 'Harga 2 • Include Ticket' : 'Option 2 • Include Ticket'}
                        </div>
                        <div className="text-xs text-neutral-600">
                          {isId ? 'Minimal 2 orang • Include Ticket & Air Mineral' : 'Min. 2 persons • Include Ticket & Mineral Water'}
                        </div>
                      </div>
                      <div className="text-base font-extrabold text-emerald-800 shrink-0 ml-2">
                        USD ${pkg.allInPrice}
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* Surcharge Note if present */}
              {pkg.surchargeNote && (
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{isId ? pkg.surchargeNote : (pkg.surchargeNoteEn || pkg.surchargeNote)}</span>
                </div>
              )}

              {/* Highlights Summary List */}
              <div className="space-y-2.5 text-xs text-neutral-600">
                {pkg.isNusaPenida ? (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Return FastBoat Ticket & Boat Insurance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        {pkg.id === 'nusa-penida-snorkeling'
                          ? '4-Point Sharing Snorkeling, Equipment, Guide & Underwater Photos'
                          : 'Private Car + Driver, Lunch at Restaurant & Destination Tickets'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{isId ? 'Termasuk air mineral (Mineral water included)' : 'Mineral water included'}</span>
                    </div>
                  </>
                ) : pkg.isActivity ? (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Safety equipment, professional guide & insurance included</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Can be combined with private AC car hotel pick-up</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{isId ? 'Termasuk air mineral (Mineral water included)' : 'Mineral water included'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Private air-conditioned car + English-speaking driver</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Fuel, Hotel/villa pick-up & drop-off included</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{isId ? 'Termasuk air mineral (Mineral water included)' : 'Mineral water included'}</span>
                    </div>
                    {pkg.allInPrice && selectedTier === 'all-in' && (
                      <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{isId ? 'Sudah termasuk tiket masuk wisata' : 'Entrance tickets included'}</span>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* PRIMARY CTA BUTTON */}
              <button
                type="button"
                id="btn-check-availability"
                onClick={() => setIsCalendarModalOpen(true)}
                className="w-full bg-[#e07e34] hover:bg-[#c96924] active:scale-98 text-white font-bold py-4 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer text-xs sm:text-sm tracking-wider uppercase"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>{ctaButtonLabel}</span>
              </button>

              <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-center">
                <p className="text-[11px] text-neutral-500 leading-relaxed">
                  {isId
                    ? 'Pilih tanggal tour dan jumlah peserta untuk konfirmasi instan ke WhatsApp.'
                    : 'Select your tour date and number of guests for instant WhatsApp confirmation.'}
                </p>
              </div>
            </div>

            {/* Quick Consultation Assistance */}
            <div className="p-5 rounded-3xl bg-neutral-100 border border-neutral-200 text-center space-y-2">
              <div className="text-xs font-bold text-neutral-900">
                {isId ? 'Konsultasi Cepat via WhatsApp' : 'Need Fast Consultation?'}
              </div>
              <p className="text-[11px] text-neutral-600">
                {isId ? 'Hubungi layanan admin resmi kami:' : 'Chat directly with our specialists:'}
              </p>
              <div className="flex flex-col items-center gap-1.5">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                    `Hello BaliBestTour, I would like to inquire or book: *${pkg.titleEn || pkg.title} (${
                      pkg.allInPrice && selectedTier === 'all-in'
                        ? `USD $${pkg.allInPrice} min. 2 persons - Include Ticket`
                        : pkg.priceOnRequest
                          ? 'Best Rate Inquiry'
                          : `${formatPackagePrice(pkg, 'en')} ${pkg.priceUnitEn || '/ car'}`
                    })*. Please let me know availability. Thank you!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-700 hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp2}?text=${encodeURIComponent(
                    `Hello BaliBestTour, I would like to inquire or book: *${pkg.titleEn || pkg.title} (${
                      pkg.allInPrice && selectedTier === 'all-in'
                        ? `USD $${pkg.allInPrice} min. 2 persons - Include Ticket`
                        : pkg.priceOnRequest
                          ? 'Best Rate Inquiry'
                          : `${formatPackagePrice(pkg, 'en')} ${pkg.priceUnitEn || '/ car'}`
                    })*. Please let me know availability. Thank you!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-700 hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{COMPANY_INFO.phone2}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Interactive Calendar & Booking Modal */}
      <BookingCalendarModal
        isOpen={isCalendarModalOpen}
        onClose={() => setIsCalendarModalOpen(false)}
        pkg={pkg}
        currentLanguage={currentLanguage}
        initialTier={selectedTier}
      />

      {/* 4. Fullscreen Lightbox for Multi-Photo Packages */}
      {activePhotoIndex !== null && galleryPhotos.length > 0 && (
        <div
          id="package-gallery-lightbox"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActivePhotoIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer z-50"
            aria-label="Close lightbox"
          >
            <XIcon className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhotoIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : galleryPhotos.length - 1));
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer z-50"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhotoIndex((prev) => (prev !== null && prev < galleryPhotos.length - 1 ? prev + 1 : 0));
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer z-50"
            aria-label="Next photo"
          >
            <ChevronRight className="w-7 h-7" />
          </button>

          <div
            className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={getOptimizedCloudinaryUrl(galleryPhotos[activePhotoIndex], { width: 1400 })}
              alt={`${pkg.title} - ${activePhotoIndex + 1}`}
              className="max-w-full max-h-[75vh] rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <div className="text-sm font-bold">{isId ? pkg.title : pkg.titleEn}</div>
              <div className="text-xs text-neutral-400 mt-1">
                {activePhotoIndex + 1} / {galleryPhotos.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

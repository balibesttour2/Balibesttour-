import React from 'react';
import { Hero } from '../components/Hero';
import { ParadiseBaliSection } from '../components/ParadiseBaliSection';
import { PackagesSection } from '../components/PackagesSection';
import { NusaPenidaSection } from '../components/NusaPenidaSection';
import { HoneymoonSection } from '../components/HoneymoonSection';
import { ActivitySection } from '../components/ActivitySection';
import { CarCharterSection } from '../components/CarCharterSection';
import { AboutIntroSection } from '../components/AboutIntroSection';
import { ArticlesSection } from '../components/ArticlesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { Language, TourPackage } from '../types';

interface HomePageProps {
  currentLanguage: Language;
  packages: TourPackage[];
  onSelectPackage: (pkg: TourPackage) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentLanguage,
  packages,
  onSelectPackage,
}) => {
  return (
    <div>
      {/* Exact Hero screen matching the user's provided screenshot */}
      <Hero
        currentLanguage={currentLanguage}
        packages={packages}
        onSelectPackage={onSelectPackage}
      />

      {/* "Surga Dunia Itu Nyata. Dan Itu Adalah Bali" Bento Showcase Section */}
      <ParadiseBaliSection
        currentLanguage={currentLanguage}
        packages={packages}
        onSelectPackage={onSelectPackage}
      />

      {/* Featured Packages Section (Ubud filtered out, shows prominent "Lihat Semua Paket" button) */}
      <PackagesSection
        packages={packages}
        currentLanguage={currentLanguage}
        onSelectPackage={onSelectPackage}
      />

      {/* Dedicated Nusa Penida Island Tour Section */}
      <NusaPenidaSection
        packages={packages}
        currentLanguage={currentLanguage}
      />

      {/* Dedicated 3-Day Honeymoon Packages Section */}
      <HoneymoonSection
        packages={packages}
        currentLanguage={currentLanguage}
      />

      {/* Dedicated Bali Activity Packages Section */}
      <ActivitySection
        packages={packages}
        currentLanguage={currentLanguage}
      />

      {/* Simple Car Charter Section with first 4 cars */}
      <CarCharterSection currentLanguage={currentLanguage} />

      {/* "Eh, Kenalin Dulu Yuk! 👋" Story & 4 Photos Collage (without Mengapa Memilih Kami) */}
      <AboutIntroSection currentLanguage={currentLanguage} />

      {/* SEO Bali Travel Guides & Articles */}
      <ArticlesSection currentLanguage={currentLanguage} />

      {/* Real Reviews & Trust Factors */}
      <TestimonialsSection
        currentLanguage={currentLanguage}
        onOpenContact={() => {}}
      />
    </div>
  );
};

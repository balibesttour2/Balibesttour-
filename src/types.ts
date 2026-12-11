export type Language = 'id' | 'en';

export interface TourPackage {
  id: string;
  category?: 'tour' | 'honeymoon' | 'nusa-penida' | 'activity';
  isHoneymoon?: boolean;
  isNusaPenida?: boolean;
  isActivity?: boolean;
  currency?: 'USD' | 'IDR';
  priceOnRequest?: boolean;
  title: string;
  titleEn: string;
  tag: string;
  duration: string;
  durationEn: string;
  price: number;
  priceFormatted?: string;
  priceNote: string;
  priceNoteEn: string;
  priceUnit?: string;
  priceUnitEn?: string;
  allInPrice?: number;
  allInPriceNote?: string;
  allInPriceNoteEn?: string;
  allInInclusions?: string[];
  allInInclusionsEn?: string[];
  rateLabel?: string;
  rateLabelEn?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  galleryImages?: string[];
  description: string;
  descriptionEn: string;
  destinations: string[];
  inclusions: string[];
  inclusionsEn: string[];
  exclusions?: string[];
  exclusionsEn?: string[];
  extraHourNote?: string;
  extraHourNoteEn?: string;
  ctaText?: string;
  ctaTextEn?: string;
  surchargeNote?: string;
  surchargeNoteEn?: string;
  dayByDay?: {
    day: string;
    dayEn: string;
    title: string;
    titleEn: string;
    spots: string[];
  }[];
  itinerary: {
    time: string;
    activity: string;
    activityEn: string;
  }[];
}

export interface Testimonial {
  id: string;
  name: string;
  from: string;
  comment: string;
  rating: number;
  date: string;
  avatar: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  category: string;
}

export interface ArticleSection {
  heading: string;
  headingEn: string;
  paragraphs: string[];
  paragraphsEn: string[];
  tips?: string[];
  tipsEn?: string[];
}

export interface TravelArticle {
  id: string;
  title: string;
  titleEn: string;
  metaDescription: string;
  metaDescriptionEn: string;
  excerpt: string;
  excerptEn: string;
  category: string;
  categoryEn: string;
  publishedAt: string;
  readTime: string;
  readTimeEn: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  coverCaption: string;
  coverCaptionEn: string;
  seoKeywords: string[];
  relatedPackageId: string;
  sections: ArticleSection[];
}

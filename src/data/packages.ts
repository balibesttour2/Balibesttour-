import { TourPackage, Testimonial, GalleryPhoto } from '../types';

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'ubud-highlights',
    category: 'tour',
    title: 'UBUD HIGHLIGHTS',
    titleEn: 'UBUD HIGHLIGHTS',
    tag: 'Culture • Nature • Tradition',
    duration: '10 Jam',
    durationEn: '10 Hours',
    price: 65,
    priceFormatted: 'USD $65',
    priceNote: '/ mobil (10 jam)',
    priceNoteEn: '/ car (10 hours)',
    allInPrice: 110,
    allInPriceNote: 'minimal 2 orang (Include Ticket)',
    allInPriceNoteEn: 'minimum 2 persons (Include Ticket)',
    allInInclusions: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Include semua tiket masuk destinasi wisata Ubud'
    ],
    allInInclusionsEn: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'All Ubud destination entrance tickets included'
    ],
    rating: 5.0,
    reviewsCount: 248,
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1787397434/c67903ef-d494-4a2d-8614-e2e2964fc934.png',
    description: "Discover the heart of Bali with a private journey through Ubud's beautiful rice terraces, sacred temples, waterfalls and traditional Balinese culture.",
    descriptionEn: "Discover the heart of Bali with a private journey through Ubud's beautiful rice terraces, sacred temples, waterfalls and traditional Balinese culture.",
    destinations: [
      'Tegalalang Rice Terrace',
      'Tirta Empul Holy Water Temple',
      'Ubud Monkey Forest',
      'Ubud Palace',
      'Ubud Art Market',
      'Tegenungan Waterfall'
    ],
    inclusions: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    exclusions: [
      'Entrance tickets, meals and personal expenses',
      'Extra hour: USD $5/hour/car'
    ],
    exclusionsEn: [
      'Entrance tickets, meals and personal expenses',
      'Extra hour: USD $5/hour/car'
    ],
    extraHourNote: 'Extra hour: USD $5/hour/car',
    extraHourNoteEn: 'Extra hour: USD $5/hour/car',
    ctaText: 'BOOK YOUR UBUD EXPERIENCE',
    ctaTextEn: 'BOOK YOUR UBUD EXPERIENCE',
    itinerary: [
      { time: '08.30 - 09.30', activity: 'Hotel / villa pick-up with private air-conditioned car', activityEn: 'Hotel / villa pick-up with private air-conditioned car' },
      { time: '10.00 - 11.15', activity: 'Tegalalang Rice Terrace & scenic valley view', activityEn: 'Tegalalang Rice Terrace & scenic valley view' },
      { time: '11.30 - 12.45', activity: 'Tirta Empul Holy Water Temple (Sacred Spring purification)', activityEn: 'Tirta Empul Holy Water Temple (Sacred Spring purification)' },
      { time: '13.00 - 14.15', activity: 'Tegenungan Waterfall & lush river canyon', activityEn: 'Tegenungan Waterfall & lush river canyon' },
      { time: '14.45 - 16.00', activity: 'Ubud Sacred Monkey Forest Sanctuary', activityEn: 'Ubud Sacred Monkey Forest Sanctuary' },
      { time: '16.15 - 17.30', activity: 'Ubud Palace & Ubud Art Market shopping', activityEn: 'Ubud Palace & Ubud Art Market shopping' },
      { time: '17.30 - 18.30', activity: 'Comfortable drop-off back to your hotel/villa', activityEn: 'Comfortable drop-off back to your hotel/villa' }
    ]
  },
  {
    id: 'uluwatu-sunset',
    category: 'tour',
    title: 'ULUWATU & SUNSET',
    titleEn: 'ULUWATU & SUNSET',
    tag: 'Beaches • Temple • Sunset • Kecak Dance',
    duration: '10 Jam',
    durationEn: '10 Hours',
    price: 60,
    priceFormatted: 'USD $60',
    priceNote: '/ mobil (10 jam)',
    priceNoteEn: '/ car (10 hours)',
    allInPrice: 130,
    allInPriceNote: 'minimal 2 orang (Include Ticket)',
    allInPriceNoteEn: 'minimum 2 persons (Include Ticket)',
    allInInclusions: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Include tiket masuk pantai, Uluwatu Temple & Tari Kecak'
    ],
    allInInclusionsEn: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Includes beach entry, Uluwatu Temple & Kecak Fire Dance tickets'
    ],
    rating: 5.0,
    reviewsCount: 312,
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790768100/551bf87a-06ee-4f26-8f8f-c854b502cd31.png',
    description: "Explore Bali's spectacular southern coastline and finish your day with the legendary sunset at Uluwatu Temple.",
    descriptionEn: "Explore Bali's spectacular southern coastline and finish your day with the legendary sunset at Uluwatu Temple.",
    destinations: [
      'Padang Padang Beach',
      'Uluwatu Temple',
      'Kecak Fire Dance',
      'Jimbaran Bay'
    ],
    inclusions: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    exclusions: [
      'Entrance tickets, Kecak Dance tickets, meals and personal expenses (for Car Only option)',
      'Extra hour: USD $5/hour/car'
    ],
    exclusionsEn: [
      'Entrance tickets, Kecak Dance tickets, meals and personal expenses (for Car Only option)',
      'Extra hour: USD $5/hour/car'
    ],
    extraHourNote: 'Extra hour: USD $5/hour/car',
    extraHourNoteEn: 'Extra hour: USD $5/hour/car',
    ctaText: 'BOOK YOUR SUNSET TOUR',
    ctaTextEn: 'BOOK YOUR SUNSET TOUR',
    itinerary: [
      { time: '11.30 - 12.30', activity: 'Hotel / villa pick-up with private air-conditioned car', activityEn: 'Hotel / villa pick-up with private air-conditioned car' },
      { time: '13.00 - 15.00', activity: 'Padang Padang Beach relaxing & swimming', activityEn: 'Padang Padang Beach relaxing & swimming' },
      { time: '16.00 - 18.00', activity: 'Uluwatu Cliff Temple panoramic ocean view', activityEn: 'Uluwatu Cliff Temple panoramic ocean view' },
      { time: '18.00 - 19.00', activity: 'Mesmerizing Sunset Kecak & Fire Dance Performance', activityEn: 'Mesmerizing Sunset Kecak & Fire Dance Performance' },
      { time: '19.30 - 20.45', activity: 'Romantic fresh seafood dinner at Jimbaran Bay (optional)', activityEn: 'Romantic fresh seafood dinner at Jimbaran Bay (optional)' },
      { time: '21.00 - 22.00', activity: 'Comfortable drop-off back to your hotel/villa', activityEn: 'Comfortable drop-off back to your hotel/villa' }
    ]
  },
  {
    id: 'lempuyang-temple',
    category: 'tour',
    title: 'LEMPUYANG TEMPLE',
    titleEn: 'LEMPUYANG TEMPLE',
    tag: 'The Iconic Gates of Heaven',
    duration: '10 Jam',
    durationEn: '10 Hours',
    price: 60,
    priceFormatted: 'USD $60',
    priceNote: '/ mobil (10 jam)',
    priceNoteEn: '/ car (10 hours)',
    allInPrice: 110,
    allInPriceNote: 'minimal 2 orang (Include Ticket)',
    allInPriceNoteEn: 'minimum 2 persons (Include Ticket)',
    allInInclusions: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Include tiket masuk Lempuyang Temple, shuttle & Tirta Gangga'
    ],
    allInInclusionsEn: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Includes Lempuyang Temple entry, shuttle service & Tirta Gangga tickets'
    ],
    rating: 4.9,
    reviewsCount: 198,
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767054/young-woman-standing-temple-gates-lempuyang-luhur-temple-bali-indonesia-vintage-tone-scaled_n7cmrt.webp',
    description: "Journey through the stunning landscapes of East Bali and visit the famous Lempuyang Temple, one of Bali's most iconic cultural landmarks.",
    descriptionEn: "Journey through the stunning landscapes of East Bali and visit the famous Lempuyang Temple, one of Bali's most iconic cultural landmarks.",
    destinations: [
      'Lempuyang Temple – Gates of Heaven',
      'Tirta Gangga Water Palace',
      'Traditional East Bali villages',
      'Beautiful mountain landscapes',
      'Optional coffee plantation'
    ],
    inclusions: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    exclusions: [
      'Temple entrance, shuttle service, meals and personal expenses',
      'Extra hour: USD $5/hour/car'
    ],
    exclusionsEn: [
      'Temple entrance, shuttle service, meals and personal expenses',
      'Extra hour: USD $5/hour/car'
    ],
    surchargeNote: 'EAST BALI SURCHARGE: +USD $15/car (Sudah termasuk dalam tarif)',
    surchargeNoteEn: 'EAST BALI SURCHARGE: +USD $15/car (Included in base rate)',
    extraHourNote: 'Extra hour: USD $5/hour/car',
    extraHourNoteEn: 'Extra hour: USD $5/hour/car',
    ctaText: 'BOOK YOUR EAST BALI ADVENTURE',
    ctaTextEn: 'BOOK YOUR EAST BALI ADVENTURE',
    itinerary: [
      { time: '05.00 - 06.30', activity: 'Early hotel / villa pick-up for best photography queues', activityEn: 'Early hotel / villa pick-up for best photography queues' },
      { time: '08.00 - 11.00', activity: 'Lempuyang Temple – Iconic Gates of Heaven & Mount Agung view', activityEn: 'Lempuyang Temple – Iconic Gates of Heaven & Mount Agung view' },
      { time: '11.30 - 13.00', activity: 'Tirta Gangga Water Palace (Sacred koi fish pools & stepping stones)', activityEn: 'Tirta Gangga Water Palace (Sacred koi fish pools & stepping stones)' },
      { time: '13.15 - 14.15', activity: 'Traditional East Bali lunch overlooking rolling green hills', activityEn: 'Traditional East Bali lunch overlooking rolling green hills' },
      { time: '14.30 - 15.30', activity: 'Traditional East Bali villages & authentic coffee plantation', activityEn: 'Traditional East Bali villages & authentic coffee plantation' },
      { time: '16.00 - 18.00', activity: 'Scenic drive back through lush mountain landscapes & hotel drop-off', activityEn: 'Scenic drive back through lush mountain landscapes & hotel drop-off' }
    ]
  },
  {
    id: 'lovina-dolphin-experience',
    category: 'tour',
    title: 'LOVINA DOLPHIN EXPERIENCE',
    titleEn: 'LOVINA DOLPHIN EXPERIENCE',
    tag: 'Sunrise • Dolphins • Waterfalls • North Bali',
    duration: '10 Jam',
    durationEn: '10 Hours',
    price: 75,
    priceFormatted: 'USD $75',
    priceNote: '/ mobil (10 jam)',
    priceNoteEn: '/ car (10 hours)',
    allInPrice: 130,
    allInPriceNote: 'minimal 2 orang (Include Ticket)',
    allInPriceNoteEn: 'minimum 2 persons (Include Ticket)',
    allInInclusions: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Include Dolphin boat, tiket Banyumala Waterfall & Ulun Danu Beratan'
    ],
    allInInclusionsEn: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Includes Dolphin boat, Banyumala Waterfall & Ulun Danu Beratan tickets'
    ],
    rating: 5.0,
    reviewsCount: 174,
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790771271/13fb44ac-cc1d-435e-8c79-3752721610b5.png',
    description: 'Wake up early and experience the magic of Lovina, famous for its beautiful sunrise and dolphin-watching experience.',
    descriptionEn: 'Wake up early and experience the magic of Lovina, famous for its beautiful sunrise and dolphin-watching experience.',
    destinations: [
      'Lovina Beach',
      'Sunrise dolphin watching',
      'Traditional boat experience',
      'Banyumala Waterfall',
      'Ulun Danu Beratan'
    ],
    inclusions: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    exclusions: [
      'Dolphin boat, entrance tickets, meals and personal expenses (for Car Only option)',
      'Extra hour: USD $5/hour/car'
    ],
    exclusionsEn: [
      'Dolphin boat, entrance tickets, meals and personal expenses (for Car Only option)',
      'Extra hour: USD $5/hour/car'
    ],
    surchargeNote: 'NORTH BALI TRANSFER: Sudah termasuk dalam tarif USD $75/mobil',
    surchargeNoteEn: 'NORTH BALI TRANSFER: Already included in USD $75/car rate',
    extraHourNote: 'Extra hour: USD $5/hour/car',
    extraHourNoteEn: 'Extra hour: USD $5/hour/car',
    ctaText: 'BOOK YOUR LOVINA EXPERIENCE',
    ctaTextEn: 'BOOK YOUR LOVINA EXPERIENCE',
    itinerary: [
      { time: '03.00 - 04.30', activity: 'Early hotel / villa pick-up with private air-conditioned car', activityEn: 'Early hotel / villa pick-up with private air-conditioned car' },
      { time: '05.45 - 08.00', activity: 'Lovina Beach traditional boat & Sunrise dolphin watching at open sea', activityEn: 'Lovina Beach traditional boat & Sunrise dolphin watching at open sea' },
      { time: '09.30 - 11.30', activity: 'Banyumala Twin Waterfall trek & refreshing natural pool', activityEn: 'Banyumala Twin Waterfall trek & refreshing natural pool' },
      { time: '12.30 - 14.30', activity: 'Ulun Danu Beratan Lake Temple in Bedugul & lunch', activityEn: 'Ulun Danu Beratan Lake Temple in Bedugul & lunch' },
      { time: '15.00 - 17.00', activity: 'Scenic drive back through Bedugul mountain pass & hotel drop-off', activityEn: 'Scenic drive back through Bedugul mountain pass & hotel drop-off' }
    ]
  },
  {
    id: 'jatiluwih-rice-terraces',
    category: 'tour',
    title: 'JATILUWIH RICE TERRACES',
    titleEn: 'JATILUWIH RICE TERRACES',
    tag: 'UNESCO Heritage • Rice Terraces • Nature',
    duration: '10 Jam',
    durationEn: '10 Hours',
    price: 65,
    priceFormatted: 'USD $65',
    priceNote: '/ mobil (10 jam)',
    priceNoteEn: '/ car (10 hours)',
    allInPrice: 110,
    allInPriceNote: 'minimal 2 orang (Include Ticket)',
    allInPriceNoteEn: 'minimum 2 persons (Include Ticket)',
    allInInclusions: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Include tiket masuk Jatiluwih, Batukaru Temple & Ulun Danu Beratan'
    ],
    allInInclusionsEn: [
      'Private air-conditioned car, English-speaking driver & fuel',
      'Mineral water included & Hotel pick-up/drop-off',
      'Includes Jatiluwih, Batukaru Temple & Ulun Danu Beratan tickets'
    ],
    rating: 5.0,
    reviewsCount: 226,
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790771595/3fa8842f-aa2a-4672-b70c-fbabe682af19.png',
    description: 'Escape the busy tourist areas and discover the peaceful countryside of Bali at the spectacular Jatiluwih Rice Terraces.',
    descriptionEn: 'Escape the busy tourist areas and discover the peaceful countryside of Bali at the spectacular Jatiluwih Rice Terraces.',
    destinations: [
      'Jatiluwih Rice Terraces',
      'Batukaru Temple',
      'Coffee plantation',
      'Ulun Danu Beratan'
    ],
    inclusions: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off'
    ],
    exclusions: [
      'Entrance tickets, meals and personal expenses',
      'Extra hour: USD $5/hour/car'
    ],
    exclusionsEn: [
      'Entrance tickets, meals and personal expenses',
      'Extra hour: USD $5/hour/car'
    ],
    surchargeNote: 'NORTH/WEST BALI SURCHARGE: +USD $15/car where applicable',
    surchargeNoteEn: 'NORTH/WEST BALI SURCHARGE: +USD $15/car where applicable',
    extraHourNote: 'Extra hour: USD $5/hour/car',
    extraHourNoteEn: 'Extra hour: USD $5/hour/car',
    ctaText: 'BOOK YOUR JATILUWIH TOUR',
    ctaTextEn: 'BOOK YOUR JATILUWIH TOUR',
    itinerary: [
      { time: '08.00 - 09.00', activity: 'Hotel pick-up with comfortable private air-conditioned car', activityEn: 'Hotel pick-up with comfortable private air-conditioned car' },
      { time: '10.00 - 11.30', activity: 'Ulun Danu Beratan Temple & misty mountain lake', activityEn: 'Ulun Danu Beratan Temple & misty mountain lake' },
      { time: '12.00 - 14.30', activity: 'Jatiluwih UNESCO Rice Terraces walk & panoramic lunch', activityEn: 'Jatiluwih UNESCO Rice Terraces walk & panoramic lunch' },
      { time: '15.00 - 16.15', activity: 'Pura Luhur Batukaru sacred rainforest temple', activityEn: 'Pura Luhur Batukaru sacred rainforest temple' },
      { time: '16.30 - 17.30', activity: 'Authentic Balinese spice garden & coffee tasting', activityEn: 'Authentic Balinese spice garden & coffee tasting' },
      { time: '17.30 - 19.00', activity: 'Comfortable drop-off back to your hotel/villa', activityEn: 'Comfortable drop-off back to your hotel/villa' }
    ]
  },
  {
    id: 'jeep-tour',
    category: 'tour',
    title: 'MOUNT BATUR JEEP TOUR',
    titleEn: 'MOUNT BATUR JEEP TOUR',
    tag: '4WD Sunrise • Black Lava • Kintamani',
    duration: '10 Jam',
    durationEn: '10 Hours',
    price: 65,
    priceFormatted: 'USD $65',
    priceNote: '/ mobil (10 jam)',
    priceNoteEn: '/ car (10 hours)',
    allInPrice: 160,
    allInPriceNote: 'minimal 2 orang (Include Ticket & 4WD Jeep)',
    allInPriceNoteEn: 'minimum 2 persons (Include Ticket & 4WD Jeep)',
    allInInclusions: [
      'Antar-jemput mobil privat ber-AC, driver & BBM',
      'Air mineral gratis (Mineral water)',
      'Include unit 4WD Jeep Gunung Batur & tiket masuk Kintamani'
    ],
    allInInclusionsEn: [
      'Private AC car hotel transfers, English-speaking driver & fuel',
      'Mineral water included',
      'Includes 4WD Mount Batur Jeep unit & Kintamani entrance tickets'
    ],
    rating: 5.0,
    reviewsCount: 215,
    image: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565343/2fe9443a-db31-4e05-a8d1-b0eb2bc01c1f.png',
    galleryImages: [
      'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565343/2fe9443a-db31-4e05-a8d1-b0eb2bc01c1f.png',
      'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565356/31c82147-d0ee-429a-b7d9-92857a93d86a.png',
      'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565614/f4516e60-7128-4390-b152-0b4bac3fc3b1.png',
      'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565629/4b7a9ae4-f48e-496e-b70a-acee7846c255.png'
    ],
    description: 'Rasakan petualangan seru menembus lautan awan Gunung Batur dan hamparan eksotis Black Lava menggunakan mobil 4WD Jeep klasik tanpa perlu mendaki. Dilengkapi antar-jemput mobil privat ber-AC dari hotel dan driver ramah yang siap mengabadikan momen terbaik Anda.',
    descriptionEn: 'Experience an exhilarating 4WD classic Jeep adventure up to Mount Batur sunrise viewpoint and the dramatic Black Lava volcanic fields without any strenuous hiking. Includes private air-conditioned hotel pick-up & drop-off and photo assistance.',
    destinations: [
      'Mount Batur Sunrise Point',
      'Black Lava Volcanic Field',
      'Black Sand Dunes Kintamani',
      '4WD Classic Jeep Adventure',
      'Kintamani Scenic Café',
      'Natural Hot Spring (Optional)'
    ],
    inclusions: [
      'Antar-jemput mobil privat ber-AC dari hotel/villa',
      'Driver berpengalaman berbahasa Inggris',
      'BBM sudah termasuk',
      'Air mineral gratis (Mineral water)',
      'Bantuan foto & video estetik di spot Jeep'
    ],
    inclusionsEn: [
      'Private air-conditioned hotel/villa pick-up & drop-off',
      'English-speaking private driver',
      'Fuel included',
      'Mineral water included',
      'Photo & video assistance at Jeep viewpoints'
    ],
    exclusions: [
      'Sewa unit 4WD Jeep Gunung Batur (dibantu reservasi oleh driver), tiket masuk Kintamani, makan & pengeluaran pribadi',
      'Extra hour: USD $5/hour/car'
    ],
    exclusionsEn: [
      '4WD Mount Batur Jeep unit fee (arranged by driver), Kintamani entry tickets, meals and personal expenses',
      'Extra hour: USD $5/hour/car'
    ],
    surchargeNote: 'KINTAMANI / NORTH BALI TRANSFER: Sudah termasuk dalam tarif USD $65/mobil',
    surchargeNoteEn: 'KINTAMANI / NORTH BALI TRANSFER: Already included in USD $65/car rate',
    extraHourNote: 'Extra hour: USD $5/hour/car',
    extraHourNoteEn: 'Extra hour: USD $5/hour/car',
    ctaText: 'BOOK YOUR JEEP TOUR',
    ctaTextEn: 'BOOK YOUR JEEP TOUR',
    itinerary: [
      { time: '03.30 - 04.45', activity: 'Penjemputan pagi di hotel/villa dengan mobil privat ber-AC menuju kaki Gunung Batur', activityEn: 'Early morning hotel/villa pick-up in a private AC car toward Mount Batur basecamp' },
      { time: '05.00 - 05.45', activity: 'Berpindah ke 4WD Classic Jeep dan naik menyusuri jalur vulkanik menuju titik matahari terbit', activityEn: 'Board your 4WD Classic Jeep and ascend the volcanic trail to the sunrise viewpoint' },
      { time: '05.45 - 07.15', activity: 'Menikmati momen sunrise spektakuler di atas lautan awan Gunung Batur & sarapan ringan', activityEn: 'Watch the magical Mount Batur sunrise above the clouds with warm drinks & light breakfast' },
      { time: '07.30 - 09.00', activity: 'Eksplorasi Black Lava & Black Sand sekaligus sesi foto estetik bersama Jeep 4WD', activityEn: 'Explore the dramatic Black Lava & Black Sand fields with iconic 4WD Jeep photography' },
      { time: '09.30 - 11.00', activity: 'Bersantai di kafe panoramik Kintamani atau berendam di Pemandian Air Panas Alami (opsional)', activityEn: 'Relax at a scenic Kintamani café or soak in Batur Natural Hot Spring (optional)' },
      { time: '11.30 - 13.30', activity: 'Mampir ke kebun kopi tradisional Bali & perjalanan nyaman kembali ke hotel/villa Anda', activityEn: 'Optional Balinese coffee tasting stop & comfortable drop-off back to your hotel/villa' }
    ]
  },
  {
    id: 'honeymoon-option-1',
    category: 'honeymoon',
    isHoneymoon: true,
    title: 'HONEYMOON PACKAGE 3 DAYS — OPTION 1',
    titleEn: 'HONEYMOON PACKAGE 3 DAYS — OPTION 1',
    tag: 'Honeymoon 3 Days • Option 1',
    duration: '3 Hari (Private Couple Trip)',
    durationEn: '3 Days (Private Couple Trip)',
    price: 410,
    priceFormatted: 'USD $410',
    priceNote: 'per 2 orang',
    priceNoteEn: 'per 2 persons',
    priceUnit: '/ 2 person',
    priceUnitEn: '/ 2 person',
    rateLabel: 'PAKET HONEYMOON 3 HARI',
    rateLabelEn: '3-DAY HONEYMOON RATE',
    rating: 5.0,
    reviewsCount: 94,
    image: 'https://res.cloudinary.com/caqo7umz/image/upload/v1796974674/honeymoon-bali.png',
    galleryImages: [
      'https://res.cloudinary.com/caqo7umz/image/upload/v1796974674/honeymoon-bali.png',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1787397434/c67903ef-d494-4a2d-8614-e2e2964fc934.png',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767969/558720c6-5250-4840-877f-7baab5c6d63a.png',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790771595/3fa8842f-aa2a-4672-b70c-fbabe682af19.png'
    ],
    description: 'Paket honeymoon 3 hari romantis & seru di Bali untuk 2 orang: mulai dari petualangan Ubud & ATV Ride di hari pertama, panorama Tanah Lot & Jatiluwih di hari kedua, hingga pesona GWK, Pantai Pandawa, Uluwatu, dan relaksasi Balinese Massage durasi 1 jam di hari ketiga.',
    descriptionEn: 'A romantic 3-day Bali honeymoon journey for 2 persons combining Ubud culture & ATV adventure on Day 1, scenic Highlands & Tanah Lot sunset on Day 2, and GWK, Pandawa Beach, Uluwatu & relaxing 1-Hour Balinese Massage on Day 3.',
    destinations: [
      'Batuan Temple',
      'ATV Ride',
      'Royal Palace',
      'Hidden Gem',
      'Ulun Danu Temple',
      'Jatiluwih',
      'Tanah Lot',
      'GWK',
      'Pandawa Beach',
      'Uluwatu',
      'Balinese Massage (1 Hour)'
    ],
    inclusions: [
      'Mobil privat ber-AC selama 3 hari tour',
      'Driver berpengalaman berbahasa Inggris',
      'BBM sudah termasuk',
      'Air mineral (Mineral water included)',
      'Antar-jemput hotel/villa',
      'Aktivitas ATV Ride & Balinese Massage durasi 1 jam sesuai itinerary'
    ],
    inclusionsEn: [
      'Private air-conditioned car for 3 days',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'ATV Ride & 1-Hour Balinese Massage as per itinerary'
    ],
    exclusions: [
      'Hotel/akomodasi, tiket pesawat, makan siang/malam, dan pengeluaran pribadi',
      'Harga berlaku untuk 2 orang (USD $410 per 2 person)'
    ],
    exclusionsEn: [
      'Hotel/accommodation, flight tickets, meals, and personal expenses',
      'Rate applies per 2 persons (USD $410 per 2 person)'
    ],
    ctaText: 'BOOK HONEYMOON OPTION 1',
    ctaTextEn: 'BOOK HONEYMOON OPTION 1',
    dayByDay: [
      {
        day: 'Hari 1',
        dayEn: 'Day 1',
        title: 'Ubud Trip',
        titleEn: 'Ubud Trip',
        spots: ['Batuan Temple', 'ATV Ride', 'Royal Palace']
      },
      {
        day: 'Hari 2',
        dayEn: 'Day 2',
        title: 'Tanah Lot Trip',
        titleEn: 'Tanah Lot Trip',
        spots: ['Hidden Gem', 'Ulun Danu Temple', 'Jatiluwih', 'Tanah Lot']
      },
      {
        day: 'Hari 3',
        dayEn: 'Day 3',
        title: 'South Bali & Relaxation',
        titleEn: 'South Bali & Relaxation',
        spots: ['GWK', 'Pandawa Beach', 'Uluwatu', 'Balinese Massage (1 Hour)']
      }
    ],
    itinerary: [
      { time: 'Day 1 — Ubud Trip', activity: 'Batuan Temple • ATV Ride • Royal Palace (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Batuan Temple • ATV Ride • Royal Palace (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 2 — Tanah Lot Trip', activity: 'Hidden Gem • Ulun Danu Temple • Jatiluwih • Tanah Lot (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Hidden Gem • Ulun Danu Temple • Jatiluwih • Tanah Lot (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 3 — South Bali', activity: 'GWK • Pandawa Beach • Uluwatu • Balinese Massage (1 Hour) (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'GWK • Pandawa Beach • Uluwatu • Balinese Massage (1 Hour) (includes private AC car, driver, fuel & mineral water)' }
    ]
  },
  {
    id: 'honeymoon-option-2',
    category: 'honeymoon',
    isHoneymoon: true,
    title: 'HONEYMOON PACKAGE 3 DAYS — OPTION 2',
    titleEn: 'HONEYMOON PACKAGE 3 DAYS — OPTION 2',
    tag: 'Honeymoon 3 Days • Option 2',
    duration: '3 Hari (Private Couple Trip)',
    durationEn: '3 Days (Private Couple Trip)',
    price: 410,
    priceFormatted: 'USD $410',
    priceNote: 'per 2 orang',
    priceNoteEn: 'per 2 persons',
    priceUnit: '/ 2 person',
    priceUnitEn: '/ 2 person',
    rateLabel: 'PAKET HONEYMOON 3 HARI',
    rateLabelEn: '3-DAY HONEYMOON RATE',
    rating: 5.0,
    reviewsCount: 88,
    image: 'https://res.cloudinary.com/caqo7umz/image/upload/v1796974689/01995d6a-1c5d-4edd-b933-7eed519e05ad.png',
    galleryImages: [
      'https://res.cloudinary.com/caqo7umz/image/upload/v1796974689/01995d6a-1c5d-4edd-b933-7eed519e05ad.png',
      'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565492/26237fb6-12f8-4bae-958f-152c4a71f59b.png',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767969/558720c6-5250-4840-877f-7baab5c6d63a.png',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790771595/3fa8842f-aa2a-4672-b70c-fbabe682af19.png'
    ],
    description: 'Paket honeymoon 3 hari berkesan untuk 2 orang menjelajahi gerbang ikonik East Bali (Lempuyang Temple, Tirta Gangga, Taman Ujung), petualangan Swing & Rafting di Ubud, hingga keindahan Ulun Danu, Jatiluwih, dan sunset Tanah Lot.',
    descriptionEn: 'An unforgettable 3-day Bali honeymoon itinerary for 2 persons covering East Bali iconic palaces & Lempuyang Gates of Heaven on Day 1, Ubud Swing & Rafting on Day 2, and Ulun Danu, Jatiluwih & Tanah Lot on Day 3.',
    destinations: [
      'Lempuyang Temple',
      'Tirta Gangga',
      'Taman Ujung',
      'Batuan Temple',
      'Royal Palace',
      'Swing',
      'Rafting',
      'Hidden Gem',
      'Ulun Danu',
      'Jatiluwih',
      'Tanah Lot'
    ],
    inclusions: [
      'Mobil privat ber-AC selama 3 hari tour',
      'Driver berpengalaman berbahasa Inggris',
      'BBM sudah termasuk',
      'Air mineral (Mineral water included)',
      'Antar-jemput hotel/villa',
      'Aktivitas Bali Swing & Rafting sesuai itinerary'
    ],
    inclusionsEn: [
      'Private air-conditioned car for 3 days',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'Bali Swing & Rafting adventure as per itinerary'
    ],
    exclusions: [
      'Hotel/akomodasi, tiket pesawat, makan siang/malam, dan pengeluaran pribadi',
      'Harga berlaku untuk 2 orang (USD $410 per 2 person)'
    ],
    exclusionsEn: [
      'Hotel/accommodation, flight tickets, meals, and personal expenses',
      'Rate applies per 2 persons (USD $410 per 2 person)'
    ],
    ctaText: 'BOOK HONEYMOON OPTION 2',
    ctaTextEn: 'BOOK HONEYMOON OPTION 2',
    dayByDay: [
      {
        day: 'Hari 1',
        dayEn: 'Day 1',
        title: 'East Bali Heritage',
        titleEn: 'East Bali Heritage',
        spots: ['Lempuyang Temple', 'Tirta Gangga', 'Taman Ujung']
      },
      {
        day: 'Hari 2',
        dayEn: 'Day 2',
        title: 'Ubud Culture & Adventure',
        titleEn: 'Ubud Culture & Adventure',
        spots: ['Batuan Temple', 'Royal Palace', 'Swing', 'Rafting']
      },
      {
        day: 'Hari 3',
        dayEn: 'Day 3',
        title: 'Bedugul & Tanah Lot',
        titleEn: 'Bedugul & Tanah Lot',
        spots: ['Hidden Gem', 'Ulun Danu', 'Jatiluwih', 'Tanah Lot']
      }
    ],
    itinerary: [
      { time: 'Day 1 — East Bali', activity: 'Lempuyang Temple • Tirta Gangga • Taman Ujung (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Lempuyang Temple • Tirta Gangga • Taman Ujung (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 2 — Ubud Adventure', activity: 'Batuan Temple • Royal Palace • Swing • Rafting (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Batuan Temple • Royal Palace • Swing • Rafting (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 3 — Tanah Lot Trip', activity: 'Hidden Gem • Ulun Danu • Jatiluwih • Tanah Lot (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Hidden Gem • Ulun Danu • Jatiluwih • Tanah Lot (includes private AC car, driver, fuel & mineral water)' }
    ]
  },
  {
    id: 'honeymoon-option-3',
    category: 'honeymoon',
    isHoneymoon: true,
    title: 'HONEYMOON PACKAGE 3 DAYS — OPTION 3',
    titleEn: 'HONEYMOON PACKAGE 3 DAYS — OPTION 3',
    tag: 'Honeymoon 3 Days • Option 3 (All-In)',
    duration: '3 Hari (Private Couple Trip)',
    durationEn: '3 Days (Private Couple Trip)',
    price: 530,
    priceFormatted: 'USD $530',
    priceNote: 'per 2 pax',
    priceNoteEn: 'per 2 pax',
    priceUnit: '/ 2 pax',
    priceUnitEn: '/ 2 pax',
    rateLabel: 'PAKET HONEYMOON 3 HARI',
    rateLabelEn: '3-DAY HONEYMOON RATE',
    rating: 5.0,
    reviewsCount: 112,
    image: 'https://res.cloudinary.com/caqo7umz/image/upload/v1796975125/667e0d0f-da59-4465-adb6-4892ffdc2cfb.png',
    galleryImages: [
      'https://res.cloudinary.com/caqo7umz/image/upload/v1796975125/667e0d0f-da59-4465-adb6-4892ffdc2cfb.png',
      'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565343/2fe9443a-db31-4e05-a8d1-b0eb2bc01c1f.png',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790771271/13fb44ac-cc1d-435e-8c79-3752721610b5.png',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790768100/551bf87a-06ee-4f26-8f8f-c854b502cd31.png'
    ],
    description: 'Paket honeymoon 3 hari terlengkap untuk 2 pax: Jeep Sunrise Mount Batur, Bali Swing, Tirta Empul, Lovina & Air Terjun Banyumala, Watersport (Banana Boat + Jetski), GWK, Tari Kecak Uluwatu, hingga Balinese Massage 1 jam.',
    descriptionEn: 'Our ultimate 3-day Bali honeymoon package for 2 pax featuring Jeep Sunrise, Bali Swing & Tirta Empul on Day 1, Lovina, Banyumala Waterfall & Ulun Danu on Day 2, and Watersport (Banana Boat + Jetski), GWK, Uluwatu Kecak & 1-Hour Balinese Massage on Day 3.',
    destinations: [
      'Tirta Empul',
      'Royal Palace',
      'Swing',
      'Jeep Sunrise',
      'Lovina',
      'Banyumala Waterfall',
      'Ulun Danu',
      'Watersport (Banana Boat + Jetski)',
      'GWK',
      'Uluwatu Kecak',
      'Balinese Massage (1 Hour)'
    ],
    inclusions: [
      'Mobil privat ber-AC selama 3 hari tour',
      'Driver berpengalaman berbahasa Inggris',
      'BBM sudah termasuk',
      'Air mineral (Mineral water included)',
      'Antar-jemput hotel/villa',
      'Jeep Sunrise, Bali Swing, Watersport (Banana Boat + Jetski), Uluwatu Kecak & Balinese Massage 1 jam'
    ],
    inclusionsEn: [
      'Private air-conditioned car for 3 days',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'Jeep Sunrise, Bali Swing, Watersport (Banana Boat + Jetski), Uluwatu Kecak & 1-Hour Balinese Massage'
    ],
    exclusions: [
      'Hotel/akomodasi, tiket pesawat, makan siang/malam, dan pengeluaran pribadi',
      'Harga berlaku untuk 2 pax (USD $530 per 2 pax)'
    ],
    exclusionsEn: [
      'Hotel/accommodation, flight tickets, meals, and personal expenses',
      'Rate applies per 2 pax (USD $530 per 2 pax)'
    ],
    ctaText: 'BOOK HONEYMOON OPTION 3',
    ctaTextEn: 'BOOK HONEYMOON OPTION 3',
    dayByDay: [
      {
        day: 'Hari 1',
        dayEn: 'Day 1',
        title: 'Ubud & Kintamani Sunrise',
        titleEn: 'Ubud & Kintamani Sunrise',
        spots: ['Tirta Empul', 'Royal Palace', 'Swing', 'Jeep Sunrise']
      },
      {
        day: 'Hari 2',
        dayEn: 'Day 2',
        title: 'North Bali & Waterfall',
        titleEn: 'North Bali & Waterfall',
        spots: ['Lovina', 'Banyumala Waterfall', 'Ulun Danu']
      },
      {
        day: 'Hari 3',
        dayEn: 'Day 3',
        title: 'Watersport, Uluwatu & Spa',
        titleEn: 'Watersport, Uluwatu & Spa',
        spots: [
          'Watersport (Banana Boat + Jetski)',
          'GWK',
          'Uluwatu Kecak',
          'Balinese Massage (1 Hour)'
        ]
      }
    ],
    itinerary: [
      { time: 'Day 1 — Ubud & Jeep Sunrise', activity: 'Tirta Empul • Royal Palace • Swing • Jeep Sunrise (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Tirta Empul • Royal Palace • Swing • Jeep Sunrise (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 2 — North Bali', activity: 'Lovina • Banyumala Waterfall • Ulun Danu (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Lovina • Banyumala Waterfall • Ulun Danu (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 3 — Watersport, Kecak & Spa', activity: 'Watersport (Banana Boat + Jetski) • GWK • Uluwatu Kecak • Balinese Massage (1 Hour) (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Watersport (Banana Boat + Jetski) • GWK • Uluwatu Kecak • Balinese Massage (1 Hour) (includes private AC car, driver, fuel & mineral water)' }
    ]
  },
  {
    id: 'nusa-penida-west',
    category: 'nusa-penida',
    isNusaPenida: true,
    currency: 'IDR',
    title: 'NUSA PENIDA — WEST TRIP',
    titleEn: 'NUSA PENIDA — WEST TRIP',
    tag: 'Nusa Penida • West Trip (4 Points)',
    duration: 'Depart 07.30 / 08.30 • Back 16.00 / 16.30',
    durationEn: 'Depart 07.30 / 08.30 • Back 16.00 / 16.30',
    price: 1200000,
    priceFormatted: 'IDR 1.200.000',
    priceNote: '/ pax (All-In FastBoat & Lunch)',
    priceNoteEn: '/ pax (All-In FastBoat & Lunch)',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'PAKET NUSA PENIDA WEST TRIP',
    rateLabelEn: 'NUSA PENIDA WEST TRIP RATE',
    rating: 5.0,
    reviewsCount: 342,
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767095/perfect-view-kelingking-beach-nusa-penida-island-indonesia-scaled_h8ni6e.webp',
    galleryImages: [
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767095/perfect-view-kelingking-beach-nusa-penida-island-indonesia-scaled_h8ni6e.webp',
      'https://images.unsplash.com/photo-1574140730141-3023d07a0bc0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580100586938-02822d99c4a8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1750600795910-850501bf712c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Jelajahi 4 spot ikonik Nusa Penida bagian Barat: Kelingking Beach, Broken Beach, Angel\'s Billabong, dan Crystal Bay. Sudah termasuk antar-jemput hotel, tiket FastBoat PP, mobil AC privat + driver, makan siang restoran (A\'la Carte), tiket masuk, retribusi, asuransi FastBoat, dan air mineral.',
    descriptionEn: 'Explore the 4 iconic highlights of West Nusa Penida: Kelingking Beach, Broken Beach, Angel\'s Billabong, and Crystal Bay. Includes Bali hotel pick-up & drop-off, return FastBoat tickets, private AC car + driver, A\'la Carte restaurant lunch, entrance & retribution fees, FastBoat insurance, and mineral water.',
    destinations: [
      'Kelingking Beach',
      'Broken Beach',
      'Angel\'s Billabong',
      'Crystal Bay'
    ],
    inclusions: [
      'Pick up & Drop Hotel (Bali)',
      'Return Ticket FastBoat & Insurance FastBoat',
      'Private Car + Driver (Nusa Penida Island Tour 4 Point)',
      'Lunch at Restaurant (A\'la Carte)',
      'Parking Fee, Retribution Ticket & Entrance Ticket Destinations',
      'Documentation by Driver / Guest Phones',
      'Mineral water included'
    ],
    inclusionsEn: [
      'Hotel Pick-up & Drop-off (Bali)',
      'Return FastBoat Ticket & FastBoat Insurance',
      'Private Car + Driver (Island Tour 4 Points)',
      'Lunch at Restaurant (A\'la Carte)',
      'Parking Fee, Retribution Ticket & Destination Entrance Tickets',
      'Documentation by Driver / Guest Phones',
      'Mineral water included'
    ],
    exclusions: [
      'Pengeluaran pribadi dan tipping sukarela',
      'Aktivitas opsional di luar itinerary'
    ],
    exclusionsEn: [
      'Personal expenses and optional gratuities',
      'Optional activities outside the itinerary'
    ],
    ctaText: 'BOOK NUSA PENIDA WEST TRIP',
    ctaTextEn: 'BOOK NUSA PENIDA WEST TRIP',
    itinerary: [
      { time: '06.30 - 07.30', activity: 'Penjemputan di hotel Bali menuju Pelabuhan Sanur & check-in FastBoat (Depart 07.30 / 08.30)', activityEn: 'Hotel pick-up in Bali to Sanur Harbour & FastBoat boarding (Depart 07.30 / 08.30)' },
      { time: '09.15 - 12.00', activity: 'Kelingking Beach, Broken Beach & Angel\'s Billabong island tour bersama driver privat', activityEn: 'Kelingking Beach, Broken Beach & Angel\'s Billabong island tour with private driver' },
      { time: '12.30 - 13.30', activity: 'Makan siang di restoran lokal (A\'la Carte menu)', activityEn: 'Lunch at local restaurant (A\'la Carte menu)' },
      { time: '14.00 - 15.15', activity: 'Bersantai dan menikmati panorama pantai di Crystal Bay', activityEn: 'Relax and enjoy scenic coastal views at Crystal Bay' },
      { time: '16.00 - 17.30', activity: 'Kembali naik FastBoat menuju Sanur (Back 16.00 / 16.30) & pengantaran ke hotel', activityEn: 'Return FastBoat crossing to Sanur (Back 16.00 / 16.30) & hotel drop-off' }
    ]
  },
  {
    id: 'nusa-penida-east',
    category: 'nusa-penida',
    isNusaPenida: true,
    currency: 'IDR',
    title: 'NUSA PENIDA — EAST TRIP',
    titleEn: 'NUSA PENIDA — EAST TRIP',
    tag: 'Nusa Penida • East Trip (4 Points)',
    duration: 'Depart 07.30 / 08.30 • Back 16.00 / 16.30',
    durationEn: 'Depart 07.30 / 08.30 • Back 16.00 / 16.30',
    price: 1200000,
    priceFormatted: 'IDR 1.200.000',
    priceNote: '/ pax (All-In FastBoat & Lunch)',
    priceNoteEn: '/ pax (All-In FastBoat & Lunch)',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'PAKET NUSA PENIDA EAST TRIP',
    rateLabelEn: 'NUSA PENIDA EAST TRIP RATE',
    rating: 5.0,
    reviewsCount: 278,
    image: 'https://images.unsplash.com/photo-1725591080289-55d487abe5ca?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1725591080289-55d487abe5ca?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1750600795910-850501bf712c?auto=format&fit=crop&w=1200&q=80',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767095/perfect-view-kelingking-beach-nusa-penida-island-indonesia-scaled_h8ni6e.webp',
      'https://images.unsplash.com/photo-1580100586938-02822d99c4a8?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Nikmati keindahan spektakuler Nusa Penida Timur: Atuh Beach, Diamond Beach, Tree House Molenteng, dan Raja Lima. Paket lengkap termasuk antar-jemput hotel, tiket FastBoat PP, mobil AC privat + driver, makan siang restoran (A\'la Carte), tiket masuk, retribusi, asuransi FastBoat, dan air mineral.',
    descriptionEn: 'Discover the breathtaking East Coast of Nusa Penida: Atuh Beach, Diamond Beach, Tree House Molenteng, and Raja Lima. All-inclusive package with Bali hotel pick-up & drop-off, return FastBoat tickets, private AC car + driver, A\'la Carte lunch, all destination entrance & retribution fees, FastBoat insurance, and mineral water.',
    destinations: [
      'Atuh Beach',
      'Diamond Beach',
      'Tree House Molenteng',
      'Raja Lima'
    ],
    inclusions: [
      'Pick up & Drop Hotel (Bali)',
      'Return Ticket FastBoat & Insurance FastBoat',
      'Private Car + Driver (Nusa Penida Island Tour 4 Point)',
      'Lunch at Restaurant (A\'la Carte)',
      'Parking Fee, Retribution Ticket & Entrance Ticket Destinations',
      'Documentation by Driver / Guest Phones',
      'Mineral water included'
    ],
    inclusionsEn: [
      'Hotel Pick-up & Drop-off (Bali)',
      'Return FastBoat Ticket & FastBoat Insurance',
      'Private Car + Driver (Island Tour 4 Points)',
      'Lunch at Restaurant (A\'la Carte)',
      'Parking Fee, Retribution Ticket & Destination Entrance Tickets',
      'Documentation by Driver / Guest Phones',
      'Mineral water included'
    ],
    exclusions: [
      'Pengeluaran pribadi dan tipping sukarela',
      'Foto spot opsional di Tree House bila ada antrean berbayar tambahan'
    ],
    exclusionsEn: [
      'Personal expenses and optional gratuities',
      'Optional extra photo-spot fees if applicable'
    ],
    ctaText: 'BOOK NUSA PENIDA EAST TRIP',
    ctaTextEn: 'BOOK NUSA PENIDA EAST TRIP',
    itinerary: [
      { time: '06.30 - 07.30', activity: 'Penjemputan di hotel Bali menuju Pelabuhan Sanur & keberangkatan FastBoat (07.30 / 08.30)', activityEn: 'Hotel pick-up in Bali to Sanur Harbour & FastBoat departure (07.30 / 08.30)' },
      { time: '09.30 - 12.15', activity: 'Eksplorasi Tree House Molenteng, Raja Lima (Thousand Islands) & Diamond Beach', activityEn: 'Explore Tree House Molenteng, Raja Lima (Thousand Islands) & Diamond Beach' },
      { time: '12.30 - 13.30', activity: 'Makan siang di restoran (A\'la Carte menu)', activityEn: 'Lunch at restaurant (A\'la Carte menu)' },
      { time: '13.45 - 15.00', activity: 'Mengunjungi Atuh Beach dan menikmati pemandangan tebing laut timur', activityEn: 'Visit Atuh Beach and enjoy dramatic eastern ocean cliff views' },
      { time: '16.00 - 17.30', activity: 'Kembali naik FastBoat menuju Sanur (16.00 / 16.30) & antar kembali ke hotel', activityEn: 'Return FastBoat crossing to Sanur (16.00 / 16.30) & hotel drop-off' }
    ]
  },
  {
    id: 'nusa-penida-mix',
    category: 'nusa-penida',
    isNusaPenida: true,
    currency: 'IDR',
    title: 'NUSA PENIDA — MIX WEST & EAST',
    titleEn: 'NUSA PENIDA — MIX WEST & EAST',
    tag: 'Nusa Penida • Mix Trip (5 Points)',
    duration: 'Depart 07.30 • Back 16.00',
    durationEn: 'Depart 07.30 • Back 16.00',
    price: 1400000,
    priceFormatted: 'IDR 1.400.000',
    priceNote: '/ pax (All-In 5 Destinations)',
    priceNoteEn: '/ pax (All-In 5 Destinations)',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'PAKET NUSA PENIDA MIX TRIP',
    rateLabelEn: 'NUSA PENIDA MIX TRIP RATE',
    rating: 5.0,
    reviewsCount: 415,
    image: 'https://images.unsplash.com/photo-1574140730141-3023d07a0bc0?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1574140730141-3023d07a0bc0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1725591080289-55d487abe5ca?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580100586938-02822d99c4a8?auto=format&fit=crop&w=1200&q=80',
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1790767095/perfect-view-kelingking-beach-nusa-penida-island-indonesia-scaled_h8ni6e.webp'
    ],
    description: 'Kombinasi terbaik Nusa Penida Barat & Timur dalam 1 hari penuh (5 destinasi): Tree House Molenteng, Diamond Beach, Kelingking Beach, Broken Beach, dan Angel\'s Billabong. Sudah termasuk antar-jemput hotel, tiket FastBoat PP, mobil AC privat + driver, makan siang, tiket masuk & retribusi, asuransi, dan air mineral.',
    descriptionEn: 'The ultimate 1-day Mix West & East Nusa Penida tour covering 5 iconic points: Tree House Molenteng, Diamond Beach, Kelingking Beach, Broken Beach, and Angel\'s Billabong. Includes Bali hotel transfers, return FastBoat, private AC car + driver, lunch, all entrance & retribution tickets, insurance, and mineral water.',
    destinations: [
      'Tree House Molenteng',
      'Diamond Beach',
      'Kelingking Beach',
      'Broken Beach',
      'Angel\'s Billabong'
    ],
    inclusions: [
      'Pick up & Drop Hotel (Bali)',
      'Return Ticket FastBoat & Insurance FastBoat',
      'Private Car + Driver (Island Tour 5 Point)',
      'Lunch at Restaurant',
      'Parking Fee, Retribution Ticket & Entrance Fee Destinations',
      'Documentation by Driver / Guest Phones',
      'Mineral water included'
    ],
    inclusionsEn: [
      'Hotel Pick-up & Drop-off (Bali)',
      'Return FastBoat Ticket & FastBoat Insurance',
      'Private Car + Driver (Island Tour 5 Points)',
      'Lunch at Restaurant',
      'Parking Fee, Retribution Ticket & Destination Entrance Fees',
      'Documentation by Driver / Guest Phones',
      'Mineral water included'
    ],
    exclusions: [
      'Pengeluaran pribadi dan tipping sukarela'
    ],
    exclusionsEn: [
      'Personal expenses and optional gratuities'
    ],
    ctaText: 'BOOK NUSA PENIDA MIX TRIP',
    ctaTextEn: 'BOOK NUSA PENIDA MIX TRIP',
    itinerary: [
      { time: '06.15 - 07.30', activity: 'Penjemputan di hotel Bali & keberangkatan FastBoat pukul 07.30 dari Sanur', activityEn: 'Bali hotel pick-up & 07.30 FastBoat departure from Sanur' },
      { time: '09.15 - 11.45', activity: 'Mengunjungi sisi Timur: Tree House Molenteng & Diamond Beach', activityEn: 'Visit East Coast highlights: Tree House Molenteng & Diamond Beach' },
      { time: '12.15 - 13.15', activity: 'Makan siang di restoran lokal', activityEn: 'Lunch at local restaurant' },
      { time: '13.30 - 15.30', activity: 'Eksplorasi sisi Barat: Kelingking Beach, Broken Beach & Angel\'s Billabong', activityEn: 'Explore West Coast highlights: Kelingking Beach, Broken Beach & Angel\'s Billabong' },
      { time: '16.00 - 17.30', activity: 'FastBoat kembali ke Sanur pukul 16.00 & antar ke hotel Bali', activityEn: 'Return FastBoat at 16.00 to Sanur & drop-off at your Bali hotel' }
    ]
  },
  {
    id: 'nusa-penida-special-snorkeling',
    category: 'nusa-penida',
    isNusaPenida: true,
    priceOnRequest: true,
    title: 'NUSA PENIDA — WEST + SNORKELING',
    titleEn: 'NUSA PENIDA — WEST + SNORKELING',
    tag: 'Special Package • 3 Island + 4 Snorkeling',
    duration: 'Depart 07.30 • Back 16.00',
    durationEn: 'Depart 07.30 • Back 16.00',
    price: 0,
    priceFormatted: 'Best Rate',
    priceNote: 'Hubungi WhatsApp untuk harga terbaik',
    priceNoteEn: 'Contact WhatsApp for best deal',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'SPECIAL PACKAGE (WEST + SNORKELING)',
    rateLabelEn: 'SPECIAL PACKAGE (WEST + SNORKELING)',
    rating: 5.0,
    reviewsCount: 196,
    image: 'https://images.unsplash.com/photo-1656050022079-709dc6130b3d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1656050022079-709dc6130b3d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1574140730141-3023d07a0bc0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580100586938-02822d99c4a8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1718511953243-d6e7f7c976e1?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Paket spesial gabungan Island Tour Nusa Penida Barat (3 Point) + Snorkeling 4 Point! Sudah termasuk tiket FastBoat PP, mobil privat + driver, peralatan snorkeling sharing, makan siang A\'la Carte, dokumentasi bawah air, retribusi, asuransi kapal, dan air mineral.',
    descriptionEn: 'Special combo package combining West Nusa Penida Island Tour (3 Points) + 4-Point Snorkeling! Includes return FastBoat ticket, private car + driver, sharing snorkeling + equipment, A\'la Carte restaurant lunch, underwater documentation, parking & retribution ticket, boat insurance, and mineral water.',
    destinations: [
      'Snorkeling 4 Points (Manta Bay / Crystal / Gamat / Wall)',
      'Kelingking Beach',
      'Broken Beach',
      'Angel\'s Billabong'
    ],
    inclusions: [
      'Return Ticket Fast Boat & Insurance Boat',
      'Private Car + Driver (Island Tour 3 Point)',
      'Sharing Snorkeling 4 Point + Equipment',
      'Lunch at Restaurant (A\'la Carte)',
      'Parking Fee + Retribution Ticket',
      'Documentation Underwater',
      'Mineral water included'
    ],
    inclusionsEn: [
      'Return Fast Boat Ticket & Boat Insurance',
      'Private Car + Driver (Island Tour 3 Points)',
      'Sharing Snorkeling 4 Points + Equipment',
      'Lunch at Restaurant (A\'la Carte)',
      'Parking Fee + Retribution Ticket',
      'Underwater Documentation',
      'Mineral water included'
    ],
    exclusions: [
      'Pengeluaran pribadi dan tipping sukarela'
    ],
    exclusionsEn: [
      'Personal expenses and optional gratuities'
    ],
    ctaText: 'INQUIRE SPECIAL PACKAGE',
    ctaTextEn: 'INQUIRE SPECIAL PACKAGE',
    itinerary: [
      { time: '07.30 - 08.30', activity: 'Berangkat dari Pelabuhan Sanur dengan FastBoat menuju Nusa Penida', activityEn: 'Depart Sanur Harbour by FastBoat to Nusa Penida' },
      { time: '09.00 - 11.30', activity: 'Sharing Snorkeling 4 Point bersama perlengkapan lengkap & dokumentasi bawah air', activityEn: '4-Point Sharing Snorkeling with full gear & underwater documentation' },
      { time: '12.00 - 13.00', activity: 'Makan siang di restoran (A\'la Carte)', activityEn: 'Lunch at restaurant (A\'la Carte)' },
      { time: '13.15 - 15.30', activity: 'Island Tour 3 Point (Kelingking Beach, Broken Beach & Angel\'s Billabong)', activityEn: '3-Point Island Tour (Kelingking Beach, Broken Beach & Angel\'s Billabong)' },
      { time: '16.00 - 17.00', activity: 'Kembali ke Sanur dengan FastBoat pukul 16.00', activityEn: 'Return FastBoat departure at 16.00 to Sanur' }
    ]
  },
  {
    id: 'nusa-penida-snorkeling',
    category: 'nusa-penida',
    isNusaPenida: true,
    priceOnRequest: true,
    title: 'NUSA PENIDA — SNORKELING PACKAGE',
    titleEn: 'NUSA PENIDA — SNORKELING PACKAGE',
    tag: 'Nusa Penida • 4 Snorkeling Points',
    duration: 'Depart 07.30 / 08.30 • Back 13.30',
    durationEn: 'Depart 07.30 / 08.30 • Back 13.30',
    price: 0,
    priceFormatted: 'Best Rate',
    priceNote: 'Hubungi WhatsApp untuk harga terbaik',
    priceNoteEn: 'Contact WhatsApp for best deal',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'NUSA PENIDA SNORKELING PACKAGE',
    rateLabelEn: 'NUSA PENIDA SNORKELING PACKAGE',
    rating: 5.0,
    reviewsCount: 164,
    image: '/assets/aistudio/image_e223d077.png',
    galleryImages: [
      '/assets/aistudio/image_e223d077.png',
      'https://images.unsplash.com/photo-1656050022079-709dc6130b3d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1718511953243-d6e7f7c976e1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580100586938-02822d99c4a8?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Paket khusus snorkeling 4 titik terbaik di Nusa Penida dengan pemandu profesional, peralatan snorkeling & life jacket, foto bawah air, makan siang restoran, tiket FastBoat PP, retribusi, asuransi kapal, dan air mineral.',
    descriptionEn: 'Dedicated 4-point Nusa Penida snorkeling adventure with snorkeling guide, full gear & life jacket, underwater photos, restaurant lunch, return FastBoat ticket, retribution ticket, boat insurance, and mineral water.',
    destinations: [
      'Sharing Snorkeling 4 Points',
      'Underwater Photo Session',
      'Nusa Penida Marine Sanctuary'
    ],
    inclusions: [
      'Return Ticket Fast Boat & Insurance Boat',
      'Sharing Snorkeling 4 Point + Snorkeling Equipment',
      'Guide Snorkeling & Life Jacket',
      'Lunch at Restaurant',
      'Retribution Ticket',
      'Underwater Photos',
      'Mineral water included'
    ],
    inclusionsEn: [
      'Return Fast Boat Ticket & Boat Insurance',
      'Sharing Snorkeling 4 Points + Snorkeling Equipment',
      'Snorkeling Guide & Life Jacket',
      'Lunch at Restaurant',
      'Retribution Ticket',
      'Underwater Photos',
      'Mineral water included'
    ],
    exclusions: [
      'Pengeluaran pribadi dan tipping sukarela'
    ],
    exclusionsEn: [
      'Personal expenses and optional gratuities'
    ],
    ctaText: 'INQUIRE SNORKELING PACKAGE',
    ctaTextEn: 'INQUIRE SNORKELING PACKAGE',
    itinerary: [
      { time: '07.30 / 08.30', activity: 'Keberangkatan FastBoat dari Sanur menuju Nusa Penida', activityEn: 'FastBoat departure from Sanur Harbour to Nusa Penida' },
      { time: '09.00 - 11.45', activity: 'Sharing Snorkeling di 4 titik terindah bersama pemandu & sesi foto underwater', activityEn: '4-Point Sharing Snorkeling with guide & underwater photo session' },
      { time: '12.00 - 13.00', activity: 'Bilas & makan siang di restoran tepi pantai', activityEn: 'Fresh rinse & lunch at seaside restaurant' },
      { time: '13.30', activity: 'FastBoat kembali menuju Pelabuhan Sanur (Back 13.30)', activityEn: 'Return FastBoat crossing back to Sanur Harbour (Back 13.30)' }
    ]
  },
  {
    id: 'activity-atv-ubud',
    category: 'activity',
    isActivity: true,
    priceOnRequest: true,
    title: 'BALI ATV QUAD BIKE ADVENTURE (UBUD)',
    titleEn: 'BALI ATV QUAD BIKE ADVENTURE (UBUD)',
    tag: 'Activity • Single / Tandem Ride',
    duration: '1.5 - 2 Jam Track (Activity)',
    durationEn: '1.5 - 2 Hours Track (Activity)',
    price: 0,
    priceFormatted: 'Best Rate',
    priceNote: 'Hubungi WhatsApp untuk harga Single / Tandem & Transfer',
    priceNoteEn: 'Contact WhatsApp for Single / Tandem & Transfer rates',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'BALI ACTIVITY • ATV QUAD BIKE',
    rateLabelEn: 'BALI ACTIVITY • ATV QUAD BIKE',
    rating: 5.0,
    reviewsCount: 318,
    image: 'https://images.unsplash.com/photo-1582959746698-660400376dd6?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1582959746698-660400376dd6?auto=format&fit=crop&w=1200&q=80',
      'https://res.klook.com/image/upload/w_1200,q_85/activities/qweiykqz9gjmmwccnlh8.jpg',
      'https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=80,width=1200/tour_img/764a339230fbacf4764c71657971cf427747f3e80e4d9d3ba40fd5982b79ee8e.jpeg',
      'https://dynamic-media.tacdn.com/media/photo-o/2e/f5/2d/28/caption.jpg?w=1200&h=800&s=1'
    ],
    description: 'Pacu adrenalin Anda menyusuri trek hutan tropis, gua terowongan naga, sungai, air terjun, dan pematang sawah Ubud dengan ATV Quad Bike (Single atau Tandem). Sudah termasuk helm & sepatu boots safety, instruktur profesional, makan siang buffet, fasilitas bilas & handuk, asuransi, dan air mineral.',
    descriptionEn: 'Ride an ATV Quad Bike (Single or Tandem) through lush Ubud jungle trails, dragon cave tunnels, muddy river tracks, waterfalls, and rice fields. Includes safety helmet & boots, professional guide, buffet lunch, shower & towel, insurance, and mineral water.',
    destinations: [
      'Ubud Jungle & Mud Track',
      'Dragon Cave Tunnel & Waterfall',
      'Rice Fields & River Crossing',
      'Single or Tandem ATV Ride'
    ],
    inclusions: [
      'Unit ATV Quad Bike (Pilihan Single / Tandem)',
      'Perlengkapan safety lengkap (Helm & Sepatu Boots)',
      'Instruktur & pemandu berpengalaman',
      'Makan siang buffet, loker, kamar mandi & handuk',
      'Asuransi keselamatan & welcome drink',
      'Air mineral (Mineral water included)'
    ],
    inclusionsEn: [
      'ATV Quad Bike unit (Single or Tandem option)',
      'Full safety gear (Helmet & Rubber Boots)',
      'Professional ATV instructors & trail guides',
      'Buffet lunch, locker, shower & clean towel',
      'Activity insurance & welcome drink',
      'Mineral water included'
    ],
    exclusions: [
      'Antar-jemput hotel privat (dapat digabung dengan paket tour atau charter mobil)',
      'Dokumentasi foto/video dari operator & pengeluaran pribadi'
    ],
    exclusionsEn: [
      'Private hotel transfer (available as add-on or paired with day tour)',
      'Optional action photos/video & personal expenses'
    ],
    ctaText: 'BOOK BALI ATV ADVENTURE',
    ctaTextEn: 'BOOK BALI ATV ADVENTURE',
    itinerary: [
      { time: 'Sesi Pagi / Siang', activity: 'Registrasi, welcome drink, dan pemasangan perlengkapan safety (helm & boots)', activityEn: 'Check-in, welcome drink, and safety gear fitting (helmet & boots)' },
      { time: '15 Menit', activity: 'Briefing keselamatan & uji coba berkendara bersama instruktur', activityEn: 'Safety briefing and short practice ride with instructor' },
      { time: '1.5 - 2 Jam', activity: 'Petualangan ATV melintasi hutan, gua terowongan, sungai & air terjun Ubud', activityEn: 'Thrilling ATV trail across jungle, cave tunnel, river & Ubud waterfall' },
      { time: 'Setelah Track', activity: 'Bilas di kamar mandi bersih, handuk, dan menikmati makan siang buffet', activityEn: 'Refreshing shower, clean towel, and Indonesian buffet lunch' }
    ]
  },
  {
    id: 'activity-ayung-rafting',
    category: 'activity',
    isActivity: true,
    priceOnRequest: true,
    title: 'AYUNG RIVER WHITE WATER RAFTING (UBUD)',
    titleEn: 'AYUNG RIVER WHITE WATER RAFTING (UBUD)',
    tag: 'Activity • Class II-III Rapids',
    duration: '2 Jam Rafting Sungai Ayung',
    durationEn: '2 Hours Ayung River Rafting',
    price: 0,
    priceFormatted: 'Best Rate',
    priceNote: 'Hubungi WhatsApp untuk harga terbaik per pax',
    priceNoteEn: 'Contact WhatsApp for best per-pax rate',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'BALI ACTIVITY • AYUNG RAFTING',
    rateLabelEn: 'BALI ACTIVITY • AYUNG RAFTING',
    rating: 5.0,
    reviewsCount: 264,
    image: 'https://images.unsplash.com/photo-1508166466920-f65aa51f727c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1508166466920-f65aa51f727c?auto=format&fit=crop&w=1200&q=80',
      'https://res.klook.com/image/upload/w_1200,q_85/activities/fr6ejt2d3lee5bccrcal.jpg',
      'https://dynamic-media.tacdn.com/media/photo-o/2e/f5/f4/d8/caption.jpg?w=1200&h=800&s=1',
      'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Arungi serunya jeram Sungai Ayung Ubud selama kurang lebih 2 jam melewati ngarai tebing hijau, air terjun tersembunyi, dan ukiran batu relief Bali. Aman untuk pemula maupun keluarga, sudah termasuk perahu & dayung, jaket pelampung, pemandu sungai profesional, makan siang buffet, fasilitas bilas, asuransi, dan air mineral.',
    descriptionEn: 'Paddle down the scenic Ayung River in Ubud for 2 hours through lush rainforest gorges, hidden waterfalls, and carved stone cliff reliefs. Suitable for beginners and families—includes raft & paddles, life jacket, helm, expert river guide, buffet lunch, showers, insurance, and mineral water.',
    destinations: [
      'Ayung River Rapids (10 km Route)',
      'Hidden Jungle Waterfall Stop',
      'Carved Cliff Wall Reliefs',
      'Riverside Buffet Lunch'
    ],
    inclusions: [
      'Sesi Rafting Sungai Ayung (± 2 jam / 10 km)',
      'Perlengkapan safety standar internasional (Helm, Jaket Pelampung & Dayung)',
      'Pemandu arung jeram berpengalaman',
      'Makan siang buffet, tas tahan air, loker, kamar mandi & handuk',
      'Asuransi keselamatan & air mineral (Mineral water included)'
    ],
    inclusionsEn: [
      'Ayung River White Water Rafting session (~2 hours / 10 km)',
      'International-standard safety gear (Helmet, Life Jacket & Paddle)',
      'Experienced certified river guide',
      'Buffet lunch, waterproof dry bag, locker, shower & towel',
      'Activity insurance & mineral water included'
    ],
    exclusions: [
      'Antar-jemput hotel privat (tersedia opsi paket dengan driver)',
      'Foto/video dokumentasi & pengeluaran pribadi'
    ],
    exclusionsEn: [
      'Private hotel transfer (available as add-on with driver)',
      'Optional photo/video package & personal expenses'
    ],
    ctaText: 'BOOK AYUNG RAFTING',
    ctaTextEn: 'BOOK AYUNG RAFTING',
    itinerary: [
      { time: 'Sesi Pagi / Siang', activity: 'Check-in di basecamp Ubud, welcome drink, dan pemasangan helm & life jacket', activityEn: 'Check-in at Ubud basecamp, welcome drink, and helmet & life jacket fitting' },
      { time: '2 Jam', activity: 'Menyusuri jeram Sungai Ayung, berhenti sejenak di spot air terjun tebing', activityEn: 'Navigate Ayung River rapids with a scenic jungle waterfall stop' },
      { time: 'Setelah Finish', activity: 'Mandi bilas air hangat, ganti pakaian, dan makan siang buffet di restoran', activityEn: 'Hot shower, change clothes, and enjoy riverside buffet lunch' }
    ]
  },
  {
    id: 'activity-watersport-benoa',
    category: 'activity',
    isActivity: true,
    priceOnRequest: true,
    title: 'TANJUNG BENOA WATERSPORT PACKAGE',
    titleEn: 'TANJUNG BENOA WATERSPORT PACKAGE',
    tag: 'Activity • Banana Boat, Jetski & Parasailing',
    duration: 'Flexible Games (Nusa Dua)',
    durationEn: 'Flexible Games (Nusa Dua)',
    price: 0,
    priceFormatted: 'Best Rate',
    priceNote: 'Pilih kombinasi permainan (Banana Boat, Jetski, Parasailing, dll)',
    priceNoteEn: 'Choose custom game combo (Banana Boat, Jetski, Parasailing, etc.)',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'BALI ACTIVITY • WATERSPORT',
    rateLabelEn: 'BALI ACTIVITY • WATERSPORT',
    rating: 4.9,
    reviewsCount: 242,
    image: 'https://images.unsplash.com/photo-1505867798796-639ec7e8cdf5?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1505867798796-639ec7e8cdf5?auto=format&fit=crop&w=1200&q=80',
      'https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=80,width=1200/tour_img/5bf1d11daf5d24e055a1aba89d9958432c2918a79764acd7bc56e3f3e3174690.jpg',
      'https://res.klook.com/image/upload/w_1200,q_85/activities/wxept3yzget41zop2ol0.jpg',
      'https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=80,width=1200/tour_img/33617982efe529687d9f8c4c40d5a463d378fc6dc9b07df4cea0b1ec5cee6d3e.jpeg'
    ],
    description: 'Nikmati serunya beragam wahana air di Pantai Tanjung Benoa, Nusa Dua: Banana Boat, Jetski dengan instruktur, Parasailing Adventure, Rolling Donut, Flying Fish, hingga Seawalker. Bebas pilih paket satuan atau kombo hemat, lengkap dengan life jacket, loker, ruang bilas, asuransi, dan air mineral.',
    descriptionEn: 'Enjoy exciting ocean watersports at Tanjung Benoa Beach, Nusa Dua: Banana Boat, Guided Jetski, Parasailing Adventure, Rolling Donut, Flying Fish, and Seawalker. Customize single rides or combo packages—includes life jacket, safety briefing, locker, shower, insurance, and mineral water.',
    destinations: [
      'Banana Boat Ride (15 Mins)',
      'Guided Jetski Ride (15 Mins)',
      'Parasailing Adventure',
      'Rolling Donut / Flying Fish (Optional)'
    ],
    inclusions: [
      'Tiket permainan watersport sesuai pilihan paket (Banana Boat, Jetski, Parasailing, dll)',
      'Jaket pelampung keselamatan & instruktur profesional',
      'Fasilitas loker, kamar bilas & toilet bersih',
      'Asuransi keselamatan wahana air',
      'Air mineral (Mineral water included)'
    ],
    inclusionsEn: [
      'Watersport ride tickets as selected (Banana Boat, Jetski, Parasailing, etc.)',
      'Safety life jacket & experienced watersport instructors',
      'Locker, shower & changing room facilities',
      'Watersport activity insurance',
      'Mineral water included'
    ],
    exclusions: [
      'Antar-jemput hotel (dapat digabung dengan Uluwatu / South Bali Tour)',
      'Makan siang, handuk & dokumentasi pribadi'
    ],
    exclusionsEn: [
      'Hotel transfer (easily combined with Uluwatu or South Bali Tour)',
      'Lunch, towel & optional photo/video service'
    ],
    ctaText: 'BOOK WATERSPORT PACKAGE',
    ctaTextEn: 'BOOK WATERSPORT PACKAGE',
    itinerary: [
      { time: '09.00 - 12.00', activity: 'Kedatangan di Pantai Tanjung Benoa (saat air laut pasang terbaik), registrasi & safety briefing', activityEn: 'Arrive at Tanjung Benoa Beach (optimal morning tide), check-in & safety briefing' },
      { time: '1 - 2 Jam', activity: 'Menikmati permainan watersport pilihan (Banana Boat, Jetski, Parasailing, dll)', activityEn: 'Enjoy your chosen watersports (Banana Boat, Jetski, Parasailing, etc.)' },
      { time: 'Selesai', activity: 'Bilas bersih dan dapat dilanjutkan wisata Bali Selatan / makan siang', activityEn: 'Fresh rinse and optional continuation to South Bali sights or lunch' }
    ]
  },
  {
    id: 'activity-bali-swing',
    category: 'activity',
    isActivity: true,
    priceOnRequest: true,
    title: 'BALI JUNGLE SWING & PHOTO SPOTS (UBUD)',
    titleEn: 'BALI JUNGLE SWING & PHOTO SPOTS (UBUD)',
    tag: 'Activity • Unlimited Swing & Nests',
    duration: '2 - 3 Jam (Ubud Activity)',
    durationEn: '2 - 3 Hours (Ubud Activity)',
    price: 0,
    priceFormatted: 'Best Rate',
    priceNote: 'Hubungi WhatsApp untuk harga tiket & sewa gaun opsional',
    priceNoteEn: 'Contact WhatsApp for swing pass & optional dress rental',
    priceUnit: '/ pax',
    priceUnitEn: '/ pax',
    rateLabel: 'BALI ACTIVITY • JUNGLE SWING',
    rateLabelEn: 'BALI ACTIVITY • JUNGLE SWING',
    rating: 5.0,
    reviewsCount: 289,
    image: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565492/26237fb6-12f8-4bae-958f-152c4a71f59b.png',
    galleryImages: [
      'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565492/26237fb6-12f8-4bae-958f-152c4a71f59b.png',
      'https://images.unsplash.com/photo-1554481923-a6918bd997bc?auto=format&fit=crop&w=1200&q=80',
      'https://dynamic-media.tacdn.com/media/photo-o/2e/f5/52/7d/caption.jpg?w=1200&h=800&s=1',
      'https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=80,width=1200/tour_img/cb7e9cdaf9816481223400c505773861dfb2ebeb8c26aa208ea2fc60451c5b64.png'
    ],
    description: 'Berayun di atas lembah hutan hijau dan terasering sawah Ubud yang ikonik! Nikmati akses ayunan ekstrem tunggal maupun tandem (couple), spot foto sangkar burung (bird nest), sky bed, dan batu tebing estetik dengan harness pengaman ganda, asuransi, dan air mineral.',
    descriptionEn: 'Soar high above lush Ubud tropical canyons and emerald rice terraces! Includes single and tandem jungle swings, iconic bird nests, sky beds, and scenic photo platforms with dual safety harnesses, insurance, and mineral water.',
    destinations: [
      'Extreme & Couple Jungle Swings',
      'Giant Bird Nest Photo Spots',
      'Sky Bed & Canyon View Deck',
      'Optional Balinese Coffee Tasting'
    ],
    inclusions: [
      'Akses ayunan Jungle Swing (Single / Couple Swing)',
      'Semua spot foto estetik (Bird Nest, Sky Bed, Heart Rock)',
      'Sabuk pengaman standar keselamatan & kru foto',
      'Asuransi keselamatan & air mineral (Mineral water included)'
    ],
    inclusionsEn: [
      'Unlimited Jungle Swing access (Single & Couple Swings)',
      'All scenic photo spots (Bird Nests, Sky Bed, Heart Rock)',
      'Certified safety harness & helpful swing crew',
      'Activity insurance & mineral water included'
    ],
    exclusions: [
      'Sewa gaun panjang (flowing dress) & fotografer profesional opsional',
      'Antar-jemput hotel (dapat digabung dengan Ubud Highlights Tour)'
    ],
    exclusionsEn: [
      'Optional flowing dress rental & pro photographer package',
      'Hotel transfer (easily paired with Ubud Highlights Tour)'
    ],
    ctaText: 'BOOK BALI SWING PASS',
    ctaTextEn: 'BOOK BALI SWING PASS',
    itinerary: [
      { time: 'Pagi / Siang', activity: 'Check-in di lokasi Swing Ubud & pemasangan safety harness oleh tim kru', activityEn: 'Check-in at Ubud Swing park & double safety harness fitting by crew' },
      { time: '1 - 2 Jam', activity: 'Menikmati ayunan di atas lembah hijau & sesi foto di spot Bird Nest dan Sky Bed', activityEn: 'Ride canyon swings & capture memorable photos at Bird Nest and Sky Bed spots' },
      { time: 'Opsional', activity: 'Menikmati kopi/teh Bali gratis sambil memandangi hamparan sawah terasering', activityEn: 'Optional Balinese coffee & herbal tea tasting overlooking lush terraces' }
    ]
  }
];

export const HONEYMOON_PACKAGES: TourPackage[] = TOUR_PACKAGES.filter((p) => p.isHoneymoon);
export const NUSA_PENIDA_PACKAGES: TourPackage[] = TOUR_PACKAGES.filter((p) => p.isNusaPenida);
export const ACTIVITY_PACKAGES: TourPackage[] = TOUR_PACKAGES.filter((p) => p.isActivity);

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Michael & Sarah Jenkins',
    from: 'Sydney, Australia',
    comment: 'The Ubud Highlights tour with BaliBestTour was the highlight of our vacation! Our private driver was punctual, knowledgeable, and took amazing photos at Tegalalang and Tegenungan Waterfall. Highly recommended!',
    rating: 5,
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '2',
    name: 'Dimas & Anindya',
    from: 'Jakarta, Indonesia',
    comment: 'Pelayanan private tour BaliBestTour benar-benar bintang lima. Mobil sangat bersih, AC dingin, driver ramah banget dan fleksibel atur waktu di Ubud Monkey Forest & Tirta Empul. Sangat recommended!',
    rating: 5,
    date: '1 bulan lalu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '3',
    name: 'Emma Watson & David',
    from: 'London, UK',
    comment: 'Unbeatable private tour value ($45/car). Clean car, great English-speaking driver, and seamless hotel pick-up. We loved the art market and waterfall!',
    rating: 5,
    date: '3 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: '1',
    title: 'Mount Batur 4WD Jeep Sunrise',
    location: 'Kintamani, Bangli',
    imageUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565343/2fe9443a-db31-4e05-a8d1-b0eb2bc01c1f.png',
    category: 'Jeep Tour & Gunung'
  },
  {
    id: '2',
    title: 'Black Lava Jeep Adventure',
    location: 'Mount Batur, Kintamani',
    imageUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565356/31c82147-d0ee-429a-b7d9-92857a93d86a.png',
    category: 'Jeep Tour & Gunung'
  },
  {
    id: '3',
    title: 'Volcanic Trail Jeep Expedition',
    location: 'Gunung Batur, Bali',
    imageUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565614/f4516e60-7128-4390-b152-0b4bac3fc3b1.png',
    category: 'Jeep Tour & Gunung'
  },
  {
    id: '4',
    title: 'Sunrise Above the Clouds',
    location: 'Mount Batur Viewpoint, Bali',
    imageUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565629/4b7a9ae4-f48e-496e-b70a-acee7846c255.png',
    category: 'Jeep Tour & Gunung'
  },
  {
    id: '5',
    title: 'Bali Jungle Swing Experience',
    location: 'Ubud, Gianyar',
    imageUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565492/26237fb6-12f8-4bae-958f-152c4a71f59b.png',
    category: 'Bali Swing & Alam'
  },
  {
    id: '6',
    title: 'Memorable Bali Tour Moment',
    location: 'Bali, Indonesia',
    imageUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565916/9b371170-ffed-4da4-96e5-1709d92bfae7.png',
    category: 'Momen Wisata'
  },
  {
    id: '7',
    title: 'Happy Guests Exploring Bali',
    location: 'Bali, Indonesia',
    imageUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565961/b556b4e7-a724-4b99-a384-ac684f3acac8.png',
    category: 'Momen Wisata'
  },
  {
    id: '8',
    title: 'Private Tour Experience with BaliBestTour',
    location: 'Bali, Indonesia',
    imageUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796565974/57c7e499-0b1e-49a7-aa31-4dd8f34d96d3.png',
    category: 'Momen Wisata'
  }
];

export const COMPANY_INFO = {
  name: 'BaliBestTour',
  tagline: 'Travel Agency Bali Terpercaya',
  phone: '+62 881-0378-43856',
  whatsapp: '62881037843856',
  phone2: '+62 878-5902-0966',
  whatsapp2: '6287859020966',
  email: 'info@balibesttour.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Perum+Taman+Griya+Graha+Mandiri+Jalan+Mandiri+III+No+17+Jimbaran+Kuta+Selatan+Bali',
  googleReviewsUrl: 'https://www.google.com/search?sca_esv=4724c275248d28cc&hl=en-ID&sxsrf=APpeQntASrqH6tTfspM07XnmoH7xBwXDcw:1791010871347&q=gede+bali+trip+reviews&uds=AJ5uw19FvK8NFgoGuMIksH8tJZVhKUPCC9nt_0g55kZEwznxR8L_UvpHGASw0yppUNwNMklJUPpmh24viiIv96xKSh_mt69fzdWKJWyeeXrP_gOflPiYBLhNIwjjey5F0Pw5zGfm2Ml2ZdR5dtlH9ZXyDQwEQymLQp1ZEQMUPMo4dUTm8bHJcsaLTbP30joWykMT3_7p906yYGAZ9oVl7ckMstU0bkwIlbnEJfp1FujkwJM0Lf2TNC8x6BXcWmY8bZkPbrESPOulgvAUQxnuMdCPP6gU_2LOgE5hHQh63najfhHbKluHJ79tKjZvw72_rcJDxJqe75UuZTL2Q-YtVfcxHkblBSIVAdbOmf_E3jqAPYhhyoQ9BqYdEomfN4fyjOOmKLlE8_FDO-DdCry0CT9BCv4VksMqow&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_2dEln5h9QgVW2vcp-UPv0iBiUApU7eeOO0qRu7t0tZW6ILVJY89pdxj6bjl7zJiT9e83iu3IUnEDTilGeVmKRajylha&sa=X&ved=2ahUKEwiOw5m2o52XAxUTxTgGHfCCLkIQk8gLegQIfxAB&ictx=1&biw=360&bih=739&dpr=2',
  logoUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796564771/682428a7-0ac9-4dd5-8cf9-45a8979a19d4.png',
  address: 'Perum Taman Griya, Ling. Graha Mandiri, Jalan Mandiri III No. 17, Jimbaran, Kuta Selatan, Bali',
  hours: '08:00 - 22:00 WITA (Setiap Hari)'
};

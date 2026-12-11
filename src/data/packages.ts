import { TourPackage, Testimonial, GalleryPhoto } from '../types';

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'ubud-highlights',
    category: 'tour',
    title: 'UBUD HIGHLIGHTS',
    titleEn: 'UBUD HIGHLIGHTS',
    tag: 'Culture • Nature • Tradition',
    duration: 'Hingga 10 Jam (Full Day)',
    durationEn: 'Up to 10 hours',
    price: 65,
    priceFormatted: 'USD $65',
    priceNote: '/ mobil (hingga 10 jam)',
    priceNoteEn: '/ car (up to 10 hours)',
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
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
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
    duration: 'Hingga 10 Jam (Full Day)',
    durationEn: 'Up to 10 hours',
    price: 60,
    priceFormatted: 'USD $60',
    priceNote: '/ mobil (hingga 10 jam)',
    priceNoteEn: '/ car (up to 10 hours)',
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
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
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
    duration: 'Hingga 10 Jam (Full Day)',
    durationEn: 'Up to 10 hours',
    price: 60,
    priceFormatted: 'USD $60',
    priceNote: '/ mobil (hingga 10 jam)',
    priceNoteEn: '/ car (up to 10 hours)',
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
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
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
    duration: 'Hingga 10 Jam (Full Day)',
    durationEn: 'Up to 10 hours',
    price: 75,
    priceFormatted: 'USD $75',
    priceNote: '/ mobil (hingga 10 jam)',
    priceNoteEn: '/ car (up to 10 hours)',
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
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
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
    duration: 'Hingga 10 Jam (Full Day)',
    durationEn: 'Up to 10 hours',
    price: 65,
    priceFormatted: 'USD $65',
    priceNote: '/ mobil (hingga 10 jam)',
    priceNoteEn: '/ car (up to 10 hours)',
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
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
    ],
    inclusionsEn: [
      'Private air-conditioned car',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'Flexible itinerary'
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
    duration: 'Hingga 10 Jam (Full Day)',
    durationEn: 'Up to 10 hours',
    price: 65,
    priceFormatted: 'USD $65',
    priceNote: '/ mobil (hingga 10 jam)',
    priceNoteEn: '/ car (up to 10 hours)',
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
      'Bantuan foto & video estetik di spot Jeep',
      'Jadwal perjalanan fleksibel'
    ],
    inclusionsEn: [
      'Private air-conditioned hotel/villa pick-up & drop-off',
      'English-speaking private driver',
      'Fuel included',
      'Mineral water included',
      'Photo & video assistance at Jeep viewpoints',
      'Flexible itinerary'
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
    description: 'Paket honeymoon 3 hari romantis & seru di Bali untuk 2 orang: mulai dari petualangan Ubud & ATV Ride di hari pertama, panorama Tanah Lot & Jatiluwih di hari kedua, hingga pesona GWK, Pantai Pandawa, Uluwatu, dan relaksasi Massage di hari ketiga.',
    descriptionEn: 'A romantic 3-day Bali honeymoon journey for 2 persons combining Ubud culture & ATV adventure on Day 1, scenic Highlands & Tanah Lot sunset on Day 2, and GWK, Pandawa Beach, Uluwatu & relaxing Massage on Day 3.',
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
      'Massage'
    ],
    inclusions: [
      'Mobil privat ber-AC selama 3 hari tour',
      'Driver berpengalaman berbahasa Inggris',
      'BBM sudah termasuk',
      'Air mineral (Mineral water included)',
      'Antar-jemput hotel/villa',
      'Aktivitas ATV Ride & Spa Massage sesuai itinerary'
    ],
    inclusionsEn: [
      'Private air-conditioned car for 3 days',
      'English-speaking driver',
      'Fuel included',
      'Mineral water included',
      'Hotel/villa pick-up & drop-off',
      'ATV Ride & relaxing Massage as per itinerary'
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
        spots: ['GWK', 'Pandawa Beach', 'Uluwatu', 'Massage']
      }
    ],
    itinerary: [
      { time: 'Day 1 — Ubud Trip', activity: 'Batuan Temple • ATV Ride • Royal Palace (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Batuan Temple • ATV Ride • Royal Palace (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 2 — Tanah Lot Trip', activity: 'Hidden Gem • Ulun Danu Temple • Jatiluwih • Tanah Lot (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Hidden Gem • Ulun Danu Temple • Jatiluwih • Tanah Lot (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 3 — South Bali', activity: 'GWK • Pandawa Beach • Uluwatu • Massage (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'GWK • Pandawa Beach • Uluwatu • Massage (includes private AC car, driver, fuel & mineral water)' }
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
          'Massage (Balinese Massage 1 Hour)'
        ]
      }
    ],
    itinerary: [
      { time: 'Day 1 — Ubud & Jeep Sunrise', activity: 'Tirta Empul • Royal Palace • Swing • Jeep Sunrise (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Tirta Empul • Royal Palace • Swing • Jeep Sunrise (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 2 — North Bali', activity: 'Lovina • Banyumala Waterfall • Ulun Danu (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Lovina • Banyumala Waterfall • Ulun Danu (includes private AC car, driver, fuel & mineral water)' },
      { time: 'Day 3 — Watersport, Kecak & Spa', activity: 'Watersport (Banana Boat + Jetski) • GWK • Uluwatu Kecak • Balinese Massage 1 Hour (termasuk mobil AC privat, driver, BBM & air mineral)', activityEn: 'Watersport (Banana Boat + Jetski) • GWK • Uluwatu Kecak • Balinese Massage 1 Hour (includes private AC car, driver, fuel & mineral water)' }
    ]
  }
];

export const HONEYMOON_PACKAGES: TourPackage[] = TOUR_PACKAGES.filter((p) => p.isHoneymoon);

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
  email: 'gussuada33@gmail.com',
  mapsUrl: 'https://share.google/EXlDdXxcrgDPMnE3L',
  googleReviewsUrl: 'https://www.google.com/search?sca_esv=4724c275248d28cc&hl=en-ID&sxsrf=APpeQntASrqH6tTfspM07XnmoH7xBwXDcw:1791010871347&q=gede+bali+trip+reviews&uds=AJ5uw19FvK8NFgoGuMIksH8tJZVhKUPCC9nt_0g55kZEwznxR8L_UvpHGASw0yppUNwNMklJUPpmh24viiIv96xKSh_mt69fzdWKJWyeeXrP_gOflPiYBLhNIwjjey5F0Pw5zGfm2Ml2ZdR5dtlH9ZXyDQwEQymLQp1ZEQMUPMo4dUTm8bHJcsaLTbP30joWykMT3_7p906yYGAZ9oVl7ckMstU0bkwIlbnEJfp1FujkwJM0Lf2TNC8x6BXcWmY8bZkPbrESPOulgvAUQxnuMdCPP6gU_2LOgE5hHQh63najfhHbKluHJ79tKjZvw72_rcJDxJqe75UuZTL2Q-YtVfcxHkblBSIVAdbOmf_E3jqAPYhhyoQ9BqYdEomfN4fyjOOmKLlE8_FDO-DdCry0CT9BCv4VksMqow&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_2dEln5h9QgVW2vcp-UPv0iBiUApU7eeOO0qRu7t0tZW6ILVJY89pdxj6bjl7zJiT9e83iu3IUnEDTilGeVmKRajylha&sa=X&ved=2ahUKEwiOw5m2o52XAxUTxTgGHfCCLkIQk8gLegQIfxAB&ictx=1&biw=360&bih=739&dpr=2',
  logoUrl: 'https://res.cloudinary.com/ypvr42cl/image/upload/v1796564771/682428a7-0ac9-4dd5-8cf9-45a8979a19d4.png',
  address: 'Jalan Teratai, Gang Mawar, Mawar IV no 19, Celuk Sukawati, Gianyar Bali 80582',
  hours: '08:00 - 22:00 WITA (Setiap Hari)'
};

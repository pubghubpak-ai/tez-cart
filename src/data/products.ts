import type { Order, Product } from '../types';
import { buildStudioSvgUrl, type ProductVisualKind } from '../utils/productArt';

const HERO_MOBILES_IMG = '/src/assets/images/hero_mobiles_tech_1796731980679.jpg';
const FASHION_LAWN_IMG = '/src/assets/images/fashion_lawn_kurta_1796731982561.jpg';
const ELECTRONICS_WATCH_IMG = '/src/assets/images/electronics_smartwatch_audio_1796731981340.jpg';
const KITCHEN_AIRFRYER_IMG = '/src/assets/images/kitchen_airfryer_appliance_1796731982545.jpg';
const BEAUTY_SERUM_IMG = '/src/assets/images/beauty_serum_perfume_1796731986314.jpg';
const SPORTS_CRICKET_IMG = '/src/assets/images/sports_cricket_fitness_1796731983033.jpg';

function makeAngles(
  kind: ProductVisualKind,
  title: string,
  subtitle: string,
  accent: string,
  secondary: string,
  heroPhoto?: string
): string[] {
  const angle1 =
    heroPhoto ??
    buildStudioSvgUrl({ kind, title, subtitle, accent, secondary, angle: 1 });
  const angle2 = buildStudioSvgUrl({
    kind,
    title,
    subtitle,
    accent,
    secondary,
    angle: 2,
  });
  const angle3 = buildStudioSvgUrl({
    kind,
    title,
    subtitle,
    accent,
    secondary,
    angle: 3,
  });
  return [angle1, angle2, angle3];
}

export const INITIAL_PRODUCTS: Product[] = [
  // =========================================================================
  // 1. MOBILES & ACCESSORIES (3 products)
  // =========================================================================
  {
    id: 'prod-mob-1',
    title: 'Samsung Galaxy A15 128GB (Official PTA Approved)',
    brand: 'Samsung',
    category: 'Mobiles & Accessories',
    subCategory: 'Smartphones',
    price: 49999,
    originalPrice: 58999,
    rating: 4.8,
    reviewCount: 142,
    stock: 9,
    freeDelivery: true,
    isFlashDeal: true,
    badge: 'Best Seller',
    images: makeAngles(
      'smartphone',
      'Samsung Galaxy A15',
      '128GB · Official PTA Approved',
      '#065F46',
      '#0F172A',
      HERO_MOBILES_IMG
    ),
    variants: {
      colors: [
        { name: 'Brave Black', hex: '#0F172A' },
        { name: 'Personality Yellow', hex: '#FACC15' },
        { name: 'Optimistic Blue', hex: '#3B82F6' },
      ],
    },
    description:
      'Experience crisp visuals on a 6.5-inch Super AMOLED 90Hz display, powered by Helio G99 and a 50MP triple camera setup. Comes with 1-year official Samsung Pakistan warranty and full PTA tax-paid verification.',
    highlights: [
      'Official PTA Approved with 1-year local Samsung warranty',
      '6.5" Full HD+ Super AMOLED 90Hz bright display (800 nits)',
      '50MP main triple camera + 13MP crisp front selfie lens',
      '5,000mAh all-day battery with 25W Super Fast Charging support',
    ],
    reviews: [
      {
        id: 'rev-m1-1',
        author: 'Hamza Tariq',
        city: 'Lahore',
        rating: 5,
        date: '2026-11-28',
        comment:
          'Received sealed box in DHA Lahore within 24 hours via TCS. Checked IMEI on DIRBS — 100% PTA approved.',
        verified: true,
      },
      {
        id: 'rev-m1-2',
        author: 'Sanaullah Khan',
        city: 'Karachi',
        rating: 5,
        date: '2026-11-19',
        comment:
          'AMOLED screen quality at this price point is unbeatable. Open-parcel checking worked smoothly.',
        verified: true,
      },
      {
        id: 'rev-m1-3',
        author: 'Bilal Ahmed',
        city: 'Islamabad',
        rating: 4,
        date: '2026-11-08',
        comment: 'Smooth performance for daily apps and WhatsApp calls. Great packaging.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-mob-2',
    title: 'Zero Lifestyle Wave Pro ANC Wireless Earbuds',
    brand: 'Zero Lifestyle',
    category: 'Mobiles & Accessories',
    subCategory: 'Wireless Audio',
    price: 3899,
    originalPrice: 5499,
    rating: 4.6,
    reviewCount: 218,
    stock: 24,
    freeDelivery: true,
    badge: 'Free Delivery',
    images: makeAngles(
      'earbuds',
      'Wave Pro ANC Earbuds',
      '32dB ANC · 36H Playtime',
      '#10B981',
      '#0F172A'
    ),
    variants: {
      colors: [
        { name: 'Matte Black', hex: '#1E293B' },
        { name: 'Pearl White', hex: '#F1F5F9' },
      ],
    },
    description:
      'Engineered for noisy commutes and crystal-clear calls with quad-mic ENC and 32dB Active Noise Cancellation. Pocket-sized USB-C charging case delivers up to 36 hours total playback.',
    highlights: [
      '32dB Active Noise Cancellation with Transparency Mode',
      'Quad-mic Environmental Noise Cancellation for clear calls',
      'Bluetooth 5.3 low-latency 45ms gaming sync mode',
      'IPX5 sweat and splash resistant for gym and commute',
    ],
    reviews: [
      {
        id: 'rev-m2-1',
        author: 'Usman Ghani',
        city: 'Faisalabad',
        rating: 5,
        date: '2026-11-24',
        comment:
          'Bass is punchy and mic clarity during bike commute is surprisingly solid.',
        verified: true,
      },
      {
        id: 'rev-m2-2',
        author: 'Ayesha Malik',
        city: 'Rawalpindi',
        rating: 4,
        date: '2026-11-14',
        comment: 'Battery easily lasts a full work week on one case charge.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-mob-3',
    title: 'Anker PowerCore 20,000mAh 22.5W Fast Charging Power Bank',
    brand: 'Anker',
    category: 'Mobiles & Accessories',
    subCategory: 'Power & Charging',
    price: 7499,
    originalPrice: 9999,
    rating: 4.9,
    reviewCount: 96,
    stock: 6,
    freeDelivery: true,
    isFlashDeal: true,
    badge: 'Best Seller',
    images: makeAngles(
      'powerbank',
      'PowerCore 20,000mAh',
      '22.5W PD · LED Display',
      '#EA580C',
      '#0F172A'
    ),
    variants: {
      colors: [
        { name: 'Space Slate', hex: '#334155' },
        { name: 'Midnight Black', hex: '#0F172A' },
      ],
    },
    description:
      'Reliable high-capacity backup power built for load-shedding and intercity travel. Dual USB-A plus bidirectional USB-C Power Delivery charges phones up to 50% in 30 minutes.',
    highlights: [
      'True 20,000mAh high-density lithium-polymer cells',
      '22.5W USB-C PD + dual fast-charge USB-A ports',
      'Digital percentage LED readout for exact battery status',
      'MultiProtect surge, short-circuit, and thermal safety',
    ],
    reviews: [
      {
        id: 'rev-m3-1',
        author: 'Zainab Raza',
        city: 'Multan',
        rating: 5,
        date: '2026-12-01',
        comment:
          'Lifesaver during power outages. Charges my iPhone and Android tablet together fast.',
        verified: true,
      },
      {
        id: 'rev-m3-2',
        author: 'Fawad Siddiqui',
        city: 'Karachi',
        rating: 5,
        date: '2026-11-16',
        comment: 'Original Anker build quality with scratch-resistant matte finish.',
        verified: true,
      },
    ],
  },

  // =========================================================================
  // 2. FASHION (3 products)
  // =========================================================================
  {
    id: 'prod-fash-1',
    title: 'Zariyat 3-Piece Embroidered Unstitched Printed Lawn Suit (2026)',
    brand: 'Zariyat Studio',
    category: 'Fashion',
    subCategory: 'Lawn & Pret',
    price: 4299,
    originalPrice: 6499,
    rating: 4.7,
    reviewCount: 184,
    stock: 7,
    freeDelivery: true,
    isFlashDeal: true,
    badge: 'New',
    images: makeAngles(
      'lawn',
      'Zariyat 3-Piece Lawn',
      'Embroidered Shirt & Chiffon Dupatta',
      '#065F46',
      '#D97706',
      FASHION_LAWN_IMG
    ),
    variants: {
      colors: [
        { name: 'Emerald & Gold', hex: '#065F46' },
        { name: 'Ivory Rose', hex: '#FDE68A' },
        { name: 'Royal Maroon', hex: '#881337' },
      ],
    },
    description:
      'Breathable 90/70 Swiss-voile lawn shirt featuring intricate Resham neckline embroidery, paired with a crinkled chiffon printed dupatta and dyed cambric trouser. Ideal for festive and summer wear.',
    highlights: [
      '3 meters premium 90/70 breathable printed lawn shirt fabric',
      '2.5 meters digitally printed crinkled chiffon dupatta',
      '2.5 meters soft dyed cotton cambric trouser included',
      'Colorfast reactive dyes — zero shrinkage after wash',
    ],
    reviews: [
      {
        id: 'rev-f1-1',
        author: 'Maham Fatima',
        city: 'Lahore',
        rating: 5,
        date: '2026-11-29',
        comment:
          'Fabric is super airy and the emerald embroidery looks much richer in person!',
        verified: true,
      },
      {
        id: 'rev-f1-2',
        author: 'Hira Naveed',
        city: 'Islamabad',
        rating: 5,
        date: '2026-11-22',
        comment: 'Bought two suits for family gifting. Length is generous for long shirts.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-fash-2',
    title: 'Junaid Tailors Men’s Egyptian Cotton Kurta Shalwar',
    brand: 'Junaid Tailors',
    category: 'Fashion',
    subCategory: 'Men Eastern Wear',
    price: 3499,
    originalPrice: 4799,
    rating: 4.6,
    reviewCount: 129,
    stock: 32,
    freeDelivery: true,
    badge: 'Fast Dispatch',
    images: makeAngles(
      'kurta',
      'Men’s Cotton Kurta Shalwar',
      'Stitched · Sizes S to XXL',
      '#065F46',
      '#1E293B'
    ),
    variants: {
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Off-White', hex: '#F8FAFC' },
        { name: 'Charcoal Slate', hex: '#334155' },
        { name: 'Forest Olive', hex: '#3F6212' },
      ],
    },
    description:
      'Crisp, wrinkle-resistant 100% combed Egyptian cotton stitched with a structured Ban collar, concealed placket buttons, and dual side pockets. Tailored for Friday prayers, Eid, and formal gatherings.',
    highlights: [
      '100% breathable combed cotton suitable for Pakistani summers',
      'Reinforced Ban collar with subtle tonal piping',
      'Two deep side pockets + matching straight-cut shalwar',
      'Pre-shrunk fabric with double-stitched seams',
    ],
    reviews: [
      {
        id: 'rev-f2-1',
        author: 'Saad Mahmood',
        city: 'Karachi',
        rating: 5,
        date: '2026-11-25',
        comment: 'Size L fits spot-on. Collar stiffness holds up great all day.',
        verified: true,
      },
      {
        id: 'rev-f2-2',
        author: 'Imran Qureshi',
        city: 'Lahore',
        rating: 4,
        date: '2026-11-11',
        comment: 'Clean stitching and very soft cotton feel.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-fash-3',
    title: 'StridePK AeroMesh Men’s Casual Walking Sneakers',
    brand: 'StridePK',
    category: 'Fashion',
    subCategory: 'Footwear',
    price: 2899,
    originalPrice: 3999,
    rating: 4.4,
    reviewCount: 88,
    stock: 19,
    freeDelivery: false,
    badge: 'Fast Dispatch',
    images: makeAngles(
      'sneakers',
      'AeroMesh Casual Sneakers',
      'Memory Foam Insole · Lightweight',
      '#EA580C',
      '#0F172A'
    ),
    variants: {
      sizes: ['40', '41', '42', '43', '44'],
      colors: [
        { name: 'Obsidian Black', hex: '#0F172A' },
        { name: 'Stone Grey', hex: '#64748B' },
      ],
    },
    description:
      'Featherlight knit upper combined with a cushioned EVA shock-absorbing outsole for effortless university walks, daily commute, and casual weekends.',
    highlights: [
      'Breathable 3D knitted mesh upper keeps feet cool',
      'High-rebound EVA sole with anti-slip rubber tread',
      'Removable memory-foam orthotic comfort insole',
      'True-to-size Pakistani EU 40–44 sizing',
    ],
    reviews: [
      {
        id: 'rev-f3-1',
        author: 'Daniyal Sheikh',
        city: 'Faisalabad',
        rating: 5,
        date: '2026-11-21',
        comment: 'Super light on feet. Wore them for 8 hours at university without soreness.',
        verified: true,
      },
      {
        id: 'rev-f3-2',
        author: 'Kamran Ali',
        city: 'Multan',
        rating: 4,
        date: '2026-11-05',
        comment: 'Good grip and clean matte black look with jeans.',
        verified: true,
      },
    ],
  },

  // =========================================================================
  // 3. ELECTRONICS & GADGETS (3 products)
  // =========================================================================
  {
    id: 'prod-elec-1',
    title: 'Dany Titan Pro 1.43" AMOLED Calling Smart Watch',
    brand: 'Dany Tech',
    category: 'Electronics & Gadgets',
    subCategory: 'Smartwatches',
    price: 8999,
    originalPrice: 12999,
    rating: 4.7,
    reviewCount: 164,
    stock: 5,
    freeDelivery: true,
    isFlashDeal: true,
    badge: 'Best Seller',
    images: makeAngles(
      'smartwatch',
      'Titan Pro AMOLED Watch',
      '1.43" Always-On · BT Calling',
      '#10B981',
      '#0F172A',
      ELECTRONICS_WATCH_IMG
    ),
    variants: {
      colors: [
        { name: 'Carbon Black', hex: '#0F172A' },
        { name: 'Titanium Silver', hex: '#94A3B8' },
      ],
    },
    description:
      'Vibrant 60Hz Always-On AMOLED screen housed in a zinc-alloy bezel. Answer Bluetooth calls directly from your wrist, monitor heart rate and SpO2, and get up to 7 days of battery life.',
    highlights: [
      '1.43" Ultra-Sharp Always-On AMOLED display (1000 nits)',
      'Single-chip Bluetooth calling with built-in speaker & mic',
      '100+ sports modes, sleep, heart-rate & SpO2 tracking',
      'IP68 water-resistant rating + 7-day typical battery',
    ],
    reviews: [
      {
        id: 'rev-e1-1',
        author: 'Taimoor Hassan',
        city: 'Islamabad',
        rating: 5,
        date: '2026-11-30',
        comment:
          'Display brightness in outdoor sunlight is awesome. Calling audio is clear.',
        verified: true,
      },
      {
        id: 'rev-e1-2',
        author: 'Noman Butt',
        city: 'Lahore',
        rating: 4,
        date: '2026-11-17',
        comment: 'Works smoothly with both iPhone and Samsung.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-elec-2',
    title: 'Audionic Spark 20W Portable Waterproof Bluetooth Speaker',
    brand: 'Audionic',
    category: 'Electronics & Gadgets',
    subCategory: 'Audio & Speakers',
    price: 4599,
    originalPrice: 5999,
    rating: 4.5,
    reviewCount: 112,
    stock: 21,
    freeDelivery: true,
    badge: 'Free Delivery',
    images: makeAngles(
      'speaker',
      'Spark 20W BT Speaker',
      'Deep Bass · 12H Playtime',
      '#EA580C',
      '#1E293B'
    ),
    variants: {
      colors: [
        { name: 'Charcoal Fabric', hex: '#334155' },
        { name: 'Emerald Mesh', hex: '#065F46' },
      ],
    },
    description:
      'Room-filling 360-degree stereo sound with dual passive bass radiators, woven acoustic fabric, and 12-hour battery life. Built for rooftop chai nights and northern area road trips.',
    highlights: [
      '20W RMS stereo output with dedicated Bass Boost mode',
      'TWS pairing lets you link two speakers wirelessly',
      'IPX6 splash-proof fabric wrap & USB-C fast charging',
      'Supports Bluetooth 5.3, AUX, and microSD playback',
    ],
    reviews: [
      {
        id: 'rev-e2-1',
        author: 'Omer Farooq',
        city: 'Karachi',
        rating: 5,
        date: '2026-11-23',
        comment: 'Took it to Murree — loud, crisp vocals and strong bass.',
        verified: true,
      },
      {
        id: 'rev-e2-2',
        author: 'Sadia Jameel',
        city: 'Lahore',
        rating: 4,
        date: '2026-11-12',
        comment: 'Looks sleek on a study desk and holds charge really well.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-elec-3',
    title: 'Ezviz H6c 1080p 360° Pan-Tilt Smart Wi-Fi Security Camera',
    brand: 'Ezviz',
    category: 'Electronics & Gadgets',
    subCategory: 'Smart Security',
    price: 6299,
    originalPrice: 7999,
    rating: 4.8,
    reviewCount: 74,
    stock: 14,
    freeDelivery: true,
    badge: 'Fast Dispatch',
    images: makeAngles(
      'camera',
      'Ezviz 1080p Wi-Fi Cam',
      '360° Pan-Tilt · Night Vision',
      '#065F46',
      '#0F172A'
    ),
    description:
      'Keep an eye on your home, shop, or baby nursery from anywhere in the world. Features 360-degree motorized pan/tilt, smart motion auto-tracking, two-way talk, and clear IR night vision up to 10m.',
    highlights: [
      'Full HD 1080p resolution with 360° horizontal coverage',
      'Smart Motion Detection & automatic human tracking',
      'Two-way audio talk directly from the mobile app',
      'Supports up to 256GB microSD card (no monthly fee)',
    ],
    reviews: [
      {
        id: 'rev-e3-1',
        author: 'Razaullah',
        city: 'Peshawar',
        rating: 5,
        date: '2026-11-27',
        comment:
          'Installed in my pharmacy in 5 minutes. Night vision clarity is crystal clear.',
        verified: true,
      },
      {
        id: 'rev-e3-2',
        author: 'Farhan Mirza',
        city: 'Karachi',
        rating: 5,
        date: '2026-11-10',
        comment: 'App notifications work reliably on PTCL & StormFiber Wi-Fi.',
        verified: true,
      },
    ],
  },

  // =========================================================================
  // 4. HOME & KITCHEN (3 products)
  // =========================================================================
  {
    id: 'prod-kit-1',
    title: 'Westpoint 5L Digital Touch Air Fryer (Oil-Free Cooking)',
    brand: 'Westpoint',
    category: 'Home & Kitchen',
    subCategory: 'Kitchen Appliances',
    price: 16499,
    originalPrice: 22999,
    rating: 4.8,
    reviewCount: 156,
    stock: 4,
    freeDelivery: true,
    isFlashDeal: true,
    badge: 'Best Seller',
    images: makeAngles(
      'airfryer',
      'Westpoint 5L Air Fryer',
      'Digital Touch · 8 Presets',
      '#EA580C',
      '#0F172A',
      KITCHEN_AIRFRYER_IMG
    ),
    variants: {
      colors: [
        { name: 'Matte Black & Steel', hex: '#0F172A' },
      ],
    },
    description:
      'Make crispy samosas, tikka, fries, and roasted chicken with up to 85% less oil. Family-sized 5-liter non-stick basket with 360° rapid air circulation and 8 one-touch digital cooking presets.',
    highlights: [
      'Large 5.0L detachable basket — serves 4–6 people easily',
      '8 digital touch presets (Fries, Chicken, Fish, Bake & more)',
      '1500W rapid convection heating with auto shut-off timer',
      'PFOA-free dishwasher-safe non-stick crisper tray',
    ],
    reviews: [
      {
        id: 'rev-k1-1',
        author: 'Nadia Kamran',
        city: 'Lahore',
        rating: 5,
        date: '2026-12-02',
        comment:
          'Best kitchen upgrade! Frozen samosas and chicken wings come out super crispy without oil.',
        verified: true,
      },
      {
        id: 'rev-k1-2',
        author: 'Tariq Mehmood',
        city: 'Islamabad',
        rating: 5,
        date: '2026-11-20',
        comment: 'Quiet operation and very easy to wipe clean after use.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-kit-2',
    title: 'Dawlance Stainless Steel 1.8L Rapid Boil Electric Kettle',
    brand: 'Dawlance',
    category: 'Home & Kitchen',
    subCategory: 'Beverage Makers',
    price: 2799,
    originalPrice: 3699,
    rating: 4.5,
    reviewCount: 204,
    stock: 28,
    freeDelivery: false,
    badge: 'Fast Dispatch',
    images: makeAngles(
      'kettle',
      '1.8L Stainless Kettle',
      '1500W Rapid Boil · Auto Off',
      '#065F46',
      '#94A3B8'
    ),
    description:
      'Boils 1.8 liters of water for doodh patti, green tea, or instant coffee in under 4 minutes. Built with food-grade 304 stainless steel interior, 360-degree cordless base, and dry-boil protection.',
    highlights: [
      'Food-grade 304 stainless steel body with water level gauge',
      '1500W concealed heating element for fast boiling',
      'Automatic shut-off & boil-dry safety protection',
      '360° swivel power base with neat cord storage',
    ],
    reviews: [
      {
        id: 'rev-k2-1',
        author: 'Amna Zubair',
        city: 'Karachi',
        rating: 5,
        date: '2026-11-18',
        comment: 'Boils quickly and feels sturdy compared to plastic kettles.',
        verified: true,
      },
      {
        id: 'rev-k2-2',
        author: 'Waseem Akram',
        city: 'Rawalpindi',
        rating: 4,
        date: '2026-11-04',
        comment: 'Great value for office tea breaks.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-kit-3',
    title: 'Sonex 7-Piece Die-Cast Marble Non-Stick Cookware Set',
    brand: 'Sonex',
    category: 'Home & Kitchen',
    subCategory: 'Cookware',
    price: 11499,
    originalPrice: 15999,
    rating: 4.7,
    reviewCount: 83,
    stock: 11,
    freeDelivery: true,
    badge: 'Free Delivery',
    images: makeAngles(
      'cookware',
      'Sonex 7-Piece Marble Set',
      'Die-Cast Aluminum · Glass Lids',
      '#0F172A',
      '#64748B'
    ),
    variants: {
      colors: [
        { name: 'Granite Black', hex: '#1E293B' },
        { name: 'Sandstone Grey', hex: '#94A3B8' },
      ],
    },
    description:
      'Heavy-gauge die-cast cookware with 5-layer Swiss granite non-stick coating for effortless biryani, karahi, and everyday curries. Includes 24cm casserole, 28cm karahi, frypan, tawa, and tempered glass lids.',
    highlights: [
      '5-layer scratch-resistant granite non-stick interior',
      'Even heat distribution — compatible with gas & induction stoves',
      'Tempered glass lids with steam vents & stay-cool bakelite handles',
      '100% PFOA, lead, and cadmium free healthy cooking surface',
    ],
    reviews: [
      {
        id: 'rev-k3-1',
        author: 'Shazia Pervez',
        city: 'Faisalabad',
        rating: 5,
        date: '2026-11-26',
        comment:
          'Heavy bottom prevents masala from burning. Very easy to wash.',
        verified: true,
      },
      {
        id: 'rev-k3-2',
        author: 'Mehwish Tariq',
        city: 'Lahore',
        rating: 4,
        date: '2026-11-15',
        comment: 'Complete bridal gift box packing arrived safely without dents.',
        verified: true,
      },
    ],
  },

  // =========================================================================
  // 5. HEALTH & BEAUTY (3 products)
  // =========================================================================
  {
    id: 'prod-beau-1',
    title: 'Aurora 20% Vitamin C + Hyaluronic Acid Brightening Face Serum',
    brand: 'Aurora Botanics',
    category: 'Health & Beauty',
    subCategory: 'Skincare',
    price: 1599,
    originalPrice: 2299,
    rating: 4.8,
    reviewCount: 245,
    stock: 38,
    freeDelivery: false,
    badge: 'Best Seller',
    images: makeAngles(
      'serum',
      'Aurora Vitamin C Serum',
      '20% L-Ascorbic + Hyaluronic',
      '#D97706',
      '#78350F',
      BEAUTY_SERUM_IMG
    ),
    description:
      'Dermatologist-formulated daily glow serum that fades dark spots, evens sun-damaged skin tone, and deeply hydrates without greasiness. Packaged in UV-protective amber glass.',
    highlights: [
      '20% stabilized Vitamin C + 2% Hyaluronic Acid + Vitamin E',
      'Lightweight, non-comedogenic formula for humid climates',
      'Visibly reduces hyperpigmentation and dullness in 3 weeks',
      'Paraben-free, fragrance-free & cruelty-free (30ml)',
    ],
    reviews: [
      {
        id: 'rev-b1-1',
        author: 'Laiba Noor',
        city: 'Karachi',
        rating: 5,
        date: '2026-12-03',
        comment:
          'Absorbs instantly under sunscreen without feeling sticky in Karachi humidity.',
        verified: true,
      },
      {
        id: 'rev-b1-2',
        author: 'Rabia Aslam',
        city: 'Lahore',
        rating: 5,
        date: '2026-11-21',
        comment: 'Noticed brighter skin around cheeks after 2 weeks of morning use.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-beau-2',
    title: 'Kemei Pro Cordless Stainless Beard & Hair Trimmer (USB-C)',
    brand: 'Kemei',
    category: 'Health & Beauty',
    subCategory: 'Personal Grooming',
    price: 2499,
    originalPrice: 3499,
    rating: 4.5,
    reviewCount: 137,
    stock: 16,
    freeDelivery: false,
    badge: 'Fast Dispatch',
    images: makeAngles(
      'trimmer',
      'Kemei Pro USB-C Trimmer',
      'Zero-Gap T-Blade · 120 Min',
      '#10B981',
      '#0F172A'
    ),
    description:
      'Precision self-sharpening stainless T-blade trimmer for crisp beard lines, fades, and home haircuts. Runs 120 minutes on a single USB-C charge and includes 4 guide combs.',
    highlights: [
      'Precision zero-gap stainless steel T-blade (skin-safe)',
      '120-minute cordless runtime with fast USB-C recharging',
      'Includes 4 snap-on guide combs (1.5mm, 3mm, 6mm, 9mm)',
      'Low-noise high-torque motor with travel lock',
    ],
    reviews: [
      {
        id: 'rev-b2-1',
        author: 'Hassan Raza',
        city: 'Multan',
        rating: 5,
        date: '2026-11-28',
        comment: 'Sharp blades and USB-C charging means no bulky proprietary adapter.',
        verified: true,
      },
      {
        id: 'rev-b2-2',
        author: 'Salman Javed',
        city: 'Islamabad',
        rating: 4,
        date: '2026-11-09',
        comment: 'Clean beard lineup, solid metallic grip.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-beau-3',
    title: 'Al-Haramain Royal Oud & Musk Alcohol-Free Attar Gift Set',
    brand: 'Al-Haramain',
    category: 'Health & Beauty',
    subCategory: 'Fragrances & Attar',
    price: 3199,
    originalPrice: 4499,
    rating: 4.9,
    reviewCount: 91,
    stock: 15,
    freeDelivery: true,
    badge: 'New',
    images: makeAngles(
      'perfume',
      'Royal Oud Attar Gift Set',
      '3 x 12ml Concentrated Oil',
      '#B45309',
      '#78350F'
    ),
    description:
      'Three concentrated alcohol-free roll-on perfume oils: Royal Cambodian Oud, White Musk Tahara, and Saffron Amber. Long-lasting 12+ hour projection housed in an embossed velvet gift box.',
    highlights: [
      '3 x 12ml pure concentrated alcohol-free attar oils',
      '12+ hour longevity on skin and fabric with warm sillage',
      'Includes Royal Oud, White Musk & Amber Saffron blends',
      'Presented in a luxury gift box — ideal for Eid & weddings',
    ],
    reviews: [
      {
        id: 'rev-b3-1',
        author: 'Muaz Khalid',
        city: 'Lahore',
        rating: 5,
        date: '2026-12-01',
        comment: 'Royal Oud lasts from Fajr till late evening. Box presentation is classy.',
        verified: true,
      },
      {
        id: 'rev-b3-2',
        author: 'Areeba Siddique',
        city: 'Karachi',
        rating: 5,
        date: '2026-11-18',
        comment: 'Gifted to my father — he loved the White Musk especially.',
        verified: true,
      },
    ],
  },

  // =========================================================================
  // 6. SPORTS & FITNESS (3 products)
  // =========================================================================
  {
    id: 'prod-sprt-1',
    title: 'CA Pro Grade-A English Willow Cricket Bat + Leather Ball',
    brand: 'CA Sports Sialkot',
    category: 'Sports & Fitness',
    subCategory: 'Cricket Gear',
    price: 12499,
    originalPrice: 16999,
    rating: 4.9,
    reviewCount: 173,
    stock: 5,
    freeDelivery: true,
    isFlashDeal: true,
    badge: 'Best Seller',
    images: makeAngles(
      'cricketbat',
      'CA Pro English Willow Bat',
      'Sialkot Craft · Includes Ball',
      '#065F46',
      '#B45309',
      SPORTS_CRICKET_IMG
    ),
    variants: {
      sizes: ['Short Handle (SH)', 'Long Handle (LH)'],
    },
    description:
      'Handcrafted in Sialkot from seasoned Grade-A willow with thick 40mm edges, prominent sweet spot, and a Singapore cane handle for shock absorption. Bundled with a 4-piece red alum-tanned cricket ball.',
    highlights: [
      'Hand-pressed Sialkot willow with balanced 1,180g pickup',
      '12-piece Sarawak cane handle with anti-slip octopus grip',
      'Includes scuff sheet, toe guard & 4-piece leather match ball',
      'Pre-knocked sweet spot ready for club nets & weekend matches',
    ],
    reviews: [
      {
        id: 'rev-s1-1',
        author: 'Shahzaib Malik',
        city: 'Lahore',
        rating: 5,
        date: '2026-12-01',
        comment:
          'Punch off the middle is phenomenal. Grains are straight and weight feels light.',
        verified: true,
      },
      {
        id: 'rev-s1-2',
        author: 'Adil Rasheed',
        city: 'Sialkot',
        rating: 5,
        date: '2026-11-14',
        comment: 'Authentic CA finish and the free leather ball is match grade.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-sprt-2',
    title: 'IronCore 20kg Adjustable Cast-Iron Dumbbell Set with Case',
    brand: 'IronCore',
    category: 'Sports & Fitness',
    subCategory: 'Strength Training',
    price: 8499,
    originalPrice: 10999,
    rating: 4.7,
    reviewCount: 68,
    stock: 12,
    freeDelivery: true,
    badge: 'Free Delivery',
    images: makeAngles(
      'dumbbells',
      '20kg Adjustable Dumbbells',
      'Cast Iron · Spinlock Collars',
      '#0F172A',
      '#475569'
    ),
    description:
      'Build strength at home with a versatile 20kg (10kg x 2) cast-iron dumbbell kit. Features knurled chrome steel bars, star spinlock collars, and a connector rod to convert into a barbell.',
    highlights: [
      'Total 20kg weight plates (4x2.5kg, 4x1.25kg, 4x0.5kg) + bars',
      'Anti-slip knurled steel handles with secure spinlock nuts',
      'Includes padded barbell connector tube for full-body workouts',
      'Heavy-duty molded storage carry case included',
    ],
    reviews: [
      {
        id: 'rev-s2-1',
        author: 'Hamid Nawaz',
        city: 'Karachi',
        rating: 5,
        date: '2026-11-23',
        comment:
          'Real cast iron, no cheap sand-filled plastic. Saved my monthly gym commute.',
        verified: true,
      },
      {
        id: 'rev-s2-2',
        author: 'Zeeshan Haider',
        city: 'Islamabad',
        rating: 4,
        date: '2026-11-08',
        comment: 'Connector rod makes shoulder presses super convenient.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-sprt-3',
    title: 'FlexiGrip 8mm High-Density TPE Yoga & Exercise Mat with Strap',
    brand: 'FlexiGrip',
    category: 'Sports & Fitness',
    subCategory: 'Yoga & Recovery',
    price: 1799,
    originalPrice: 2499,
    rating: 4.4,
    reviewCount: 59,
    stock: 0, // Intentionally 0 to demonstrate authentic Out-of-Stock handling (can be restocked in Seller Admin!)
    freeDelivery: false,
    badge: 'Fast Dispatch',
    images: makeAngles(
      'yogamat',
      'FlexiGrip 8mm TPE Mat',
      'Anti-Tear · Carry Strap Included',
      '#065F46',
      '#10B981'
    ),
    variants: {
      colors: [
        { name: 'Deep Emerald', hex: '#065F46' },
        { name: 'Slate Navy', hex: '#1E293B' },
      ],
    },
    description:
      'Extra-thick 8mm eco-friendly TPE cushioning protects knees and joints on marble or tile floors. Dual-sided wave texture prevents slipping during yoga, stretching, and HIIT routines.',
    highlights: [
      '8mm plush joint-protecting cushioning (183cm x 61cm)',
      'Sweat-resistant closed-cell TPE material — wipes clean easily',
      'Dual-sided anti-slip grip ideal for marble & tiled floors',
      'Lightweight 850g design with complimentary carry strap',
    ],
    reviews: [
      {
        id: 'rev-s3-1',
        author: 'Sara Mansoor',
        city: 'Lahore',
        rating: 5,
        date: '2026-11-16',
        comment: 'Doesn’t slide on marble floors at all. Thickness is great for planks.',
        verified: true,
      },
      {
        id: 'rev-s3-2',
        author: 'Anum Khalid',
        city: 'Karachi',
        rating: 4,
        date: '2026-11-02',
        comment: 'Zero rubber smell out of the package and rolls up neatly.',
        verified: true,
      },
    ],
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#TZK-786PK',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    estimatedDelivery: '2–3 working days',
    courier: 'TCS Express',
    customer: {
      fullName: 'Saad Bin Tariq',
      phone: '0300-8421950',
      email: 'saad.tariq@example.pk',
      city: 'Lahore',
      address: 'House 42-B, Street 7, Cavalry Ground, Lahore Cantt',
      notes: 'Call 15 mins before arrival',
    },
    items: [
      {
        key: 'prod-elec-1|Carbon Black',
        productId: 'prod-elec-1',
        title: 'Dany Titan Pro 1.43" AMOLED Calling Smart Watch',
        brand: 'Dany Tech',
        price: 8999,
        originalPrice: 12999,
        image: ELECTRONICS_WATCH_IMG,
        quantity: 1,
        maxStock: 5,
        freeDelivery: true,
        selectedColor: 'Carbon Black',
      },
    ],
    subtotal: 8999,
    discount: 0,
    shipping: 0,
    total: 8999,
    paymentMethod: 'jazzcash',
    status: 'Handed to Courier',
    timeline: [
      {
        status: 'Order Placed',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
        note: 'Order received via JazzCash mobile transfer.',
      },
      {
        status: 'Confirmed',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 15).toISOString(),
        note: 'Verified by TezKart Lahore fulfillment hub.',
      },
      {
        status: 'Handed to Courier',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
        note: 'Dispatched with TCS Express.',
      },
    ],
  },
];

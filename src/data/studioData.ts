export interface ServiceItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  startingPrice: string;
  image: string;
  highlights: string[];
}

export interface ExperienceSlide {
  id: string;
  counter: string;
  leftImage: string;
  leftAlt: string;
  badgeLabel: string;
  badgeTitle: string;
  badgeSubtitle: string;
  rightImage: string;
  rightAlt: string;
  rightPill: string;
  rightTitle: string;
}

export interface TestimonialItem {
  id: string;
  quoteLead: string;
  quoteHighlight: string;
  tags: [string, string, string];
  clientName: string;
  vehicleBadge: string;
  portraitImage: string;
  videoThumbImage: string;
  reelTitle: string;
  reelDuration: string;
}

export interface StudioWorkItem {
  id: string;
  vehicle: string;
  plateRegion: string;
  category: 'Ceramic' | 'Foam Wash' | 'Restoration' | 'PPF';
  treatment: string;
  image: string;
}

export interface PricingTier {
  id: string;
  code: string;
  name: string;
  tagline: string;
  sedanPrice: string;
  suvPrice: string;
  duration: string;
  featured?: boolean;
  features: string[];
}

export const STUDIO_CONTACT = {
  brand: 'GLOW ON WHEELS',
  subtitle: 'Luxury Detailing Studio',
  handle: '@glow_on_wheels',
  phoneDisplay: '+91 79888 68968',
  phoneRaw: '7988868968',
  telHref: 'tel:+917988868968',
  whatsappHref:
    'https://wa.me/917988868968?text=Hi%20Glow%20On%20Wheels%2C%20I%20would%20like%20to%20book%20a%20detailing%20appointment.',
  instagramHref: 'https://www.instagram.com/glow_on_wheels/',
  facebookHref: 'https://www.facebook.com/share/1FpR4B4CpM/',
  location: 'Chandigarh · Mohali · Tricity',
  hours: 'Mon – Sun · 9:30 AM – 8:00 PM',
  stats: {
    posts: '102+',
    followers: '853+',
    satisfaction: '96%',
    happyCustomers: '1,200+',
    servicesCompleted: '5,000+',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'foam-wash',
    index: '01',
    tag: 'FOAM WASH',
    title: 'Deep Clean, Restoring Pure Elegance',
    subtitle: 'pH-Neutral Snow Foam & Contactless Pre-Wash',
    description:
      'Thick snow-foam encapsulation lifts road grime safely before a two-bucket plush microfiber contact wash, wheel-barrel decontamination, and forced-air touchless dry.',
    duration: '90 Mins',
    startingPrice: '₹1,199',
    image: '/images/service-foam-wash.jpg',
    highlights: [
      'High-density pH-neutral snow foam dwell',
      'Alloy barrel, caliper & lug-nut brush detail',
      'Door-jamb, fuel-flap & emblem degreasing',
    ],
  },
  {
    id: 'steam-wash',
    index: '02',
    tag: 'STEAM WASH',
    title: 'Pure Comfort, Elevating Every Drive',
    subtitle: 'Dry-Vapor Cabin Sanitization & Leather Nourishment',
    description:
      'Medical-grade pressurized steam purges AC vents, alcantara, and carpets without soaking foam cushions, finished with matte UV-protective leather conditioning.',
    duration: '3 Hours',
    startingPrice: '₹2,999',
    image: '/images/service-steam-interior.jpg',
    highlights: [
      '160°C dry-steam vent & upholstery sanitization',
      'Deep crevice extraction & carpet shampooing',
      'Matte OEM-finish leather hydration & odor purge',
    ],
  },
  {
    id: 'ceramic-shine',
    index: '03',
    tag: 'SHINE & CERAMIC',
    title: 'Mirror Finish, Defying Time & Wear',
    subtitle: 'Multi-Stage Paint Correction & 9H Ceramic Coating',
    description:
      'Swirl marks, oxidation, and micro-marring are precision-leveled under calibrated studio LEDs, then sealed behind hydrophobic 9H nano-ceramic glass armor.',
    duration: '1–2 Days',
    startingPrice: '₹14,999',
    image: '/images/service-ceramic-polish.jpg',
    highlights: [
      '3-stage rotary & dual-action swirl correction',
      '9H hydrophobic ceramic coat with 3–5 yr warranty',
      'High-gloss wet look with extreme water beading',
    ],
  },
  {
    id: 'ppf-underbody',
    index: '04',
    tag: 'PPF & ARMOR',
    title: 'Shielded Armor, Built For Every Road',
    subtitle: 'Self-Healing TPU PPF & Underbody Anti-Rust',
    description:
      'Optically clear self-healing TPU Paint Protection Film paired with rubberized underbody protection and engine-bay carbon clean for total daily-driver confidence.',
    duration: '2–3 Days',
    startingPrice: '₹4,499',
    image: '/images/service-ppf-underbody.jpg',
    highlights: [
      'Self-healing 190-micron TPU film on impact zones',
      'Underbody anti-corrosion & silencer coating',
      'Engine-bay steam degrease & satin dressing',
    ],
  },
];

export const EXPERIENCE_SLIDES: ExperienceSlide[] = [
  {
    id: 'exp-1',
    counter: '/01',
    leftImage: '/images/experience-wipe.jpg',
    leftAlt: 'Detailer hand-buffing glossy metallic hood with plush microfiber towel',
    badgeLabel: 'TREATED WITH CARE',
    badgeTitle: 'Detail Focused',
    badgeSubtitle: '100% Premium',
    rightImage: '/images/experience-wheel-detail.jpg',
    rightAlt: 'Detailer refining cobalt blue fender and alloy wheel spoke inside studio',
    rightPill: 'EXPERIENCE THE STANDARD',
    rightTitle: 'Refined Finish, Thoughtful Care for — Every Detail.',
  },
  {
    id: 'exp-2',
    counter: '/02',
    leftImage: '/images/service-steam-interior.jpg',
    leftAlt: 'High-temp steam cleaning and vacuuming luxury perforated leather seats',
    badgeLabel: 'CABIN HYGIENE',
    badgeTitle: 'Steam Sanitized',
    badgeSubtitle: 'Zero Harsh Residue',
    rightImage: '/images/service-ceramic-polish.jpg',
    rightAlt: 'Precision dual-action machine polishing on blue clearcoat',
    rightPill: 'STUDIO GRADE LED BAY',
    rightTitle: 'Calibrated Lighting, Zero Swirl Compromise.',
  },
  {
    id: 'exp-3',
    counter: '/03',
    leftImage: '/images/service-foam-wash.jpg',
    leftAlt: 'Thick pH-neutral snow foam wash inside Glow On Wheels studio',
    badgeLabel: 'PAINT SAFE PROCESS',
    badgeTitle: 'Touchless Pre-Soak',
    badgeSubtitle: 'Pure Microfiber',
    rightImage: '/images/work-bmw-foam.jpg',
    rightAlt: 'Freshly ceramic coated white BMW 5 Series inside Glow On Wheels bay',
    rightPill: 'TRUSTED BY ENTHUSIASTS',
    rightTitle: 'Showroom Depth, Engineered for Indian Roads.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quoteLead: '“Trusted by car enthusiasts who demand perfection.',
    quoteHighlight:
      ' Glow On Wheels restored my BMW with unmatched precision and attention to every single detail.”',
    tags: ['5-STAR RATING', 'VERIFIED CLIENT', 'CERAMIC COATING'],
    clientName: 'Harpreet Gill',
    vehicleBadge: 'BMW 530D M-SPORT OWNER',
    portraitImage: '/images/testimonial-client.jpg',
    videoThumbImage: '/images/testimonial-video-thumb.jpg',
    reelTitle: 'BMW 530d · Multi-Stage Correction & 9H Ceramic Reel',
    reelDuration: '0:42 Studio Reel',
  },
  {
    id: 't-2',
    quoteLead: '“From thick snow-foam wash to deep underbody protection,',
    quoteHighlight:
      ' my Pajero came out of the Glow On Wheels bay looking sharper than factory delivery.”',
    tags: ['5-STAR RATING', 'VERIFIED CLIENT', 'FULL RESTORATION'],
    clientName: 'Ranveer Sidhu',
    vehicleBadge: 'MITSUBISHI PAJERO 4X4 OWNER',
    portraitImage: '/images/testimonial-client.jpg',
    videoThumbImage: '/images/work-pajero.jpg',
    reelTitle: 'Mitsubishi Pajero · Paint Restoration & Deep Gloss Showcase',
    reelDuration: '0:55 Studio Reel',
  },
  {
    id: 't-3',
    quoteLead: '“Their interior steam wash removed years of dust from my SUV.',
    quoteHighlight:
      ' Every switch, vent, and leather stitch feels fresh, clean, and genuinely cared for.”',
    tags: ['5-STAR RATING', 'VERIFIED CLIENT', 'STEAM & PPF'],
    clientName: 'Vikramjit Grewal',
    vehicleBadge: 'FORD ENDEAVOUR 4X4 OWNER',
    portraitImage: '/images/testimonial-client.jpg',
    videoThumbImage: '/images/work-endeavour-black.jpg',
    reelTitle: 'Ford Endeavour · Jet-Black Mirror Polish & Cabin Steam',
    reelDuration: '0:38 Studio Reel',
  },
];

export const STUDIO_WORK: StudioWorkItem[] = [
  {
    id: 'w-1',
    vehicle: 'BMW 5 Series (530d)',
    plateRegion: 'TRICITY · BAY 01',
    category: 'Ceramic',
    treatment: 'Foam Wash + 2-Stage Correction + 9H Ceramic',
    image: '/images/work-bmw-foam.jpg',
  },
  {
    id: 'w-2',
    vehicle: 'Mitsubishi Pajero SFX',
    plateRegion: 'PB 07 · BAY 02',
    category: 'Restoration',
    treatment: 'Full Exterior Paint Revival + Trim Coat',
    image: '/images/work-pajero.jpg',
  },
  {
    id: 'w-3',
    vehicle: 'Ford Endeavour Titanium',
    plateRegion: 'PB 65 · BAY 01',
    category: 'PPF',
    treatment: 'Jet-Black Gloss Correction + Impact Zone PPF',
    image: '/images/work-endeavour-black.jpg',
  },
  {
    id: 'w-4',
    vehicle: 'Luxury Fleet Snow Foam',
    plateRegion: 'STUDIO BAY',
    category: 'Foam Wash',
    treatment: 'pH-Neutral Snow Foam + Steam Interior Care',
    image: '/images/service-foam-wash.jpg',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-essential',
    code: 'PKG · 01',
    name: 'Signature Foam & Steam',
    tagline: 'Weekly studio maintenance wash with cabin steam refresh.',
    sedanPrice: '₹1,499',
    suvPrice: '₹1,999',
    duration: '2 Hours',
    features: [
      'Snow foam pre-soak & two-bucket microfiber wash',
      '160°C dry-steam interior & AC vent sanitization',
      'Alloy barrel deep clean & satin tire dressing',
      'Carnauba spray sealant & streak-free glass polish',
    ],
  },
  {
    id: 'tier-ceramic',
    code: 'PKG · 02',
    name: '9H Ceramic Studio Shield',
    tagline: 'Complete swirl removal locked under multi-year hydrophobic gloss.',
    sedanPrice: '₹14,999',
    suvPrice: '₹18,999',
    duration: '1–2 Days',
    featured: true,
    features: [
      'Clay-bar & iron-fallout full paint decontamination',
      '3-stage machine compounding & hologram-free polish',
      'Dual-layer 9H ceramic coating on paint, trims & lights',
      'Wheel face ceramic + windshield rain-repellent coat',
    ],
  },
  {
    id: 'tier-ppf',
    code: 'PKG · 03',
    name: 'TPU PPF & Total Armor',
    tagline: 'Maximum stone-chip defense + full interior & underbody care.',
    sedanPrice: '₹49,999',
    suvPrice: '₹59,999',
    duration: '3 Days',
    features: [
      '190-micron self-healing optical TPU Paint Protection Film',
      'Wrapped edges & custom studio-bay installation',
      'Complete interior steam detailing & leather shield',
      'Underbody anti-rust armor + complimentary 1st checkup',
    ],
  },
];

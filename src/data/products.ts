export type ProductCategory =
  | 'Cleansers'
  | 'Serums'
  | 'Moisturizers'
  | 'Lip Care'
  | 'SPF';

export type VisualVariant =
  | 'cleanser-photo'
  | 'serum-photo'
  | 'cream-photo'
  | 'lip-balm'
  | 'spf-tube'
  | 'oil-pump'
  | 'essence-bottle'
  | 'lip-peptide'
  | 'cleanser-bottle'
  | 'recovery-jar';

export interface ProductSize {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  sizes: ProductSize[];
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  keyBenefits: string[];
  ingredients: string[];
  howToUse: string[];
  visual: VisualVariant;
  image?: string;
  galleryImages?: string[];
  bestSeller?: boolean;
  skinType: string;
}

export const PHOTO_ASSETS = {
  heroCampaign: '/src/assets/images/hero_softly_campaign_1797324570318.jpg',
  heroPortrait: '/src/assets/images/hero_skin_portrait_1797323806212.jpg',
  serumDropper: '/src/assets/images/product_serum_dropper_1797323805808.jpg',
  cleanserTube: '/src/assets/images/product_cleanser_tube_1797323808160.jpg',
  creamJar: '/src/assets/images/product_cream_jar_1797323806683.jpg',
  philosophyGel: '/src/assets/images/philosophy_gel_application_1797323808934.jpg',
  journalLips: '/src/assets/images/journal_glossy_lips_1797323807909.jpg',
};

export const CATEGORIES: {
  name: ProductCategory;
  label: string;
  visual: VisualVariant;
  image?: string;
}[] = [
  {
    name: 'Cleansers',
    label: 'Cleansers',
    visual: 'cleanser-photo',
    image: PHOTO_ASSETS.cleanserTube,
  },
  {
    name: 'Serums',
    label: 'Serums',
    visual: 'serum-photo',
    image: PHOTO_ASSETS.serumDropper,
  },
  {
    name: 'Moisturizers',
    label: 'Moisturizers',
    visual: 'cream-photo',
    image: PHOTO_ASSETS.creamJar,
  },
  {
    name: 'Lip Care',
    label: 'Lip Care',
    visual: 'lip-balm',
  },
  {
    name: 'SPF',
    label: 'SPF',
    visual: 'spf-tube',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'gentle-gel-cleanser',
    name: 'Gentle Gel Cleanser',
    category: 'Cleansers',
    price: 1190,
    sizes: [
      { label: '100 ml', price: 1190 },
      { label: '200 ml', price: 1850 },
    ],
    rating: 4.9,
    reviewCount: 342,
    shortDescription: 'pH-balanced jelly wash that lifts away buildup without stripping moisture.',
    description:
      'A cushiony, fragrance-free daily gel cleanser powered by oat amino acids, chamomile water, and glycerin. Melts away sunscreen and everyday grime while leaving skin calm, bouncy, and comfortable.',
    keyBenefits: [
      'Maintains skin-friendly pH 5.5 balance',
      'Zero sulfates, essential oils, or drying alcohols',
      'Rinses cleanly with a soft, dewy finish',
    ],
    ingredients: [
      'Aqua',
      'Glycerin',
      'Sodium Cocoyl Oat Amino Acids',
      'Chamomilla Recutita Flower Water',
      'Panthenol (Pro-Vitamin B5)',
      'Centella Asiatica Extract',
      'Allantoin',
      'Citric Acid',
    ],
    howToUse: [
      'Dampen face with lukewarm water.',
      'Massage one to two pumps across skin in slow circles for 30 seconds.',
      'Rinse thoroughly and pat dry before applying serum.',
    ],
    visual: 'cleanser-photo',
    image: PHOTO_ASSETS.cleanserTube,
    galleryImages: [PHOTO_ASSETS.cleanserTube, PHOTO_ASSETS.philosophyGel],
    bestSeller: true,
    skinType: 'All skin types, including sensitive',
  },
  {
    id: 'prod-2',
    slug: 'radiant-serum',
    name: 'Radiant Serum',
    category: 'Serums',
    price: 2150,
    sizes: [
      { label: '30 ml', price: 2150 },
      { label: '50 ml', price: 2990 },
    ],
    rating: 4.9,
    reviewCount: 418,
    shortDescription: 'Lightweight vitamin C & squalane drops for natural morning luminosity.',
    description:
      'Silky, fast-absorbing brightening drops formulated with 10% stabilized ethyl ascorbic acid, rosehip oil, and plant squalane. Evens out dull tone and leaves a glass-skin sheen without stickiness.',
    keyBenefits: [
      'Visibly brightens uneven tone over 2–4 weeks',
      'Layers smoothly under moisturizer and SPF',
      'Non-irritating stabilized vitamin C derivative',
    ],
    ingredients: [
      'Aqua',
      '3-O-Ethyl Ascorbic Acid',
      'Squalane',
      'Propanediol',
      'Rosa Canina Fruit Oil',
      'Sodium Hyaluronate',
      'Ferulic Acid',
      'Tocopherol',
    ],
    howToUse: [
      'Dispense 3–4 drops onto clean, slightly damp skin every morning.',
      'Press gently into cheeks, forehead, and neck.',
      'Follow with Barrier Cream and Daily Dew SPF 50.',
    ],
    visual: 'serum-photo',
    image: PHOTO_ASSETS.serumDropper,
    galleryImages: [PHOTO_ASSETS.serumDropper, PHOTO_ASSETS.heroPortrait],
    bestSeller: true,
    skinType: 'Dull, normal, combination, or dry skin',
  },
  {
    id: 'prod-3',
    slug: 'barrier-cream',
    name: 'Barrier Cream',
    category: 'Moisturizers',
    price: 2390,
    sizes: [
      { label: '50 ml', price: 2390 },
      { label: '75 ml', price: 3150 },
    ],
    rating: 4.8,
    reviewCount: 289,
    shortDescription: 'Whipped ceramide moisturizer that deeply cushions and calms parched skin.',
    description:
      'A rich yet breathable daily moisturizer packed with skin-identical ceramides, shea butter esters, and colloidal oat. Replenishes compromised moisture barriers overnight and keeps tightness away all day.',
    keyBenefits: [
      '3-ceramide complex mimics natural skin lipids',
      'Calms redness and post-cleansing tightness',
      'Velvet finish with zero heavy grease',
    ],
    ingredients: [
      'Aqua',
      'Caprylic/Capric Triglyceride',
      'Butyrospermum Parkii Butter',
      'Ceramide NP',
      'Ceramide AP',
      'Ceramide EOP',
      'Avena Sativa Kernel Flour',
      'Cholesterol',
      'Squalane',
    ],
    howToUse: [
      'Warm a pearl-sized amount between clean fingertips.',
      'Smooth evenly over face and neck morning and night.',
      'Press extra onto dry areas around cheeks and nose.',
    ],
    visual: 'cream-photo',
    image: PHOTO_ASSETS.creamJar,
    galleryImages: [PHOTO_ASSETS.creamJar, PHOTO_ASSETS.philosophyGel],
    bestSeller: true,
    skinType: 'Dry, sensitive, or barrier-stressed skin',
  },
  {
    id: 'prod-4',
    slug: 'hydrating-lip-balm',
    name: 'Hydrating Lip Balm',
    category: 'Lip Care',
    price: 890,
    sizes: [
      { label: '15 ml', price: 890 },
      { label: 'Duo Pack', price: 1590 },
    ],
    rating: 4.9,
    reviewCount: 512,
    shortDescription: 'Cushiony botanical salve that locks in moisture with a soft natural gloss.',
    description:
      'A non-sticky, pillowy lip treatment blended with cupuaçu butter, prickly pear oil, and vegan lanolin alternatives. Softens dry flakes on contact and leaves a gentle, healthy sheen.',
    keyBenefits: [
      '8-hour cushiony moisture seal',
      'Subtle natural rose sheen, zero artificial flavor',
      'Doubles as an overnight lip mask',
    ],
    ingredients: [
      'Ricinus Communis Seed Oil',
      'Theobroma Grandiflorum Seed Butter',
      'Opuntia Ficus-Indica Seed Oil',
      'Candelilla Cera',
      'Squalane',
      'Tocopherol',
      'Bisabolol',
    ],
    howToUse: [
      'Swipe across clean lips whenever they feel dry or tight.',
      'Apply a generous layer before sleep for plush morning lips.',
    ],
    visual: 'lip-balm',
    galleryImages: [PHOTO_ASSETS.journalLips],
    bestSeller: true,
    skinType: 'Dry or chapped lips',
  },
  {
    id: 'prod-5',
    slug: 'daily-dew-spf-50',
    name: 'Daily Dew SPF 50',
    category: 'SPF',
    price: 1490,
    sizes: [
      { label: '50 ml', price: 1490 },
      { label: '100 ml', price: 2390 },
    ],
    rating: 4.9,
    reviewCount: 274,
    shortDescription: 'Weightless PA++++ broad-spectrum sunscreen with zero white cast.',
    description:
      'A serum-light UV shield engineered for humid days and every skin tone. Powered by modern UV filters, centella, and hyaluronic acid so it feels like a fresh hydrating lotion, never chalky or heavy.',
    keyBenefits: [
      'Broad-spectrum SPF 50 PA++++ protection',
      'Invisible, zero-cast finish on all skin tones',
      'Never pills under makeup or stings eyes',
    ],
    ingredients: [
      'Aqua',
      'Diethylamino Hydroxybenzoyl Hexyl Benzoate',
      'Ethylhexyl Triazone',
      'Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine',
      'Niacinamide',
      'Centella Asiatica Extract',
      'Sodium Hyaluronate',
      'Glycerin',
    ],
    howToUse: [
      'Apply two finger-lengths evenly over face, ears, and neck as the final morning step.',
      'Reapply every 2–3 hours when spending extended time outdoors.',
    ],
    visual: 'spf-tube',
    skinType: 'All skin types',
  },
  {
    id: 'prod-6',
    slug: 'niacinamide-dew-drops',
    name: 'Niacinamide Dew Drops',
    category: 'Serums',
    price: 1890,
    sizes: [
      { label: '30 ml', price: 1890 },
      { label: '50 ml', price: 2650 },
    ],
    rating: 4.8,
    reviewCount: 196,
    shortDescription: '5% niacinamide + zinc gel serum that refines texture and balances shine.',
    description:
      'Formulated at the gentle, clinically backed 5% sweet spot so you get smoother pores, balanced oil, and calmer redness without the sting of overly concentrated formulas.',
    keyBenefits: [
      'Refines uneven texture and visible pores',
      'Calms redness and post-blemish marks',
      'Balances T-zone oil while hydrating dry patches',
    ],
    ingredients: [
      'Aqua',
      'Niacinamide (5%)',
      'Glycerin',
      'Zinc PCA',
      'Panthenol',
      'Camellia Sinensis Leaf Extract',
      'Sodium Hyaluronate',
    ],
    howToUse: [
      'Apply 2–3 drops after cleansing, morning and evening.',
      'Pat gently until absorbed, then seal with moisturizer.',
    ],
    visual: 'serum-photo',
    image: PHOTO_ASSETS.serumDropper,
    skinType: 'Combination, oily, or blemish-prone skin',
  },
  {
    id: 'prod-7',
    slug: 'milky-oat-cleanser',
    name: 'Milky Oat Cleanser',
    category: 'Cleansers',
    price: 1350,
    sizes: [
      { label: '120 ml', price: 1350 },
      { label: '220 ml', price: 2050 },
    ],
    rating: 4.7,
    reviewCount: 141,
    shortDescription: 'Creamy, non-foaming milk cleanser for reactive and dry mornings.',
    description:
      'A comforting botanical milk wash crafted with colloidal oatmeal, sweet almond lipid esters, and rosewater. Designed for days when skin feels sensitized or extra thirsty.',
    keyBenefits: [
      'Zero foam, zero tight feeling afterward',
      'Soothes flaky or windburned skin',
      'Removes light makeup and overnight residue',
    ],
    ingredients: [
      'Aqua',
      'Avena Sativa Kernel Extract',
      'Prunus Amygdalus Dulcis Oil',
      'Glycerin',
      'Cetearyl Olivate',
      'Rosa Damascena Flower Water',
      'Panthenol',
    ],
    howToUse: [
      'Massage directly onto dry or damp skin.',
      'Rinse with cool or lukewarm water, or wipe gently with a damp cloth.',
    ],
    visual: 'cleanser-bottle',
    skinType: 'Dry, reactive, or sensitized skin',
  },
  {
    id: 'prod-8',
    slug: 'soothing-cleansing-oil',
    name: 'Soothing Cleansing Oil',
    category: 'Cleansers',
    price: 1650,
    sizes: [
      { label: '150 ml', price: 1650 },
    ],
    rating: 4.8,
    reviewCount: 168,
    shortDescription: 'Silky sunflower & jojoba oil that emulsifies makeup and SPF effortlessly.',
    description:
      'First-step oil cleanser that glides on effortlessly and turns into a light milky rinse on contact with water—leaving zero cloudy film behind.',
    keyBenefits: [
      'Dissolves waterproof SPF and long-wear tint',
      'Emulsifies cleanly with zero greasy residue',
      'Non-comedogenic botanical seed oils',
    ],
    ingredients: [
      'Helianthus Annuus Seed Oil',
      'Simmondsia Chinensis Seed Oil',
      'Polyglyceryl-4 Oleate',
      'Squalane',
      'Calendula Officinalis Flower Extract',
      'Tocopherol',
    ],
    howToUse: [
      'Pump 2–3 times into dry hands and massage over dry face.',
      'Add a splash of water to emulsify into a soft milk, then rinse.',
    ],
    visual: 'oil-pump',
    skinType: 'All skin types',
  },
  {
    id: 'prod-9',
    slug: 'calm-peptide-essence',
    name: 'Calm Peptide Essence',
    category: 'Serums',
    price: 1990,
    sizes: [
      { label: '100 ml', price: 1990 },
    ],
    rating: 4.7,
    reviewCount: 112,
    shortDescription: 'Plumping multi-weight hyaluronic and copper peptide hydrating essence.',
    description:
      'Bridges the gap between toning and serum with bouncy hydration that floods dehydrated skin cells and prepares your face to absorb richer creams.',
    keyBenefits: [
      'Three molecular weights of hyaluronic acid',
      'Softens fine dehydration lines immediately',
      'Alcohol-free, cooling liquid-gel texture',
    ],
    ingredients: [
      'Aqua',
      'Betaine',
      'Hydrolyzed Hyaluronic Acid',
      'Sodium Hyaluronate',
      'Palmitoyl Tripeptide-1',
      'Aloe Barbadensis Leaf Juice',
    ],
    howToUse: [
      'Pour a few drops into palms after cleansing.',
      'Press gently onto face and neck while skin is still slightly damp.',
    ],
    visual: 'essence-bottle',
    skinType: 'Dehydrated or combination skin',
  },
  {
    id: 'prod-10',
    slug: 'cloud-gel-moisturizer',
    name: 'Cloud Gel Moisturizer',
    category: 'Moisturizers',
    price: 1950,
    sizes: [
      { label: '50 ml', price: 1950 },
    ],
    rating: 4.8,
    reviewCount: 205,
    shortDescription: 'Cooling oil-free water gel infused with snow mushroom and green tea.',
    description:
      'Bouncy, featherlight gel-cream that bursts into cool hydration on contact—ideal for warm climates, humid summers, and oilier complexions.',
    keyBenefits: [
      'Oil-free, breathable 24-hour hydration',
      'Instantly cools flushed or warm skin',
      'Satin-dewy finish that wears beautifully under sunscreen',
    ],
    ingredients: [
      'Aqua',
      'Tremella Fuciformis Sporocarp Extract',
      'Glycerin',
      'Camellia Sinensis Leaf Extract',
      'Panthenol',
      'Carbomer',
      'Arginine',
    ],
    howToUse: [
      'Smooth a generous scoop over cleansed and toned skin morning and night.',
    ],
    visual: 'cream-photo',
    image: PHOTO_ASSETS.creamJar,
    skinType: 'Oily, combination, or humid-climate skin',
  },
  {
    id: 'prod-11',
    slug: 'overnight-recovery-mask',
    name: 'Overnight Recovery Mask',
    category: 'Moisturizers',
    price: 2490,
    sizes: [
      { label: '50 ml', price: 2490 },
    ],
    rating: 4.9,
    reviewCount: 154,
    shortDescription: 'Sleeping balm with madecassoside and squalane for morning bounce.',
    description:
      'Your nighttime rescue step. Forms a breathable cushion over evening serums so you wake up with visibly calmer, softer, and well-rested skin.',
    keyBenefits: [
      'Locks in hydration through dry AC nights',
      'Madecassoside helps soothe stressed skin overnight',
      'Pillow-friendly absorption without tackiness',
    ],
    ingredients: [
      'Aqua',
      'Squalane',
      'Glycerin',
      'Madecassoside',
      'Ceramide NP',
      'Mangifera Indica Seed Butter',
      'Tocopherol',
    ],
    howToUse: [
      'Apply as the last step of your evening routine 2–3 nights a week, or nightly during dry weather.',
    ],
    visual: 'recovery-jar',
    skinType: 'Dry, fatigued, or dehydrated skin',
  },
  {
    id: 'prod-12',
    slug: 'tinted-lip-peptide',
    name: 'Tinted Lip Peptide',
    category: 'Lip Care',
    price: 990,
    sizes: [
      { label: '12 ml', price: 990 },
    ],
    rating: 4.8,
    reviewCount: 230,
    shortDescription: 'Sheer berry-rose peptide gloss that nourishes while adding soft warmth.',
    description:
      'Everything you love about a deeply restorative lip balm, paired with a buildable sheer raspberry wash and plumping peptides.',
    keyBenefits: [
      'Sheer, buildable rose-berry tint',
      'Tripeptide complex visibly smooths lip lines',
      'Glides on without stickiness',
    ],
    ingredients: [
      'Ricinus Communis Seed Oil',
      'Butyrospermum Parkii Butter',
      'Palmitoyl Tripeptide-38',
      'Squalane',
      'Rubus Idaeus Seed Oil',
      'Iron Oxides',
    ],
    howToUse: [
      'Glide directly onto bare lips for a sheer rosy tint, or layer over lip liner.',
    ],
    visual: 'lip-peptide',
    galleryImages: [PHOTO_ASSETS.journalLips],
    skinType: 'All lip types',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

import { PHOTO_ASSETS } from './products';

export interface JournalArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  body: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'skin-barrier-reset-guide',
    category: 'Skin Science',
    title: 'How to tell when your skin barrier needs a quiet reset',
    excerpt:
      'Tightness after rinsing, sudden stinging from gentle products, and dullness are all quiet signals to strip your routine back to basics.',
    readTime: '4 min read',
    date: 'December 2026',
    image: PHOTO_ASSETS.philosophyGel,
    body: [
      'Most of us reach for another exfoliant or brightening serum the moment our skin looks dull or feels rough. Yet more often than not, sluggish texture and sudden sensitivity point to the opposite problem: an overworked moisture barrier.',
      'Think of your stratum corneum like a brick wall. Skin cells are the bricks, and ceramides, fatty acids, and cholesterol form the mortar holding everything calm and resilient. When harsh surfactants, dry weather, or too many actives wear away that mortar, moisture escapes faster and everyday irritants sneak in.',
      'A barrier reset only takes three calm steps for two weeks: a non-stripping pH-balanced cleanser at night (and just cool water in the morning if you are dry), a lipid-rich moisturizer like Barrier Cream on damp skin, and reliable broad-spectrum SPF every morning.',
      'Once redness fades and skin feels bouncy again, reintroduce one active at a time—never three at once. Consistent, gentle care beats aggressive routines every single season.',
    ],
  },
  {
    slug: 'three-step-morning-routine',
    category: 'Daily Routines',
    title: 'The three-step morning routine for busy weekdays',
    excerpt:
      'You do not need an eight-bottle shelf before 9 a.m. Here is how cleanse, protect, and seal keeps skin steady all day.',
    readTime: '3 min read',
    date: 'November 2026',
    image: PHOTO_ASSETS.heroPortrait,
    body: [
      'A sustainable skincare routine is the one you actually enjoy doing on a sleepy Tuesday morning. Complicated ten-step rituals look relaxing on weekends, but consistency comes from keeping daily choices effortless.',
      'Step one: Wake up skin softly. Rinse with lukewarm water or use a single pump of Gentle Gel Cleanser if your skin feels oily. Leave your face slightly damp rather than bone-dry so hydrating ingredients bind more effectively.',
      'Step two: Antioxidant + moisture. Press three drops of Radiant Serum across cheeks and forehead, then follow with a light layer of moisturizer suited to your local humidity.',
      'Step three: Two finger-lengths of Daily Dew SPF 50. Applied last, modern sun protection prevents dark spots, protects collagen, and gives skin a natural satin sheen before you walk out the door.',
    ],
  },
  {
    slug: 'why-lips-chapped-year-round',
    category: 'Ingredient Notes',
    title: 'Why lips lose moisture faster—and what actually keeps them soft',
    excerpt:
      'Unlike the rest of your face, lips have no oil glands of their own. Learn why humectants need an occlusive seal.',
    readTime: '4 min read',
    date: 'November 2026',
    image: PHOTO_ASSETS.journalLips,
    body: [
      'Have you noticed how applying watery lip glosses or mentholated sticks sometimes leaves lips feeling even drier an hour later? Because lip skin is ultra-thin and lacks sebaceous glands, it cannot produce its own protective oil layer.',
      'Water-based hydrators evaporate quickly in air-conditioned rooms or winter wind unless paired with rich plant butters and waxes that physically slow down water loss.',
      'Look for cushiony botanicals like cupuaçu butter, squalane, and prickly pear seed oil—and skip tingling fragrances like camphor or peppermint, which subtly irritate delicate skin.',
      'For overnight repair, dab a drop of hydrating essence onto lips first, then seal immediately with a generous swipe of Hydrating Lip Balm.',
    ],
  },
  {
    slug: 'layering-serum-order-explained',
    category: 'Routines',
    title: 'Thinnest to thickest: the only layering rule you need to remember',
    excerpt:
      'Confused about whether essence goes before vitamin C, or where facial oils fit in? Follow texture, not marketing.',
    readTime: '3 min read',
    date: 'October 2026',
    image: PHOTO_ASSETS.serumDropper,
    body: [
      'Skincare layering does not require memorizing a chemistry textbook. Simply line up your bottles from the wateriest liquid to the richest cream or oil.',
      'Water-light essences and toners absorb fastest when skin is fresh out of the shower. Next come targeted water-based serums like Niacinamide Dew Drops or Radiant Serum.',
      'Moisturizers follow to lock hydration in place, and oil-heavy balms or sunscreens always finish last—during the day, SPF must sit as your top protective shield so UV filters form an even film.',
    ],
  },
];

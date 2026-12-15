import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Leaf, Smile } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES, PHOTO_ASSETS, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

export function HomePage() {
  const { openWishlist } = useStore();
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1160px] space-y-12 px-4 pt-3 pb-6 sm:space-y-16 sm:px-6 lg:px-8">
      {/* 1. Hero Split Card */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Hero showcase"
        className="overflow-hidden rounded-[28px] bg-[#FADBE0] sm:rounded-[32px]"
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left half: softly. editorial campaign poster */}
          <div className="relative aspect-[3/4] w-full overflow-hidden lg:col-span-4">
            <img
              src={PHOTO_ASSETS.heroCampaign}
              alt="softly. skincare campaign featuring cleanser, serum, lip balm, and moisturizer"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <button
              type="button"
              onClick={openWishlist}
              aria-label="View saved favorites"
              className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/75 bg-white/15 text-white backdrop-blur-xs transition-transform hover:scale-105 hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Heart className="h-4.5 w-4.5 stroke-[1.75]" />
            </button>
          </div>

          {/* Right half: pink panel + headline + dropper visual */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#FADBE0] p-7 sm:p-10 lg:col-span-8 lg:p-14">
            {/* Soft organic background blush curve */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-12 h-52 w-52 rounded-full bg-[#F3BCC5]/65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-16 h-60 w-60 rounded-full bg-[#F3BCC5]/55"
            />

            <div className="relative z-10 max-w-[330px]">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
                Skincare for real life
              </p>
              <h1 className="mt-2.5 text-[36px] leading-[1.03] font-bold tracking-[-0.03em] text-[#3D0E16] sm:text-[44px] text-balance">
                Fresh skin.
                <span className="block text-[#A3202F]">Real you.</span>
              </h1>
              <p className="mt-3.5 max-w-[230px] text-[15px] leading-relaxed text-[#703C44]">
                Skincare that fits your every day.
              </p>
              <div className="mt-6">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A1926] whitespace-nowrap"
                >
                  <span>Shop the glow</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Serum bottle cutout showcase on lower right with printed softly. label */}
            <Link
              to="/product/radiant-serum"
              aria-label="Shop Radiant Serum"
              className="relative z-10 mt-5 ml-auto block h-40 w-32 overflow-hidden rounded-[22px] shadow-[0_12px_30px_rgba(163,32,47,0.12)] transition-transform duration-300 hover:-translate-y-1 sm:h-48 sm:w-40 lg:absolute lg:right-8 lg:bottom-5 lg:mt-0"
            >
              <img
                src={PHOTO_ASSETS.serumDropper}
                alt="softly. Radiant Serum dropper bottle"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[58%] left-[48.5%] -translate-x-1/2 text-[11px] font-bold tracking-[-0.03em] text-[#5C1D27]/75 select-none sm:text-[12px]"
              >
                softly.
              </span>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* 2. Shop by Category */}
      <motion.section {...revealProps} aria-labelledby="category-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
              Shop by category
            </p>
            <h2
              id="category-heading"
              className="mt-1.5 text-[28px] leading-tight font-bold tracking-[-0.02em] text-[#3D0E16] sm:text-[34px]"
            >
              Find your{' '}
              <em className="font-serif font-medium italic text-[#A3202F]">
                perfect
              </em>{' '}
              match
            </h2>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3202F] transition-colors hover:text-[#8A1926] whitespace-nowrap"
          >
            <span>Explore all</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 mt-6 flex snap-x gap-3.5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          {CATEGORIES.map((category) => (
            <Link
              key={category.name}
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="group min-w-[154px] shrink-0 snap-start rounded-[24px] bg-[#FCE3E6] p-3.5 transition-transform duration-200 hover:-translate-y-1 md:min-w-0"
            >
              <div className="aspect-[4/4.1] w-full overflow-hidden rounded-[18px] bg-[#FADADD]">
                <ProductVisual
                  visual={category.visual}
                  image={category.image}
                  alt={category.label}
                  className="transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-3 text-center text-sm font-medium text-[#3D0E16] group-hover:text-[#A3202F]">
                {category.label}
              </p>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* 3. Philosophy Banner */}
      <motion.section
        {...revealProps}
        aria-labelledby="philosophy-heading"
        className="overflow-hidden rounded-[28px] bg-[#FCE3E6] sm:rounded-[32px]"
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
              Our philosophy
            </p>
            <h2
              id="philosophy-heading"
              className="mt-2.5 text-[30px] leading-[1.08] font-bold tracking-[-0.025em] text-[#3D0E16] sm:text-[36px] text-balance"
            >
              Simple care.
              <br />
              Lasting{' '}
              <em className="font-serif font-medium italic text-[#A3202F]">
                confidence.
              </em>
            </h2>
            <p className="mt-3.5 max-w-[360px] text-[15px] leading-relaxed text-[#703C44]">
              We believe in skincare that feels good, looks good, and fits real
              life. No heavy promises. Just healthier, happier skin.
            </p>
            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A1926] whitespace-nowrap"
              >
                <span>Learn more</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative h-[200px] sm:h-[240px] lg:col-span-5 lg:h-[300px]">
            {/* Curved pink-to-raspberry accent divider */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-12 z-10 hidden h-[120%] w-24 rounded-r-full bg-[#FCE3E6] lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-4 z-0 hidden h-full w-24 rounded-r-full bg-[#A3202F]/85 lg:block"
            />
            <img
              src={PHOTO_ASSETS.philosophyGel}
              alt="Fingertips gently applying hydrating gel cream onto natural skin"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </motion.section>

      {/* 4. Trust Strip */}
      <motion.section
        {...revealProps}
        aria-label="Brand commitments"
        className="rounded-[24px] bg-[#FCE3E6] px-6 py-7 sm:px-8"
      >
        <div className="grid grid-cols-1 divide-y divide-[#A3202F]/12 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex flex-col items-center py-4 text-center md:py-1 md:px-6">
            <Leaf className="h-5 w-5 text-[#A3202F] stroke-[1.75]" />
            <h3 className="mt-2.5 text-sm font-semibold text-[#3D0E16]">
              Gentle ingredients
            </h3>
            <p className="mt-0.5 text-xs text-[#703C44]">Kind to your skin.</p>
          </div>

          <div className="flex flex-col items-center py-4 text-center md:py-1 md:px-6">
            <Smile className="h-5 w-5 text-[#A3202F] stroke-[1.75]" />
            <h3 className="mt-2.5 text-sm font-semibold text-[#3D0E16]">
              Real results
            </h3>
            <p className="mt-0.5 text-xs text-[#703C44]">You can see.</p>
          </div>

          <div className="flex flex-col items-center py-4 text-center md:py-1 md:px-6">
            <Heart className="h-5 w-5 text-[#A3202F] stroke-[1.75]" />
            <h3 className="mt-2.5 text-sm font-semibold text-[#3D0E16]">
              A more confident you
            </h3>
            <p className="mt-0.5 text-xs text-[#703C44]">Every day.</p>
          </div>
        </div>
      </motion.section>

      {/* 5. Best-Sellers */}
      <motion.section {...revealProps} aria-labelledby="bestsellers-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
              Best-sellers
            </p>
            <h2
              id="bestsellers-heading"
              className="mt-1.5 text-[28px] leading-tight font-bold tracking-[-0.02em] text-[#3D0E16] sm:text-[34px]"
            >
              Our{' '}
              <em className="font-serif font-medium italic text-[#A3202F]">
                favorites
              </em>
            </h2>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3202F] transition-colors hover:text-[#8A1926] whitespace-nowrap"
          >
            <span>Shop all</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} showQuickAdd />
          ))}
        </div>
      </motion.section>

      {/* 6. Beauty Journal Banner */}
      <motion.section
        {...revealProps}
        aria-labelledby="journal-heading"
        className="overflow-hidden rounded-[28px] bg-[#FCE3E6] sm:rounded-[32px]"
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
              Beauty journal
            </p>
            <h2
              id="journal-heading"
              className="mt-2 text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-[#3D0E16] sm:text-[34px]"
            >
              Skincare for real life
            </h2>
            <p className="mt-3 max-w-[280px] text-[15px] leading-relaxed text-[#703C44]">
              Tips, routines and stories for your best skin yet.
            </p>
            <div className="mt-6">
              <Link
                to="/journal"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFF7F8] px-5 py-2.5 text-sm font-medium text-[#3D0E16] transition-colors hover:bg-white whitespace-nowrap"
              >
                <span>Read the blog</span>
                <ArrowRight className="h-4 w-4 text-[#A3202F]" />
              </Link>
            </div>
          </div>

          <div className="relative h-[180px] sm:h-[210px] lg:col-span-5 lg:h-[250px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-12 z-10 hidden h-[120%] w-24 rounded-r-full bg-[#FCE3E6] lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-3 z-0 hidden h-full w-24 rounded-r-full bg-[#A3202F]/90 lg:block"
            />
            <img
              src={PHOTO_ASSETS.journalLips}
              alt="Close-up of naturally hydrated glossy lips"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
}

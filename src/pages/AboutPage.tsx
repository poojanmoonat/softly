import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Heart, Leaf, Recycle } from 'lucide-react';
import { motion } from 'motion/react';
import { PHOTO_ASSETS } from '../data/products';

const FAQS = [
  {
    q: 'Are softly. products safe for sensitive or acne-prone skin?',
    a: 'Yes. Every formula is pH-balanced, fragrance-free, and tested on sensitive skin without drying alcohols, essential oils, or harsh sulfates.',
  },
  {
    q: 'Are your formulas cruelty-free and vegan?',
    a: '100%. We never test on animals at any stage of development and formulate exclusively with plant-derived and lab-crafted vegan lipids.',
  },
  {
    q: 'How long does shipping across India take?',
    a: 'Orders ship within 24 business hours and arrive in 2–5 working days across metro and Tier-2 cities. Shipping is complimentary on orders over ₹2,000.',
  },
  {
    q: 'How do I recycle empty bottles and jars?',
    a: 'Rinse your frosted glass bottles or squeeze tubes and place them in household glass/plastic recycling, or drop 5 empties through our Rewards program for store credit.',
  },
];

export function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[1160px] space-y-12 px-4 pt-6 pb-14 sm:px-6 lg:px-8">
      {/* Split Story Header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-[28px] bg-[#FCE3E6] sm:rounded-[32px]"
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center p-8 sm:p-11 lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
              Our story
            </p>
            <h1 className="mt-2.5 text-[32px] leading-[1.08] font-bold tracking-[-0.025em] text-[#3D0E16] sm:text-[40px] text-balance">
              Skincare made for{' '}
              <em className="font-serif font-medium italic text-[#A3202F]">
                real mornings.
              </em>
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#703C44]">
              softly. started with a simple frustration: bathroom shelves packed
              with ten-step promises, stinging acids, and routines nobody had
              time for. We partnered with formulation chemists to craft calm,
              barrier-first essentials you genuinely look forward to wearing.
            </p>
            <div className="mt-7">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
              >
                <span>Explore the range</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="h-[220px] sm:h-[260px] lg:col-span-5 lg:h-[310px]">
            <img
              src={PHOTO_ASSETS.philosophyGel}
              alt="Applying gentle hydrating gel cream"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </motion.section>

      {/* Sustainability Section */}
      <section id="sustainability" className="scroll-mt-20">
        <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
          Sustainability
        </p>
        <h2 className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#3D0E16] sm:text-[34px]">
          Thoughtful from{' '}
          <em className="font-serif font-medium italic text-[#A3202F]">
            jar to shelf
          </em>
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-[24px] bg-[#FCE3E6] p-7">
            <Leaf className="h-6 w-6 text-[#A3202F]" />
            <h3 className="mt-4 text-lg font-semibold text-[#3D0E16]">
              Clean formulation standards
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#703C44]">
              Every ingredient serves a clear barrier or hydration purpose—never
              dyes, parabens, or synthetic fragrance fillers.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#FCE3E6] p-7">
            <Recycle className="h-6 w-6 text-[#A3202F]" />
            <h3 className="mt-4 text-lg font-semibold text-[#3D0E16]">
              Recyclable glass & mono-tubes
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#703C44]">
              Our serum droppers and cream jars use reusable frosted glass paired
              with FSC-certified paper cartons printed with soy ink.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#FCE3E6] p-7">
            <Heart className="h-6 w-6 text-[#A3202F]" />
            <h3 className="mt-4 text-lg font-semibold text-[#3D0E16]">
              Small-batch freshness
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#703C44]">
              Produced in measured small batches so active vitamins and plant
              lipids reach your vanity at peak potency.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="scroll-mt-20">
        <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
          FAQ
        </p>
        <h2 className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#3D0E16] sm:text-[34px]">
          Common questions
        </h2>

        <div className="mt-6 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-[20px] bg-[#FCE3E6]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[#3D0E16]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#A3202F] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-[#703C44]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

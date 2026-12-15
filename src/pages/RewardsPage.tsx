import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Recycle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function RewardsPage() {
  return (
    <div className="mx-auto max-w-[1160px] space-y-10 px-4 pt-6 pb-14 sm:px-6 lg:px-8">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-[28px] bg-[#FCE3E6] p-8 sm:p-12"
      >
        <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
          softly. club
        </p>
        <h1 className="mt-2 text-[34px] leading-tight font-bold tracking-[-0.025em] text-[#3D0E16] sm:text-[42px]">
          Kind habits,{' '}
          <em className="font-serif font-medium italic text-[#A3202F]">
            rewarded.
          </em>
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#703C44]">
          Earn points every time you restock your daily favorites or return
          five rinsed glass jars for recycling. Redeem points straight toward
          full-size formulas.
        </p>
        <div className="mt-7">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
          >
            <span>Start earning</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-[24px] bg-[#FCE3E6] p-7">
          <Sparkles className="h-6 w-6 text-[#A3202F]" />
          <h2 className="mt-4 text-lg font-semibold text-[#3D0E16]">
            Earn on every order
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#703C44]">
            Collect 1 glow point for every ₹100 spent. Points never expire as
            long as your routine stays active.
          </p>
        </div>

        <div className="rounded-[24px] bg-[#FCE3E6] p-7">
          <Recycle className="h-6 w-6 text-[#A3202F]" />
          <h2 className="mt-4 text-lg font-semibold text-[#3D0E16]">
            Return 5 empties
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#703C44]">
            Send back five clean bottles or cream jars to receive a ₹500 voucher
            toward your next refill.
          </p>
        </div>

        <div className="rounded-[24px] bg-[#FCE3E6] p-7">
          <Gift className="h-6 w-6 text-[#A3202F]" />
          <h2 className="mt-4 text-lg font-semibold text-[#3D0E16]">
            Birthday lip balm
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#703C44]">
            Enjoy a complimentary Hydrating Lip Balm during your birthday month
            with any order.
          </p>
        </div>
      </div>
    </div>
  );
}

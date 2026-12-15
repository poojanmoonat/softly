import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="mx-auto max-w-[820px] px-4 pt-6 pb-16 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#703C44] hover:text-[#A3202F]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back home</span>
      </Link>

      <div className="mt-6 rounded-[28px] bg-[#FCE3E6] p-8 sm:p-12">
        <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
          {isPrivacy ? 'Privacy policy' : 'Terms of use'}
        </p>
        <h1 className="mt-2 text-[32px] font-bold tracking-[-0.025em] text-[#3D0E16]">
          {isPrivacy ? 'Your data, treated gently.' : 'Simple terms for shopping softly.'}
        </h1>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#703C44]">
          {isPrivacy ? (
            <>
              <p>
                softly. stores your shopping bag and saved wishlist locally in
                your browser using localStorage so your favorites stay put
                between visits without requiring an account.
              </p>
              <p>
                We never sell personal contact information to third parties.
                Information submitted through our contact or newsletter forms is
                used solely to respond to your skincare inquiries or share
                product updates you opted into.
              </p>
            </>
          ) : (
            <>
              <p>
                All prices listed on softly. are displayed in Indian Rupees (₹)
                inclusive of applicable taxes. Orders qualify for complimentary
                express shipping above ₹2,000.
              </p>
              <p>
                Unopened skincare items may be returned within 30 days of
                delivery. Reach out to care@softlyskin.in for assistance with any
                order.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

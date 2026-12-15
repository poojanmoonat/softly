import { useState } from 'react';
import { VisualVariant } from '../data/products';

interface ProductVisualProps {
  visual: VisualVariant;
  image?: string;
  alt: string;
  className?: string;
  compact?: boolean;
}

function StudioCosmeticSvg({ visual }: { visual: VisualVariant }) {
  switch (visual) {
    case 'lip-balm':
    case 'lip-peptide': {
      const isTinted = visual === 'lip-peptide';
      return (
        <svg
          viewBox="0 0 220 260"
          className="h-full w-full drop-shadow-[0_14px_20px_rgba(125,30,45,0.12)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`tube-${visual}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={isTinted ? '#DF8998' : '#F3C5CD'} />
              <stop offset="38%" stopColor={isTinted ? '#F2B2BE' : '#FCE2E6'} />
              <stop offset="72%" stopColor={isTinted ? '#D47586' : '#EBB3BD'} />
              <stop offset="100%" stopColor={isTinted ? '#BA5E6E' : '#DA9CA7'} />
            </linearGradient>
            <linearGradient id={`cap-${visual}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={isTinted ? '#A3202F' : '#EAC0C8'} />
              <stop offset="45%" stopColor={isTinted ? '#C43848' : '#F8DCE1'} />
              <stop offset="100%" stopColor={isTinted ? '#801723' : '#D59FA9'} />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="236" rx="34" ry="7" fill="#C97F8C" opacity="0.24" />
          {/* Tube body */}
          <rect
            x="83"
            y="84"
            width="54"
            height="148"
            rx="14"
            fill={`url(#tube-${visual})`}
          />
          {/* Cap */}
          <rect
            x="83"
            y="42"
            width="54"
            height="56"
            rx="12"
            fill={`url(#cap-${visual})`}
          />
          {/* Gloss highlight */}
          <rect
            x="92"
            y="48"
            width="7"
            height="176"
            rx="3.5"
            fill="#FFFFFF"
            opacity="0.32"
          />
          {/* Subtle seam */}
          <line
            x1="83"
            y1="97"
            x2="137"
            y2="97"
            stroke="#9A4E5B"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <text
            x="110"
            y="164"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            letterSpacing="-0.02em"
            fill={isTinted ? '#FFFFFF' : '#7D3541'}
            opacity="0.72"
            fontFamily="DM Sans, sans-serif"
          >
            softly.
          </text>
        </svg>
      );
    }
    case 'spf-tube': {
      return (
        <svg
          viewBox="0 0 220 260"
          className="h-full w-full drop-shadow-[0_14px_20px_rgba(125,30,45,0.12)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="spfBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5ECEE" />
              <stop offset="40%" stopColor="#FFFFFF" />
              <stop offset="78%" stopColor="#F6E0E4" />
              <stop offset="100%" stopColor="#E6C3CA" />
            </linearGradient>
            <linearGradient id="spfCap" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EBBBC4" />
              <stop offset="42%" stopColor="#FADCE1" />
              <stop offset="100%" stopColor="#D79CA7" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="236" rx="44" ry="8" fill="#C97F8C" opacity="0.22" />
          {/* Tapered squeeze tube */}
          <path
            d="M58 46 L162 46 L146 196 C145 201 140 204 134 204 L86 204 C80 204 75 201 74 196 Z"
            fill="url(#spfBody)"
          />
          {/* Top crimp */}
          <rect x="57" y="38" width="106" height="10" rx="2" fill="#E8C6CC" />
          <g stroke="#B87E88" strokeOpacity="0.35" strokeWidth="1">
            {Array.from({ length: 18 }).map((_, i) => (
              <line key={i} x1={62 + i * 5.6} y1="39" x2={62 + i * 5.6} y2="47" />
            ))}
          </g>
          {/* Flip cap */}
          <rect x="81" y="198" width="58" height="34" rx="8" fill="url(#spfCap)" />
          <path
            d="M99 224 C99 218 121 218 121 224 L121 232 L99 232 Z"
            fill="#C98A95"
            opacity="0.35"
          />
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#A3202F"
            opacity="0.78"
            fontFamily="DM Sans, sans-serif"
          >
            softly.
          </text>
          <text
            x="110"
            y="124"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="0.12em"
            fill="#703C44"
            opacity="0.65"
            fontFamily="DM Sans, sans-serif"
          >
            SPF 50 PA++++
          </text>
        </svg>
      );
    }
    case 'oil-pump':
    case 'cleanser-bottle':
    case 'essence-bottle': {
      const isOil = visual === 'oil-pump';
      const isEssence = visual === 'essence-bottle';
      return (
        <svg
          viewBox="0 0 220 260"
          className="h-full w-full drop-shadow-[0_14px_20px_rgba(125,30,45,0.12)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`bottle-${visual}`} x1="0" y1="0" x2="1" y2="0">
              <stop
                offset="0%"
                stopColor={isOil ? '#F5D6C6' : isEssence ? '#F3CCD4' : '#F4D8DD'}
              />
              <stop offset="35%" stopColor="#FFF0F2" />
              <stop
                offset="75%"
                stopColor={isOil ? '#EAC1AE' : isEssence ? '#E7B0BC' : '#E7BCC4'}
              />
              <stop offset="100%" stopColor="#D79CA7" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="236" rx="46" ry="8" fill="#C97F8C" opacity="0.22" />
          {/* Bottle cylinder */}
          <rect
            x="68"
            y="84"
            width="84"
            height="148"
            rx="22"
            fill={`url(#bottle-${visual})`}
          />
          {/* Shoulder highlight */}
          <rect
            x="78"
            y="92"
            width="11"
            height="130"
            rx="5.5"
            fill="#FFFFFF"
            opacity="0.4"
          />
          {/* Neck */}
          <rect x="94" y="64" width="32" height="24" rx="4" fill="#E9BDC5" />
          {isOil ? (
            <>
              <rect x="97" y="42" width="26" height="24" rx="5" fill="#F8E2E6" />
              <path
                d="M106 42 L134 38 L134 45 L106 49 Z"
                fill="#EFC8CF"
              />
            </>
          ) : (
            <rect x="91" y="42" width="38" height="28" rx="9" fill="#F9E5E9" />
          )}
          <text
            x="110"
            y="162"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#6E2834"
            opacity="0.7"
            fontFamily="DM Sans, sans-serif"
          >
            softly.
          </text>
        </svg>
      );
    }
    case 'recovery-jar':
    case 'cream-photo': {
      return (
        <svg
          viewBox="0 0 220 260"
          className="h-full w-full drop-shadow-[0_14px_20px_rgba(125,30,45,0.12)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="jarGlass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EBC0C8" />
              <stop offset="35%" stopColor="#FCE9EC" />
              <stop offset="78%" stopColor="#E6B2BC" />
              <stop offset="100%" stopColor="#D396A2" />
            </linearGradient>
            <linearGradient id="jarLid" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F2CBD2" />
              <stop offset="40%" stopColor="#FCE7EB" />
              <stop offset="100%" stopColor="#DBA1AC" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="222" rx="64" ry="9" fill="#C97F8C" opacity="0.22" />
          <rect x="52" y="128" width="116" height="88" rx="22" fill="url(#jarGlass)" />
          <rect x="50" y="96" width="120" height="38" rx="12" fill="url(#jarLid)" />
          <rect x="64" y="138" width="12" height="66" rx="6" fill="#FFFFFF" opacity="0.35" />
          <text
            x="110"
            y="178"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#7D3541"
            opacity="0.7"
            fontFamily="DM Sans, sans-serif"
          >
            softly.
          </text>
        </svg>
      );
    }
    case 'serum-photo':
    default: {
      return (
        <svg
          viewBox="0 0 220 260"
          className="h-full w-full drop-shadow-[0_14px_20px_rgba(125,30,45,0.12)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="dropperGlass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ECC1C9" />
              <stop offset="38%" stopColor="#FDEAEF" />
              <stop offset="78%" stopColor="#E4AEB8" />
              <stop offset="100%" stopColor="#D495A1" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="236" rx="44" ry="8" fill="#C97F8C" opacity="0.22" />
          <rect x="70" y="106" width="80" height="124" rx="20" fill="url(#dropperGlass)" />
          <rect x="88" y="76" width="44" height="32" rx="8" fill="#E8B7C0" />
          <rect x="97" y="42" width="26" height="38" rx="13" fill="#FFF9FA" />
          <rect x="80" y="116" width="10" height="102" rx="5" fill="#FFFFFF" opacity="0.4" />
          <text
            x="110"
            y="174"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#7D3541"
            opacity="0.7"
            fontFamily="DM Sans, sans-serif"
          >
            softly.
          </text>
        </svg>
      );
    }
  }
}

function getPhotoLabelStyle(visual: VisualVariant): {
  topClass: string;
  leftClass: string;
  sizeClass: string;
} | null {
  switch (visual) {
    case 'cleanser-photo':
      return {
        topClass: 'top-[38%]',
        leftClass: 'left-1/2 -translate-x-1/2',
        sizeClass: 'text-[11px] sm:text-[13px]',
      };
    case 'serum-photo':
      return {
        topClass: 'top-[58%]',
        leftClass: 'left-[48.5%] -translate-x-1/2',
        sizeClass: 'text-[11px] sm:text-[13px]',
      };
    case 'cream-photo':
      return {
        topClass: 'top-[62%]',
        leftClass: 'left-[48.5%] -translate-x-1/2',
        sizeClass: 'text-[11px] sm:text-[13px]',
      };
    default:
      return null;
  }
}

export function ProductVisual({
  visual,
  image,
  alt,
  className = '',
  compact = false,
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const labelStyle = getPhotoLabelStyle(visual);

  if (image && !imgFailed) {
    return (
      <div className="relative h-full w-full">
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover object-center ${className}`}
        />
        {labelStyle && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute ${labelStyle.topClass} ${labelStyle.leftClass} ${
              compact ? 'text-[6.5px]' : labelStyle.sizeClass
            } font-bold tracking-[-0.03em] text-[#5C1D27]/75 select-none`}
          >
            softly.
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-b from-[#FCE6E9] to-[#F9D5DA] ${
        compact ? 'p-1.5' : 'p-5'
      } ${className}`}
    >
      <StudioCosmeticSvg visual={visual} />
    </div>
  );
}

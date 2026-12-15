import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { formatINR, PHOTO_ASSETS, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'usage'>('ingredients');

  useEffect(() => {
    setSelectedSizeIndex(0);
    setActiveSlide(0);
    setActiveTab('ingredients');
  }, [slug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1160px] px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#3D0E16]">Product not found</h1>
        <p className="mt-2 text-sm text-[#703C44]">
          This formula may have moved or sold out.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white hover:bg-[#8A1926]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to shop</span>
        </Link>
      </div>
    );
  }

  const currentSize = product.sizes[selectedSizeIndex] ?? product.sizes[0];
  const wishlisted = isWishlisted(product.id);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const gallerySlides: { type: 'primary' | 'photo'; image?: string; label: string }[] = [
    { type: 'primary', image: product.image, label: `${product.name} studio shot` },
    ...(product.galleryImages ?? [PHOTO_ASSETS.philosophyGel])
      .filter((img) => img !== product.image)
      .map((img, i) => ({
        type: 'photo' as const,
        image: img,
        label: `${product.name} texture view ${i + 2}`,
      })),
  ];

  const currentSlide = gallerySlides[activeSlide] ?? gallerySlides[0];

  return (
    <div className="mx-auto max-w-[1160px] px-4 pt-5 pb-14 sm:px-6 lg:px-8">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#703C44] transition-colors hover:text-[#A3202F]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to shop</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left Gallery */}
        <div className="lg:col-span-6">
          <div className="aspect-[4/4.2] w-full overflow-hidden rounded-[28px] bg-[#FCE3E6] sm:rounded-[32px]">
            {currentSlide.type === 'primary' ? (
              <ProductVisual
                visual={product.visual}
                image={product.image}
                alt={currentSlide.label}
              />
            ) : (
              <img
                src={currentSlide.image}
                alt={currentSlide.label}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            )}
          </div>

          {gallerySlides.length > 1 && (
            <div className="mt-3.5 flex gap-3">
              {gallerySlides.map((slide, index) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`h-20 w-20 overflow-hidden rounded-2xl border-2 bg-[#FCE3E6] transition-all ${
                    activeSlide === index
                      ? 'border-[#A3202F]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`View ${slide.label}`}
                >
                  {slide.type === 'primary' ? (
                    <ProductVisual
                      visual={product.visual}
                      image={product.image}
                      alt={slide.label}
                      compact
                    />
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.label}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Purchase Module */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
            {product.category} · {product.skinType}
          </p>

          <h1 className="mt-2 text-[32px] leading-tight font-bold tracking-[-0.025em] text-[#3D0E16] sm:text-[40px]">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-2xl font-semibold text-[#3D0E16] tabular-nums">
              {formatINR(currentSize.price)}
            </span>
            <span aria-hidden="true" className="text-[#A3202F]/30">
              |
            </span>
            <div className="flex items-center gap-1 text-sm text-[#703C44] tabular-nums">
              <Star className="h-4 w-4 fill-[#A3202F] text-[#A3202F]" />
              <span className="font-semibold text-[#3D0E16]">
                {product.rating.toFixed(1)}
              </span>
              <span>({product.reviewCount} reviews)</span>
            </div>
          </div>

          <p className="mt-4 text-[15px] leading-relaxed text-[#703C44]">
            {product.description}
          </p>

          {/* Key Benefits */}
          <ul className="mt-5 space-y-2">
            {product.keyBenefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-2.5 text-sm text-[#3D0E16]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#A3202F]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          {/* Size Selector */}
          <div className="mt-7">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#703C44]">
              Size
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.sizes.map((size, idx) => {
                const active = selectedSizeIndex === idx;
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors tabular-nums ${
                      active
                        ? 'bg-[#3D0E16] text-white'
                        : 'bg-[#FCE3E6] text-[#3D0E16] hover:bg-[#FADADD]'
                    }`}
                  >
                    {size.label} — {formatINR(size.price)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-7 flex items-center gap-3">
            <button
              type="button"
              onClick={() => addToCart(product, currentSize.label)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#A3202F] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to bag — {formatINR(currentSize.price)}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FCE3E6] text-[#A3202F] transition-colors hover:bg-[#FADADD]"
            >
              <Heart
                className={`h-5 w-5 ${wishlisted ? 'fill-[#A3202F]' : ''}`}
              />
            </button>
          </div>

          {/* Ingredients & How to Use Tabs */}
          <div className="mt-9 rounded-[24px] bg-[#FCE3E6] p-6">
            <div className="flex gap-6 border-b border-[#A3202F]/12 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab('ingredients')}
                className={`text-sm font-semibold transition-colors ${
                  activeTab === 'ingredients'
                    ? 'text-[#A3202F]'
                    : 'text-[#703C44] hover:text-[#3D0E16]'
                }`}
              >
                Full Ingredients
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('usage')}
                className={`text-sm font-semibold transition-colors ${
                  activeTab === 'usage'
                    ? 'text-[#A3202F]'
                    : 'text-[#703C44] hover:text-[#3D0E16]'
                }`}
              >
                How to Use
              </button>
            </div>

            {activeTab === 'ingredients' ? (
              <p className="mt-4 text-sm leading-relaxed text-[#703C44]">
                {product.ingredients.join(', ')}.
              </p>
            ) : (
              <ol className="mt-4 space-y-2 text-sm text-[#703C44]">
                {product.howToUse.map((step, index) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="font-semibold text-[#A3202F] tabular-nums">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </motion.div>

      {/* You May Also Like */}
      <section aria-labelledby="related-heading" className="mt-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
              Pair it with
            </p>
            <h2
              id="related-heading"
              className="mt-1 text-[26px] font-bold tracking-[-0.02em] text-[#3D0E16] sm:text-[30px]"
            >
              You may also{' '}
              <em className="font-serif font-medium italic text-[#A3202F]">
                like
              </em>
            </h2>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} showQuickAdd />
          ))}
        </div>
      </section>
    </div>
  );
}

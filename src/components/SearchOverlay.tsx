import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatINR, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed)
      )
    : PRODUCTS.slice(0, 4);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#3D0E16]/35 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-label="Search skincare products"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[28px] bg-[#FDEEEE] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2.5">
              <Search className="h-4 w-4 text-[#A3202F]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cleansers, serums, SPF, lip balm..."
                className="w-full bg-transparent text-sm text-[#3D0E16] placeholder-[#703C44]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#703C44] hover:bg-[#FCE3E6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <p className="px-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
                {trimmed ? `Results (${results.length})` : 'Popular Essentials'}
              </p>

              {results.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#703C44]">
                  No products found for “{query}”. Try searching “serum” or “SPF”.
                </p>
              ) : (
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {results.slice(0, 6).map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={closeSearch}
                      className="flex items-center gap-3.5 rounded-2xl bg-[#FCE3E6] p-2.5 transition-colors hover:bg-[#FADADD]"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#FADADD]">
                        <ProductVisual
                          visual={product.visual}
                          image={product.image}
                          alt={product.name}
                          compact
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#3D0E16]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#703C44] tabular-nums">
                          {product.category} · {formatINR(product.price)}
                        </p>
                      </div>
                      <ArrowRight className="mr-1 h-4 w-4 shrink-0 text-[#A3202F]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

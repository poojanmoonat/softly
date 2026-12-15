import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatINR, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export function WishlistDrawer() {
  const { isWishlistOpen, closeWishlist, wishlist, toggleWishlist, addToCart } =
    useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeWishlist}
            className="fixed inset-0 bg-[#3D0E16]/35 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-label="Saved wishlist"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FDEEEE] text-[#3D0E16] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#A3202F]/10 px-6 py-5">
              <h2 className="text-lg font-semibold tracking-tight">
                Saved Favorites
              </h2>
              <button
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#3D0E16] transition-colors hover:bg-[#FCE3E6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE3E6] text-[#A3202F]">
                    <Heart className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-medium text-[#3D0E16]">
                    Nothing saved yet
                  </h3>
                  <p className="mt-1.5 max-w-[250px] text-sm text-[#703C44]">
                    Tap the heart icon on any formula to keep your favorites handy.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeWishlist}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
                  >
                    <span>Browse skincare</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {savedProducts.map((product) => (
                    <li
                      key={product.id}
                      className="flex gap-4 rounded-[20px] bg-[#FCE3E6] p-3.5"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeWishlist}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#FADADD]"
                      >
                        <ProductVisual
                          visual={product.visual}
                          image={product.image}
                          alt={product.name}
                          compact
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={closeWishlist}
                              className="text-sm font-semibold text-[#3D0E16] hover:text-[#A3202F]"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-[#703C44] tabular-nums">
                              {formatINR(product.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="rounded-full p-1 text-[#A3202F] hover:bg-white/60"
                          >
                            <Heart className="h-4 w-4 fill-[#A3202F]" />
                          </button>
                        </div>

                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#A3202F] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#8A1926]"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>Move to bag</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

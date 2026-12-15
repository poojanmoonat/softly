import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';

export function Navbar() {
  const { cartCount, wishlist, openCart, openWishlist, openSearch } = useStore();
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setIsShopOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsShopOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FDEEEE]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="text-[24px] font-bold tracking-[-0.03em] text-[#A3202F] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3202F] rounded-sm"
        >
          softly.
        </Link>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#3D0E16]"
        >
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setIsShopOpen((prev) => !prev)}
              aria-expanded={isShopOpen}
              className="inline-flex items-center gap-1 py-1 text-[#3D0E16] transition-colors hover:text-[#A3202F] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3202F] rounded-sm"
            >
              <span>Shop</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  isShopOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isShopOpen && (
              <div className="absolute left-0 top-full mt-2 w-52 rounded-[20px] border border-[#A3202F]/10 bg-[#FFF8F8] p-2 shadow-lg">
                <Link
                  to="/shop"
                  className="block rounded-xl px-3.5 py-2 text-sm font-medium text-[#3D0E16] transition-colors hover:bg-[#FCE3E6] hover:text-[#A3202F]"
                >
                  Shop all
                </Link>
                <div className="my-1 h-px bg-[#A3202F]/10" />
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.name}
                    to={`/shop?category=${encodeURIComponent(category.name)}`}
                    className="block rounded-xl px-3.5 py-2 text-sm text-[#703C44] transition-colors hover:bg-[#FCE3E6] hover:text-[#A3202F]"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/about"
            className="py-1 transition-colors hover:text-[#A3202F] whitespace-nowrap shrink-0"
          >
            About
          </Link>
          <Link
            to="/journal"
            className="py-1 transition-colors hover:text-[#A3202F] whitespace-nowrap shrink-0"
          >
            Journal
          </Link>
          <Link
            to="/rewards"
            className="py-1 transition-colors hover:text-[#A3202F] whitespace-nowrap shrink-0"
          >
            Rewards
          </Link>
        </nav>

        {/* Zone 3: Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#3D0E16] transition-colors hover:bg-[#FCE3E6] hover:text-[#A3202F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3202F]"
          >
            <Search className="h-[18px] w-[18px] stroke-[1.8]" />
          </button>

          <button
            type="button"
            onClick={openWishlist}
            aria-label="Open wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#3D0E16] transition-colors hover:bg-[#FCE3E6] hover:text-[#A3202F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3202F]"
          >
            <Heart className="h-[18px] w-[18px] stroke-[1.8]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#A3202F] px-1 text-[10px] font-semibold text-white tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping bag"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#3D0E16] transition-colors hover:bg-[#FCE3E6] hover:text-[#A3202F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3202F]"
          >
            <ShoppingBag className="h-[18px] w-[18px] stroke-[1.8]" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#A3202F] px-1 text-[10px] font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#3D0E16] transition-colors hover:bg-[#FCE3E6] md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {isMobileMenuOpen && (
        <div className="border-t border-[#A3202F]/10 bg-[#FDEEEE] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <Link
              to="/shop"
              className="rounded-2xl px-4 py-3 text-base font-medium text-[#3D0E16] hover:bg-[#FCE3E6]"
            >
              Shop all
            </Link>
            <div className="grid grid-cols-2 gap-1 px-2 pb-2">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.name}
                  to={`/shop?category=${encodeURIComponent(category.name)}`}
                  className="rounded-xl px-3 py-2 text-sm text-[#703C44] hover:bg-[#FCE3E6]"
                >
                  {category.label}
                </Link>
              ))}
            </div>
            <Link
              to="/about"
              className="rounded-2xl px-4 py-3 text-base font-medium text-[#3D0E16] hover:bg-[#FCE3E6]"
            >
              About
            </Link>
            <Link
              to="/journal"
              className="rounded-2xl px-4 py-3 text-base font-medium text-[#3D0E16] hover:bg-[#FCE3E6]"
            >
              Journal
            </Link>
            <Link
              to="/rewards"
              className="rounded-2xl px-4 py-3 text-base font-medium text-[#3D0E16] hover:bg-[#FCE3E6]"
            >
              Rewards
            </Link>
            <Link
              to="/contact"
              className="rounded-2xl px-4 py-3 text-base font-medium text-[#3D0E16] hover:bg-[#FCE3E6]"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

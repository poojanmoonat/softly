import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES, ProductCategory, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [wishlistOnly, setWishlistOnly] = useState(false);

  const { wishlist } = useStore();

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'All') {
      list = list.filter(
        (p) => p.category === (selectedCategory as ProductCategory)
      );
    }

    if (wishlistOnly) {
      list = list.filter((p) => wishlist.includes(p.id));
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        list.sort(
          (a, b) => Number(Boolean(b.bestSeller)) - Number(Boolean(a.bestSeller))
        );
        break;
    }

    return list;
  }, [selectedCategory, sortBy, wishlistOnly, wishlist]);

  const filterTabs = ['All', ...CATEGORIES.map((c) => c.name)];

  return (
    <div className="mx-auto max-w-[1160px] px-4 pt-6 pb-12 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-[28px] bg-[#FCE3E6] p-8 sm:p-11"
      >
        <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
          The collection
        </p>
        <h1 className="mt-2 text-[34px] leading-tight font-bold tracking-[-0.025em] text-[#3D0E16] sm:text-[42px]">
          Everyday{' '}
          <em className="font-serif font-medium italic text-[#A3202F]">
            essentials
          </em>
        </h1>
        <p className="mt-2.5 max-w-lg text-[15px] text-[#703C44]">
          Gentle, dermatologist-tested formulas crafted to nourish your barrier
          without unnecessary steps.
        </p>
      </motion.div>

      {/* Filter & Sort Bar */}
      <div className="mt-8 flex flex-col gap-4 border-b border-[#A3202F]/10 pb-5 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          {filterTabs.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleCategoryChange(tab)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#A3202F] text-white'
                    : 'bg-[#FCE3E6] text-[#3D0E16] hover:bg-[#FADADD]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <button
            type="button"
            onClick={() => setWishlistOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              wishlistOnly
                ? 'bg-[#A3202F] text-white'
                : 'bg-[#FCE3E6] text-[#3D0E16] hover:bg-[#FADADD]'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${wishlistOnly ? 'fill-white' : ''}`}
            />
            <span>Saved ({wishlist.length})</span>
          </button>

          <div className="flex items-center gap-2 rounded-full bg-[#FCE3E6] px-3.5 py-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#A3202F]" />
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent text-xs font-medium text-[#3D0E16] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-5 text-xs text-[#703C44] tabular-nums">
        Showing {filteredProducts.length}{' '}
        {filteredProducts.length === 1 ? 'product' : 'products'}
      </p>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-[28px] bg-[#FCE3E6] px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-[#3D0E16]">
            No matching products
          </h2>
          <p className="mt-1.5 text-sm text-[#703C44]">
            Clear your filters to browse the full softly. lineup.
          </p>
          <button
            type="button"
            onClick={() => {
              handleCategoryChange('All');
              setWishlistOnly(false);
            }}
            className="mt-5 rounded-full bg-[#A3202F] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#8A1926]"
          >
            View all products
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} showQuickAdd />
          ))}
        </div>
      )}
    </div>
  );
}

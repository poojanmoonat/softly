import { Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatINR, Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export function ProductCard({ product, showQuickAdd = false }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, addToCart } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[24px] bg-[#FCE3E6] transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3202F]"
          aria-label={`View ${product.name}`}
        >
          <ProductVisual
            visual={product.visual}
            image={product.image}
            alt={product.name}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/75 text-[#A3202F] backdrop-blur-sm transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3202F]"
        >
          <Heart
            className={`h-4 w-4 transition-transform duration-150 ${
              wishlisted ? 'fill-[#A3202F] scale-110' : 'stroke-[1.75]'
            }`}
          />
        </button>

        {showQuickAdd && (
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#A3202F] px-3.5 py-2 text-xs font-medium text-white opacity-95 shadow-sm transition-all duration-150 hover:bg-[#8A1926] md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="whitespace-nowrap">Add</span>
          </button>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
        <div>
          <Link
            to={`/product/${product.slug}`}
            className="text-[15px] font-medium text-[#3D0E16] transition-colors hover:text-[#A3202F]"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-sm font-normal text-[#703C44] tabular-nums">
            {formatINR(product.price)}
          </p>
        </div>
      </div>
    </article>
  );
}

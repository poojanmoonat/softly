import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  category: string;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
  visual: Product['visual'];
  image?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  cartCount: number;
  cartSubtotal: number;
  openCart: () => void;
  closeCart: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addToCart: (product: Product, sizeLabel?: string, quantity?: number) => void;
  updateQuantity: (productId: string, sizeLabel: string, delta: number) => void;
  removeFromCart: (productId: string, sizeLabel: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'softly_cart_v1';
const WISHLIST_STORAGE_KEY = 'softly_wishlist_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const addToCart = (product: Product, sizeLabel?: string, quantity = 1) => {
    const selectedSize =
      product.sizes.find((s) => s.label === sizeLabel) ?? product.sizes[0];

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id && item.sizeLabel === selectedSize.label
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          sizeLabel: selectedSize.label,
          unitPrice: selectedSize.price,
          quantity,
          visual: product.visual,
          image: product.image,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, sizeLabel: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.sizeLabel === sizeLabel) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, sizeLabel: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.sizeLabel === sizeLabel)
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        isWishlistOpen,
        isSearchOpen,
        cartCount,
        cartSubtotal,
        openCart: () => {
          setIsWishlistOpen(false);
          setIsSearchOpen(false);
          setIsCartOpen(true);
        },
        closeCart: () => setIsCartOpen(false),
        openWishlist: () => {
          setIsCartOpen(false);
          setIsSearchOpen(false);
          setIsWishlistOpen(true);
        },
        closeWishlist: () => setIsWishlistOpen(false),
        openSearch: () => {
          setIsCartOpen(false);
          setIsWishlistOpen(false);
          setIsSearchOpen(true);
        },
        closeSearch: () => setIsSearchOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}

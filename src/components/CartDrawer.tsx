import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatINR } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

const FREE_SHIPPING_THRESHOLD = 2000;

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [orderPlaced, setOrderPlaced] = useState<{
    orderId: string;
    total: number;
  } | null>(null);

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );
  const progressPercent = Math.min(
    100,
    (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100
  );
  const shippingFee = cartSubtotal === 0 || remainingForFreeShipping === 0 ? 0 : 120;
  const grandTotal = cartSubtotal + shippingFee;

  const handleCheckout = () => {
    const orderNumber = `SF-${Math.floor(10000 + Math.random() * 89999)}`;
    setOrderPlaced({ orderId: orderNumber, total: grandTotal });
    clearCart();
  };

  const handleClose = () => {
    setOrderPlaced(null);
    closeCart();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#3D0E16]/35 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FDEEEE] text-[#3D0E16] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#A3202F]/10 px-6 py-5">
              <h2 className="text-lg font-semibold tracking-tight">Your Bag</h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#3D0E16] transition-colors hover:bg-[#FCE3E6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {orderPlaced ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE3E6] text-[#A3202F]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
                  Order Confirmed
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-[#3D0E16]">
                  Thank you for glowing with us.
                </h3>
                <p className="mt-2 text-sm text-[#703C44]">
                  Order <span className="font-semibold tabular-nums">{orderPlaced.orderId}</span>{' '}
                  for <span className="font-semibold tabular-nums">{formatINR(orderPlaced.total)}</span>{' '}
                  is being prepared with care.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
                >
                  <span>Continue shopping</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                {/* Free shipping meter */}
                {cart.length > 0 && (
                  <div className="border-b border-[#A3202F]/10 bg-[#FCE3E6]/60 px-6 py-3.5">
                    <p className="text-xs font-medium text-[#3D0E16]">
                      {remainingForFreeShipping === 0
                        ? 'You unlocked complimentary express shipping.'
                        : `Add ${formatINR(remainingForFreeShipping)} more for complimentary shipping.`}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F6C8CF]">
                      <div
                        className="h-full rounded-full bg-[#A3202F] transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  {cart.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE3E6] text-[#A3202F]">
                        <ShoppingBag className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-medium text-[#3D0E16]">
                        Your bag is empty
                      </h3>
                      <p className="mt-1.5 max-w-[240px] text-sm text-[#703C44]">
                        Explore our gentle everyday essentials to build your routine.
                      </p>
                      <Link
                        to="/shop"
                        onClick={handleClose}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
                      >
                        <span>Shop best-sellers</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  ) : (
                    <ul className="space-y-4">
                      {cart.map((item) => (
                        <li
                          key={`${item.productId}-${item.sizeLabel}`}
                          className="flex gap-4 rounded-[20px] bg-[#FCE3E6] p-3.5"
                        >
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={handleClose}
                            className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#FADADD]"
                          >
                            <ProductVisual
                              visual={item.visual}
                              image={item.image}
                              alt={item.name}
                              compact
                            />
                          </Link>

                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <Link
                                  to={`/product/${item.slug}`}
                                  onClick={handleClose}
                                  className="text-sm font-semibold text-[#3D0E16] hover:text-[#A3202F]"
                                >
                                  {item.name}
                                </Link>
                                <p className="text-xs text-[#703C44]">
                                  {item.sizeLabel}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  removeFromCart(item.productId, item.sizeLabel)
                                }
                                aria-label={`Remove ${item.name}`}
                                className="rounded-full p-1 text-[#703C44] transition-colors hover:bg-white/60 hover:text-[#A3202F]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full bg-white/80 px-1.5 py-0.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.productId, item.sizeLabel, -1)
                                  }
                                  aria-label="Decrease quantity"
                                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#3D0E16] hover:bg-[#FCE3E6]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-[24px] text-center text-xs font-semibold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.productId, item.sizeLabel, 1)
                                  }
                                  aria-label="Increase quantity"
                                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#3D0E16] hover:bg-[#FCE3E6]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <span className="text-sm font-semibold text-[#3D0E16] tabular-nums">
                                {formatINR(item.unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Footer summary */}
                {cart.length > 0 && (
                  <div className="border-t border-[#A3202F]/10 bg-[#FFF8F8] px-6 py-5">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between text-[#703C44]">
                        <span>Subtotal</span>
                        <span className="tabular-nums">{formatINR(cartSubtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#703C44]">
                        <span>Shipping</span>
                        <span className="tabular-nums">
                          {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 text-base font-semibold text-[#3D0E16]">
                        <span>Total</span>
                        <span className="tabular-nums">{formatINR(grandTotal)}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCheckout}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#A3202F] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
                    >
                      <span>Checkout</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

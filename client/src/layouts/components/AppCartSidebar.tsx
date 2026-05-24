import { useCartStore } from "@/stores/cartStore";
import { scrollLock } from "@/lib/scrollLock";
import { ArrowRight, ShoppingBagIcon, XIcon } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

const AppCartSidebar = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const navigate = useNavigate();
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCartStore(
    useShallow((state) => ({
      items: state.items,
      cartCount: state.cartCount,
      cartTotal: state.cartTotal,
      isCartOpen: state.isCartOpen,
      setIsCartOpen: state.setIsCartOpen,
      updateQuantity: state.updateQuantity,
      removeFromCart: state.removeFromCart,
      clearCart: state.clearCart,
    })),
  );

  useEffect(() => {
    if (!isCartOpen) return;
    return scrollLock();
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-50 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right">
        {/* header */}
        <div className="flex items-center justify-between h-18 px-8 shadow-lg">
          <div className="flex items-center gap-x-2">
            <ShoppingBagIcon className="size-6" />
            <h2 className="text-lg font-semibold">Shopping Cart</h2>
            <div className="text-sm px-2 py-0.5 rounded-2xl bg-app-text-light/20 text-black ml-2">
              {cartCount}
              {cartCount === 1 || cartCount === 0 ? "item" : "items"}
            </div>
          </div>
          <button
            className="cursor-pointer hover:scale-110 hover:bg-app-border transition-transform rounded-full p-1"
            onClick={() => setIsCartOpen(false)}
          >
            <XIcon className="size-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="overflow-y-auto flex-1 space-y-4 p-8">
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-4 mt-12">
              <ShoppingBagIcon className="size-12 text-app-text-light" />
              <p className="text-app-text-light">Your cart is empty.</p>
            </div>
          ) : (
            <div className="flex min-h-full flex-col">
              <div className="flex-1 space-y-3">
                {items.map((item) => (
                  <div
                    key={item.product._id}
                    className="rounded-2xl border border-app-border bg-white p-3 shadow-sm"
                  >
                    <div className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="size-20 shrink-0 rounded-xl bg-app-cream object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="truncate font-semibold leading-tight">
                              {item.product.name}
                            </h3>
                            <p className="mt-1 text-sm text-app-text-light">
                              {currency}
                              {item.product.price.toFixed(2)} /{" "}
                              {item.product.unit}
                            </p>
                          </div>
                          <button
                            className="rounded-full p-1.5 text-app-text-light hover:bg-red-50 hover:text-app-error"
                            onClick={() => removeFromCart(item.product._id)}
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <XIcon className="size-4" />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <div className="flex items-center overflow-hidden rounded-full border border-app-border bg-app-cream/60">
                            <button
                              className="px-3 py-1.5 text-app-text-light hover:bg-white hover:text-app-orange"
                              onClick={() =>
                                updateQuantity(
                                  item.product._id,
                                  item.quantity - 1,
                                )
                              }
                              aria-label={`Decrease ${item.product.name} quantity`}
                            >
                              -
                            </button>
                            <span className="min-w-9 text-center text-sm font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              className="px-3 py-1.5 text-app-text-light hover:bg-white hover:text-app-orange"
                              onClick={() =>
                                updateQuantity(
                                  item.product._id,
                                  item.quantity + 1,
                                )
                              }
                              aria-label={`Increase ${item.product.name} quantity`}
                            >
                              +
                            </button>
                          </div>

                          <span className="text-sm font-semibold">
                            {currency}
                            {(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* footer */}
        {items.length > 0 && (
          <div className="border-t border-app-border bg-white px-8 py-5 shadow-[0_-8px_24px_rgba(0,0,0,0.06)]">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-app-text-light">
                <span>Subtotal</span>
                <span>
                  {currency}
                  {cartTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between text-app-text-light">
                <span>Delivery</span>
                <span>
                  {cartTotal >= 20 ? (
                    <span className="text-app-success">Free</span>
                  ) : (
                    `$${(1.99).toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="text-app-text-light text-center">
                Free delivery on orders over $20!
              </div>
              <div className="flex items-center justify-between border-t border-app-border pt-3 text-base font-semibold">
                <span>Total</span>
                <span>
                  {currency}
                  {cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                className="flex-1 rounded-full border border-app-border px-4 py-2.5 text-sm font-semibold hover:bg-app-error/70"
                onClick={clearCart}
              >
                Clear
              </button>
              <button
                className="flex-3 rounded-full bg-app-green px-4 py-2.5 text-sm font-semibold text-white hover:bg-app-green-light flex items-center gap-x-2 justify-center"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate("/checkout");
                }}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AppCartSidebar;

import { create } from "zustand";
import {
  combine,
  createJSONStorage,
  devtools,
  persist,
} from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import type { Product, CartItem } from "@/types";

export type CartState = {
  items: CartItem[];
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
};

export type CartActions = {
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setIsCartOpen: (isOpen: boolean) => void;
};

export type CartStore = CartState & CartActions;

type PersistedCartStore = Pick<CartState, "items">;

const initialCartState: CartState = {
  items: [],
  cartCount: 0,
  cartTotal: 0,
  isCartOpen: false,
};

const normalizeQuantity = (quantity: number) => {
  if (!Number.isFinite(quantity)) return 1;

  return Math.max(1, Math.floor(quantity));
};

const getCartSummary = (items: CartItem[]) => ({
  cartCount: items.reduce((total, item) => total + item.quantity, 0),
  cartTotal: items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  ),
});

export const selectCartCount = (state: CartStore) => state.cartCount;

export const selectCartTotal = (state: CartStore) => state.cartTotal;

export const useCartStore = create<CartStore>()(
  devtools(
    persist(
      immer(
        combine<CartState, CartActions, [["zustand/immer", never]]>(
          initialCartState,
          (set) => ({
            setIsCartOpen: (isOpen) =>
              set((state) => {
                state.isCartOpen = isOpen;
              }),
            addToCart: (product, quantity = 1) =>
              set((state) => {
                const nextQuantity = normalizeQuantity(quantity);
                const existing = state.items.find(
                  (item) => item.product._id === product._id,
                );
                if (existing) {
                  existing.quantity += nextQuantity;
                } else {
                  state.items.push({ product, quantity: nextQuantity });
                }

                const summary = getCartSummary(state.items);
                state.cartCount = summary.cartCount;
                state.cartTotal = summary.cartTotal;
              }),
            removeFromCart: (productId) =>
              set((state) => {
                state.items = state.items.filter(
                  (item) => item.product._id !== productId,
                );

                const summary = getCartSummary(state.items);
                state.cartCount = summary.cartCount;
                state.cartTotal = summary.cartTotal;
              }),
            updateQuantity: (productId, quantity) =>
              set((state) => {
                if (quantity <= 0) {
                  state.items = state.items.filter(
                    (item) => item.product._id !== productId,
                  );
                } else {
                  const nextQuantity = normalizeQuantity(quantity);
                  const item = state.items.find(
                    (cartItem) => cartItem.product._id === productId,
                  );

                  if (item) {
                    item.quantity = nextQuantity;
                  }
                }

                const summary = getCartSummary(state.items);
                state.cartCount = summary.cartCount;
                state.cartTotal = summary.cartTotal;
              }),
            clearCart: () =>
              set((state) => {
                state.items = [];
                state.cartCount = 0;
                state.cartTotal = 0;
              }),
          }),
        ),
      ),
      {
        name: "grocery-cart",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          items: state.items,
        }),
        merge: (persistedState, currentState) => {
          const items = (persistedState as PersistedCartStore | undefined)
            ?.items;
          const safeItems = Array.isArray(items) ? items : [];

          return {
            ...currentState,
            items: safeItems,
            ...getCartSummary(safeItems),
          };
        },
      },
    ),
    {
      name: "CartStore",
      enabled: import.meta.env.DEV,
    },
  ),
);

/*
Context version reference:

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Product, CartItem } from "@/types";

type CartContextValue = {
  items: CartItem[];
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setIsCartOpen: (isOpen: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = "grocery-cart";

const getStoredCartItems = () => {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) return [];

    const parsedCart = JSON.parse(storedCart) as { items?: CartItem[] };

    return Array.isArray(parsedCart.items) ? parsedCart.items : [];
  } catch {
    return [];
  }
};

type CartProviderProps = {
  children: ReactNode;
};

export const CartProvider = ({ children }: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>(getStoredCartItems);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ items }));
  }, [items]);

  const cartCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const cartTotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      ),
    [items],
  );

  const addToCart = (product: Product, quantity = 1) => {
    const nextQuantity = normalizeQuantity(quantity);

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.product._id === product._id,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + nextQuantity }
            : item,
        );
      }

      return [...currentItems, { product, quantity: nextQuantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.product._id !== productId),
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setItems((currentItems) => {
      if (quantity <= 0) {
        return currentItems.filter((item) => item.product._id !== productId);
      }

      const nextQuantity = normalizeQuantity(quantity);

      return currentItems.map((item) =>
        item.product._id === productId
          ? { ...item, quantity: nextQuantity }
          : item,
      );
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const value: CartContextValue = {
    items,
    cartCount,
    cartTotal,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    setIsCartOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};
*/

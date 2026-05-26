import type { Address, CartItem } from "@/types";

export type CheckoutStep = "address" | "payment" | "review";
export type PaymentMethod = "card" | "cash";

export const deliveryFeeThreshold = 20;
export const deliveryFee = 1.99;
export const taxRate = 0.08;

export const formatCheckoutAddress = (address: Address) =>
  [address.address, address.city, address.state, address.zip]
    .filter(Boolean)
    .join(", ");

export const getCheckoutTotals = (items: CartItem[]) => {
  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const shipping = subtotal >= deliveryFeeThreshold || subtotal === 0 ? 0 : deliveryFee;
  const tax = subtotal * taxRate;

  return {
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
  };
};

import type { Address } from "@/types";

export const formatAddress = (address: Address) =>
  [address.address, address.city, address.state, address.zip]
    .filter(Boolean)
    .join(", ");

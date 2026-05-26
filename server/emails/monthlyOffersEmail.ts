type OfferProduct = {
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  image?: string;
  category: string;
  unit: string;
};

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

const getSavingsLabel = (product: OfferProduct) => {
  if (!product.originalPrice || product.originalPrice <= product.price) {
    return "";
  }

  const savings = product.originalPrice - product.price;
  return `<span style="color: #15803d; font-size: 12px; font-weight: 700;">Save ${formatPrice(savings)}</span>`;
};

export const monthlyOffersEmail = ({
  firstName,
  deals,
}: {
  firstName: string;
  deals: OfferProduct[];
}) => `
  <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #111827;">
    <div style="padding: 28px; background: #166534; color: #fff;">
      <h1 style="margin: 0; font-size: 24px;">Monthly Grocery Offers</h1>
      <p style="margin: 8px 0 0; font-size: 14px;">Fresh picks and current deals for ${firstName}.</p>
    </div>
    <div style="padding: 24px; background: #f9fafb;">
      ${deals
        .map(
          (product) => `
            <div style="display: flex; gap: 16px; padding: 16px; margin-bottom: 14px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
              ${
                product.image
                  ? `<img src="${product.image}" alt="${product.name}" style="width: 88px; height: 88px; object-fit: cover; border-radius: 10px;" />`
                  : ""
              }
              <div>
                <p style="margin: 0 0 4px; color: #6b7280; font-size: 12px;">${product.category} • ${product.unit}</p>
                <h2 style="margin: 0 0 6px; font-size: 17px;">${product.name}</h2>
                <p style="margin: 0 0 8px; color: #4b5563; font-size: 13px;">${product.description || "Limited-time grocery offer."}</p>
                <p style="margin: 0;">
                  <strong style="font-size: 18px;">${formatPrice(product.price)}</strong>
                  ${
                    product.originalPrice && product.originalPrice > product.price
                      ? `<span style="margin-left: 8px; color: #9ca3af; text-decoration: line-through;">${formatPrice(product.originalPrice)}</span>`
                      : ""
                  }
                  ${getSavingsLabel(product)}
                </p>
              </div>
            </div>
          `,
        )
        .join("")}
    </div>
  </div>
`;

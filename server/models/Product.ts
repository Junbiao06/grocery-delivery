import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    originalPrice: { type: Number, default: 0 },
    image: { type: String, required: true },
    category: { type: String, required: true },
    unit: { type: String, default: "piece" },
    stock: { type: Number, default: 0 },
    isOrganic: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

productSchema.index({ category: 1 });
productSchema.index({ name: "text", description: "text", category: "text" });

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;

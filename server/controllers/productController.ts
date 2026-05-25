import { Request, Response } from "express";
import { Product } from "../models/index.js";

// GET /api/products/flash-deals
export const getFlashDeals = async (req: Request, res: Response) => {
  const products = await Product.find({
    stock: { gt: 0 },
  })
    .sort({ originalPrice: -1 })
    .limit(10);

  const productsWithDiscount = products.map((product) => {
    const discount =
      product.originalPrice && product.price
        ? Math.round(
            ((product.originalPrice - product.price) / product.originalPrice) *
              100,
          )
        : 0;
    return {
      ...product.toObject(),
      discount,
    };
  });
  res.json({ products: productsWithDiscount });
};

// GET /api/products
export const getProducts = async (req: Request, res: Response) => {
  const { category, search, minPrice, maxPrice, sort } = req.query;

  const filter: any = { stock: { $gt: 0 } };
  if (category && category !== "all") filter.category = category as string;
  if (search) filter.name = { $regex: search as string, $options: "i" };
  if (minPrice) filter.price = { ...filter.price, $gte: Number(minPrice) };
  if (maxPrice) filter.price = { ...filter.price, $lte: Number(maxPrice) };

  const orderBy: any = {};
  if (sort === "price-asc") orderBy.price = 1;
  else if (sort === "price-desc") orderBy.price = -1;
  else orderBy.createdAt = -1;

  const products = await Product.find(filter).sort(orderBy);

  const productsWithDiscount = products.map((product) => {
    const discount =
      product.originalPrice && product.price
        ? Math.round(
            ((product.originalPrice - product.price) / product.originalPrice) *
              100,
          )
        : 0;
    return {
      ...product.toObject(),
      discount,
    };
  });

  res.json({ products: productsWithDiscount });
};

// GET /api/products/:id
export const getProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  const discount =
    product.originalPrice && product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;
  const productWithDiscount = {
    ...product.toObject(),
    discount,
  };
  res.json({ product: productWithDiscount });
};

// POST /api/products
export const createProduct = async (req: Request, res: Response) => {
  const product = await Product.create({ data: req.body });
  res.status(201).json({ product });
};

// PUT /api/products/:id
export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await Product.findByIdAndUpdate(id, { data: req.body });
  res.json({ product });
};

// DELETE /api/products/:id
export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  await Product.findByIdAndDelete(id);
  res.status(204).json({ message: "Product deleted" });
};

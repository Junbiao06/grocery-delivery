import { Request, Response } from "express";
import mongoose from "mongoose";
import { Product } from "../models/index.js";

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const parsePrice = (value: unknown) => {
  if (value === undefined || value === "") return undefined;
  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? price : null;
};

// GET /api/products/flash-deals
export const getFlashDeals = async (req: Request, res: Response) => {
  const products = await Product.find({
    stock: { $gt: 0 },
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

  const parsedMinPrice = parsePrice(minPrice);
  const parsedMaxPrice = parsePrice(maxPrice);

  if (parsedMinPrice === null || parsedMaxPrice === null) {
    return res.status(400).json({ message: "Invalid price filter" });
  }

  if (
    parsedMinPrice !== undefined &&
    parsedMaxPrice !== undefined &&
    parsedMinPrice > parsedMaxPrice
  ) {
    return res
      .status(400)
      .json({ message: "Minimum price cannot exceed maximum price" });
  }

  const filter: any = { stock: { $gt: 0 } };
  if (category && category !== "all") filter.category = category as string;
  if (search) {
    filter.name = { $regex: escapeRegex(search as string), $options: "i" };
  }
  if (parsedMinPrice !== undefined) {
    filter.price = { ...filter.price, $gte: parsedMinPrice };
  }
  if (parsedMaxPrice !== undefined) {
    filter.price = { ...filter.price, $lte: parsedMaxPrice };
  }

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
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }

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
  const product = await Product.create(req.body);
  res.status(201).json({ product });
};

// PUT /api/products/:id
export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }

  const product = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json({ product });
};

// DELETE /api/products/:id
export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }

  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(204).send();
};

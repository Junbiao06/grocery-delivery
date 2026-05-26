import { NextFunction, Request, Response } from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
      return;
    }
    const error = new Error("Only image files are allowed") as Error & {
      statusCode?: number;
    };
    error.statusCode = 400;
    cb(error);
  },
});

export const handleUploadError = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof multer.MulterError) {
    const statusCode = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    return res.status(statusCode).json({ message: error.message });
  }

  if (error) {
    return res.status(error.statusCode || 400).json({
      message: error.message || "File upload failed",
    });
  }

  next();
};

// POST /api/upload
export const uploadImage = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return res.status(500).json({ message: "Cloudinary is not configured" });
    }

    const base64 = Buffer.from(req.file.buffer).toString("base64");
    const dataUri = `data:${req.file.mimetype};base64,${base64}`;
    const result = await cloudinary.uploader.upload(dataUri, {
      folder: "grocery-delivery",
      resource_type: "auto",
    });

    res.status(200).json({ url: result.secure_url });
  } catch (error: any) {
    console.error("File upload error:", error);
    res.status(500).json({ message: error?.message || "File upload failed" });
  }
};

import { Router } from "express";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
import {
  handleUploadError,
  upload,
  uploadImage,
} from "../controllers/uploadController.js";

const uploadRouter = Router();

uploadRouter.post(
  "/",
  auth,
  admin,
  upload.single("image"),
  handleUploadError,
  uploadImage,
);

export default uploadRouter;

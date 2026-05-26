import { Router } from "express";
import {
  createOrder,
  getAllOrders,
  getOrderLocation,
  getOrder,
  getUserOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const orderRouter = Router();

orderRouter.post("/", auth, createOrder);
orderRouter.get("/", auth, getUserOrders);
orderRouter.get("/all", auth, admin, getAllOrders);
orderRouter.get("/:id/location", auth, getOrderLocation);
orderRouter.get("/:id", auth, getOrder);
orderRouter.put("/:id/status", auth, admin, updateOrderStatus);

export default orderRouter;

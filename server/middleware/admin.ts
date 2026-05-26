import { NextFunction, Request, Response } from "express";
import { User } from "../models/index.js";
import { isAdminEmail } from "../utils/adminEmails.js";

const admin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (isAdminEmail(user.email)) {
      if (req.user) req.user.isAdmin = true;
      next();
    } else return res.status(403).json({ message: "Access denied" });
  } catch (error) {
    console.error("Admin middleware error:", error);
    res.status(500).json({ message: "Admin verification failed" });
  }
};

export default admin;

import { User, DeliveryPartner } from "../../models/index.js";
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        isAdmin?: boolean;
      };
      partner?: DeliveryPartner;
    }
  }
}

export {};

import mongoose from "mongoose";

const deliveryPartnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: { type: String, required: true, select: false },
    phone: { type: String, required: true, trim: true },
    avatar: { type: String, default: "" },
    vehicleType: {
      type: String,
      enum: ["bike", "scooter", "car"],
      default: "bike",
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

deliveryPartnerSchema.index({ email: 1 });
deliveryPartnerSchema.index({ isActive: 1 });

const DeliveryPartner =
  mongoose.models.DeliveryPartner ||
  mongoose.model("DeliveryPartner", deliveryPartnerSchema);

export default DeliveryPartner;

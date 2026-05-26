import { inngest } from "../client.js";
import Product from "../../models/Product.js";
import { resend } from "../../config/resend.js";
import { lowStockAlertEmail } from "../../emails/lowStockAlertEmail.js";
import { parseAdminEmails } from "../../utils/adminEmails.js";

const LOW_STOCK_THRESHOLD = 10;
const ALERT_FROM =
  process.env.RESEND_ALERT_FROM || "Grocery Delivery <noreply@junbiao.site>";

export const checkLowStock = inngest.createFunction(
  {
    id: "check-low-stock",
    name: "Low Stock Alert",
    triggers: [{ event: "inventory/stock.updated" }],
  },
  async ({ event, step }) => {
    const { productId } = event.data;

    if (!productId) {
      return {
        skipped: true,
        reason: "Missing productId",
      };
    }

    const product = await step.run("fetch-product", async () => {
      return await Product.findById(productId);
    });

    if (!product) {
      return {
        skipped: true,
        reason: "Product not found",
        productId,
      };
    }

    if (product.stock > LOW_STOCK_THRESHOLD) {
      return {
        skipped: true,
        reason: "Stock is above threshold",
        productId: product.id,
        stock: product.stock,
        threshold: LOW_STOCK_THRESHOLD,
      };
    }

    const recipients = parseAdminEmails(process.env.ADMIN_EMAILS);

    if (recipients.length === 0) {
      return {
        skipped: true,
        reason: "No admin email recipients configured",
        productId: product.id,
        stock: product.stock,
        threshold: LOW_STOCK_THRESHOLD,
      };
    }

    const { data, error } = await step.run("send-low-stock-alert", async () => {
      return await resend.emails.send({
        from: ALERT_FROM,
        to: recipients,
        subject: `Low Stock Alert: ${product.name}`,
        html: lowStockAlertEmail({
          product: {
            name: product.name,
            category: product.category,
            unit: product.unit,
            image: product.image,
            stock: product.stock,
          },
          stock: product.stock,
          threshold: LOW_STOCK_THRESHOLD,
          productId: product.id,
        }),
      });
    });

    if (error) {
      console.error("Error sending low stock alert:", error);
      return {
        alertSent: false,
        error,
        productId: product.id,
        stock: product.stock,
      };
    }

    return {
      alerted: true,
      product: product.name,
      stock: product.stock,
    };
  },
);

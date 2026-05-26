import { inngest } from "../client.js";
import Product from "../../models/Product.js";
import { resend } from "../../config/resend.js";
import User from "../../models/User.js";
import { monthlyOffersEmail } from "../../emails/monthlyOffersEmail.js";

const OFFERS_FROM =
  process.env.RESEND_OFFERS_FROM || "Grocery Delivery <noreply@junbiao.site>";

export const sendMonthlyOffers = inngest.createFunction(
  {
    id: "send-monthly-offers",
    name: "Send Monthly Offers",
    triggers: [
      { cron: "TZ=Asia/Shanghai 0 16 * * *" },
      { cron: "15 8 * * *" },
      { cron: "TZ=Asia/Shanghai 0 9 1 * *" },
      { event: "app/send-monthly-offers" },
    ],
  },
  async ({ step }) => {
    const { deals, users } = await step.run(
      "fetch-deals-and-users",
      async () => {
        const products = await Product.find({
          stock: { $gt: 0 },
          originalPrice: { $gt: 0 },
        })
          .sort({ originalPrice: -1, createdAt: -1 })
          .limit(6)
          .lean();

        const allUsers = await User.find({}, "name email").lean();

        return { deals: products, users: allUsers };
      },
    );

    if (users.length === 0 || deals.length === 0) {
      return {
        skipped: true,
        reason: "No users or deals to send offers to",
      };
    }

    const results = await step.run("send-monthly-offer-emails", async () => {
      return await Promise.allSettled(
        users.map((user) =>
          resend.emails.send({
            from: OFFERS_FROM,
            to: user.email,
            subject: "Your monthly grocery offers",
            html: monthlyOffersEmail({
              firstName: user.name.split(" ")[0] || user.name,
              deals: deals.map((deal) => ({
                name: deal.name,
                description: deal.description,
                price: deal.price,
                originalPrice: deal.originalPrice,
                image: deal.image,
                category: deal.category,
                unit: deal.unit,
              })),
            }),
          }),
        ),
      );
    });

    const sentCount = results.filter(
      (result) => result.status === "fulfilled" && !result.value.error,
    ).length;
    const failedCount = results.length - sentCount;

    return {
      sentCount,
      failedCount,
      dealCount: deals.length,
    };
  },
);

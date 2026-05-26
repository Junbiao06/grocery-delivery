import { inngest } from "./client.js";
import { autoAssignRider } from "./functions/autoAssignDeliveryPartner.js";
import { checkLowStock } from "./functions/checkLowStock.js";
import { sendMonthlyOffers } from "./functions/sendMonthlyOffers.js";

// Your new function:
const helloWorld = inngest.createFunction(
  { id: "hello-world", triggers: [{ event: "test/hello.world" }] },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { message: `Hello ${event.data.email}!` };
  },
);

// Add the function to the exported array:
export { inngest };

export const functions = [
  autoAssignRider,
  checkLowStock,
  sendMonthlyOffers,
  helloWorld,
];

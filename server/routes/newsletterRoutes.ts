import { Router } from "express";
import { subscribeNewsletter } from "../controllers/newsletterController.js";

const newsletterRouter = Router();

newsletterRouter.post("/subscribe", subscribeNewsletter);

export default newsletterRouter;

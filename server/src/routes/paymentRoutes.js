import { Router } from "express";
import {
  createOrder,
  handleWebhook,
  verifyPayment,
} from "../controllers/paymentController.js";

const paymentRoutes = Router();

paymentRoutes.post("/order", createOrder);
paymentRoutes.post("/verify", verifyPayment);
paymentRoutes.post("/webhook", handleWebhook);

export default paymentRoutes;

import crypto from "node:crypto";
import Payment from "../models/Payment.js";
import { keyId, razorpay } from "../config/razorpay.js";

export const createOrder = async (req, res) => {
  const amount = Number(req.body.amount);

  if (!Number.isSafeInteger(amount) || amount < 1) {
    return res
      .status(400)
      .json({ message: "Amount must be a positive integer in paise." });
  }

  try {
    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `food-${crypto.randomUUID().slice(0, 20)}`,
    });

    await Payment.create({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      status: "created",
    });

    return res.status(201).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error.message);
    return res
      .status(502)
      .json({ message: "Could not create a payment order." });
  }
};

export const verifyPayment = async (req, res) => {
  const {
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = req.body;

  if (!orderId || !paymentId || !signature) {
    return res
      .status(400)
      .json({ message: "Payment verification details are required." });
  }

  try {
    const payment = await Payment.findOne({ orderId });
    if (!payment)
      return res.status(404).json({ message: "Payment order not found." });

    const expectedSignature = crypto
      .createHmac("sha256", process.env.Secret_Key)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    const expected = Buffer.from(expectedSignature, "hex");
    const received = Buffer.from(signature, "hex");
    const valid =
      expected.length === received.length &&
      crypto.timingSafeEqual(expected, received);

    if (!valid) {
      return res.status(400).json({ message: "Payment signature is invalid." });
    }

    payment.paymentId = paymentId;
    payment.status = "paid";
    await payment.save();
    return res.json({
      message: "Payment verified.",
      paymentId,
      status: payment.status,
    });
  } catch (error) {
    console.error("Payment verification failed:", error.message);
    return res.status(500).json({ message: "Could not verify this payment." });
  }
};

export const handleWebhook = async (req, res) => {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const signature = req.get("x-razorpay-signature");

  if (!webhookSecret) {
    return res
      .status(500)
      .json({ message: "Webhook secret is not configured." });
  }
  if (!Buffer.isBuffer(req.body) || !signature) {
    return res
      .status(400)
      .json({ message: "Raw webhook body and signature are required." });
  }

  const expectedSignature = crypto
    .createHmac("sha256", webhookSecret)
    .update(req.body)
    .digest("hex");
  const expected = Buffer.from(expectedSignature, "hex");
  const received = Buffer.from(signature, "hex");
  if (
    expected.length !== received.length ||
    !crypto.timingSafeEqual(expected, received)
  ) {
    return res.status(400).json({ message: "Invalid webhook signature." });
  }

  try {
    const event = JSON.parse(req.body.toString("utf8"));
    const paymentEntity = event.payload?.payment?.entity;
    const orderId = paymentEntity?.order_id;
    const paymentId = paymentEntity?.id;

    if (!orderId || !paymentId)
      return res
        .status(400)
        .json({ message: "Webhook payment details are missing." });
    if (
      event.event !== "payment.captured" &&
      event.event !== "payment.failed"
    ) {
      return res.status(200).json({ received: true, ignored: true });
    }

    const payment = await Payment.findOne({ orderId });
    if (!payment)
      return res.status(404).json({ message: "Payment order not found." });

    payment.paymentId = paymentId;
    payment.status = event.event === "payment.captured" ? "paid" : "failed";
    await payment.save();
    return res.status(200).json({ received: true });
  } catch (error) {
    console.error("Razorpay webhook processing failed:", error.message);
    return res
      .status(400)
      .json({ message: "Could not process webhook payload." });
  }
};

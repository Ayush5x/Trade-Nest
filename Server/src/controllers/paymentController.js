import { env } from "../config/env.js";
import { razorpay, validSignature } from "../lib/razorpay.js";
import { Course } from "../models/Course.js";
import { Payment } from "../models/Payment.js";

// A refunded payment can never go back to paid
const markPaid = (orderId, paymentId, extra = {}) =>
  Payment.findOneAndUpdate(
    { orderId, status: { $in: ["created", "failed", "paid"] }, ...extra },
    { status: "paid", paymentId },
    { returnDocument: "after" }
  );

export async function createOrder(req, res) {
  if (!razorpay) return res.status(503).json({ message: "Payments are not configured yet" });
  const course = await Course.findOne({ _id: String(req.body?.courseId), active: true });
  if (!course) return res.status(404).json({ message: "Course not found" });
  if (await Payment.exists({ user: req.user.id, course: course.id, status: "paid" }))
    return res.status(409).json({ message: "You already own this course" });

  // Price always comes from the database, never from the browser
  const order = await razorpay.orders.create({ amount: Math.round(course.price * 100), currency: "INR" });
  await Payment.create({
    user: req.user.id, course: course.id, courseTitle: course.title,
    amount: course.price, orderId: order.id,
  });
  res.json({ keyId: env.razorpayKeyId, orderId: order.id, amount: order.amount, title: course.title });
}

export async function verifyPayment(req, res) {
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = req.body ?? {};
  if (!validSignature(`${orderId}|${paymentId}`, signature, env.razorpayKeySecret))
    return res.status(400).json({ message: "Payment verification failed" });
  const payment = await markPaid(String(orderId), String(paymentId), { user: req.user.id });
  if (!payment) return res.status(404).json({ message: "Order not found" });
  res.json({ message: "Payment successful" });
}

export async function webhook(req, res) {
  if (!validSignature(req.body, req.headers["x-razorpay-signature"], env.razorpayWebhookSecret))
    return res.status(400).json({ message: "Bad signature" });
  const { event, payload } = JSON.parse(req.body);
  const p = payload?.payment?.entity;
  if (p && (event === "payment.captured" || event === "order.paid")) await markPaid(p.order_id, p.id);
  if (p && event === "payment.failed")
    await Payment.updateOne({ orderId: p.order_id, status: "created" }, { status: "failed" });
  if (p && event === "refund.processed" && p.amount_refunded >= p.amount)
    await Payment.updateOne({ orderId: p.order_id }, { status: "refunded" });
  res.json({ ok: true });
}

export async function myPayments(req, res) {
  const payments = await Payment.find({ user: req.user.id })
    .sort("-createdAt")
    .populate({ path: "course", select: "+contentUrl" })
    .lean();
  for (const p of payments) if (p.status !== "paid" && p.course) delete p.course.contentUrl;
  res.json({ payments });
}

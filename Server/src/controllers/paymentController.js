import mongoose from "mongoose";
import { env } from "../config/env.js";
import { razorpay, razorpayReady, signatureMatches } from "../config/razorpay.js";
import { Course, publicCourse } from "../models/Course.js";
import { Order } from "../models/Order.js";

// Safe to call twice (browser and webhook): only the first call changes the order
const markPaid = (razorpayOrderId, razorpayPaymentId) =>
  Order.updateOne(
    { razorpayOrderId, status: "created" },
    { $set: { status: "paid", razorpayPaymentId, paidAt: new Date() } }
  );

function gatewayError(res, err) {
  console.error(err.message);
  res.status(502).json({ message: "Payment service error, please try again" });
}

export async function createOrder(req, res) {
  if (!razorpayReady) return res.status(503).json({ message: "Payments are not set up yet" });

  const { courseId } = req.body ?? {};
  const course =
    typeof courseId === "string" && mongoose.isValidObjectId(courseId)
      ? await Course.findOne({ _id: courseId, isDeleted: false })
      : null;
  if (!course) return res.status(404).json({ message: "Course not found" });

  const owner = { user: req.user._id, course: course._id };
  const alreadyBought = () => res.status(409).json({ message: "You already have this course" });
  if (await Order.findOne({ ...owner, status: "paid" })) return alreadyBought();

  // The price always comes from the database, never from the request
  const amount = Math.round(course.price * 100);
  let order = await Order.findOne({ ...owner, status: "created" }).sort({ createdAt: -1 });

  try {
    if (order) {
      // An earlier attempt may have been paid just before the browser closed
      const remote = await razorpay.fetchOrder(order.razorpayOrderId);
      if (remote.status === "paid") {
        const { items } = await razorpay.fetchOrderPayments(order.razorpayOrderId);
        await markPaid(order.razorpayOrderId, items.find((p) => p.status === "captured")?.id);
        return alreadyBought();
      }
    }
    if (!order || order.amount !== amount) {
      const remote = await razorpay.createOrder({
        amount,
        currency: "INR",
        receipt: new mongoose.Types.ObjectId().toString(),
      });
      order = await Order.create({ ...owner, amount, razorpayOrderId: remote.id });
    }
  } catch (err) {
    return gatewayError(res, err);
  }

  res.status(201).json({
    keyId: env.razorpayKeyId,
    orderId: order.razorpayOrderId,
    amount: order.amount,
    currency: order.currency,
    course: publicCourse(course),
  });
}

export async function verifyPayment(req, res) {
  if (!razorpayReady) return res.status(503).json({ message: "Payments are not set up yet" });

  const {
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = req.body ?? {};
  if (typeof orderId !== "string" || typeof paymentId !== "string") {
    return res.status(400).json({ message: "Payment details are missing" });
  }

  const order = await Order.findOne({ razorpayOrderId: orderId, user: req.user._id });
  if (!order) return res.status(404).json({ message: "Order not found" });

  if (!signatureMatches(`${orderId}|${paymentId}`, signature, env.razorpayKeySecret)) {
    return res.status(400).json({ message: "Payment verification failed" });
  }

  if (order.status !== "paid") {
    let payment;
    try {
      payment = await razorpay.fetchPayment(paymentId);
      if (payment.status === "authorized") {
        payment = await razorpay.capturePayment(paymentId, payment.amount, payment.currency);
      }
    } catch (err) {
      return gatewayError(res, err);
    }
    if (payment.status !== "captured") {
      return res.status(402).json({ message: "Payment is not complete" });
    }
    await markPaid(orderId, paymentId);
  }
  res.json({ message: "Payment successful", courseId: String(order.course) });
}

// Razorpay calls this itself, so a purchase is saved even if the browser closes
export async function webhook(req, res) {
  if (!env.razorpayWebhookSecret) return res.status(503).json({ message: "Webhook not set up" });
  const signature = req.get("x-razorpay-signature");
  if (
    !Buffer.isBuffer(req.body) ||
    !signatureMatches(req.body, signature, env.razorpayWebhookSecret)
  ) {
    return res.status(400).json({ message: "Invalid signature" });
  }

  const event = JSON.parse(req.body.toString("utf8"));
  if (event.event === "order.paid") {
    await markPaid(event.payload.order.entity.id, event.payload.payment.entity.id);
  }
  res.json({ received: true });
}

export async function myCourses(req, res) {
  const orders = await Order.find({ user: req.user._id, status: "paid" })
    .sort({ paidAt: -1 })
    .populate("course");
  res.json({
    courses: orders.map((order) => ({
      ...publicCourse(order.course),
      amountPaid: order.amount / 100,
      purchasedAt: order.paidAt,
    })),
  });
}

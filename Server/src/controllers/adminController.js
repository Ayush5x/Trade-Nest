import mongoose from "mongoose";
import { Order } from "../models/Order.js";

const PAGE_SIZE = 50;

// Who bought which course. Optional: ?courseId=...&page=2
export async function listPurchases(req, res) {
  const { courseId } = req.query;
  const filter = { status: "paid" };
  if (courseId !== undefined) {
    if (typeof courseId !== "string" || !mongoose.isValidObjectId(courseId)) {
      return res.status(400).json({ message: "Invalid courseId" });
    }
    filter.course = courseId;
  }
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);

  const [total, orders] = await Promise.all([
    Order.countDocuments(filter),
    Order.find(filter)
      .sort({ paidAt: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .populate("user", "name email")
      .populate("course", "title"),
  ]);

  res.json({
    total,
    page,
    pages: Math.ceil(total / PAGE_SIZE),
    purchases: orders.map((order) => ({
      id: order.id,
      user: order.user && { id: order.user.id, name: order.user.name, email: order.user.email },
      course: order.course && { id: order.course.id, title: order.course.title },
      amountPaid: order.amount / 100,
      paymentId: order.razorpayPaymentId,
      purchasedAt: order.paidAt,
    })),
  });
}

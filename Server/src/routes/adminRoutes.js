import { Router } from "express";
import { razorpay } from "../lib/razorpay.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { Course } from "../models/Course.js";
import { Enquiry } from "../models/Enquiry.js";
import { Payment } from "../models/Payment.js";
import { User } from "../models/User.js";

const router = Router();
router.use(requireAuth, requireAdmin);

const FIELDS = ["title", "price", "oldPrice", "category", "level", "duration", "image", "badge", "rating", "students", "contentUrl", "active"];
const pick = (body = {}) => Object.fromEntries(FIELDS.filter((k) => k in body).map((k) => [k, body[k]]));
const notFound = (res) => res.status(404).json({ message: "Not found" });

router.get("/stats", async (req, res) => {
  const [users, courses, sales] = await Promise.all([
    User.countDocuments({ role: "user" }),
    Course.countDocuments({ active: true }),
    Payment.aggregate([{ $match: { status: "paid" } }, { $group: { _id: null, revenue: { $sum: "$amount" }, count: { $sum: 1 } } }]),
  ]);
  res.json({ users, courses, sales: sales[0]?.count ?? 0, revenue: sales[0]?.revenue ?? 0 });
});

router.get("/courses", async (req, res) => res.json({ courses: await Course.find().select("+contentUrl").sort("createdAt") }));
router.post("/courses", async (req, res) => res.status(201).json({ course: await Course.create(pick(req.body)) }));
router.put("/courses/:id", async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, pick(req.body), { returnDocument: "after", runValidators: true });
  course ? res.json({ course }) : notFound(res);
});
router.delete("/courses/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return notFound(res);
  // Buyers must keep access, so a sold course is only hidden
  if (await Payment.exists({ course: course.id, status: "paid" })) {
    await course.updateOne({ active: false });
    return res.json({ message: "Course has buyers, so it was hidden instead of deleted" });
  }
  await course.deleteOne();
  res.json({ message: "Course deleted" });
});

router.get("/payments", async (req, res) => {
  const filter = typeof req.query.status === "string" && req.query.status ? { status: req.query.status } : {};
  res.json({ payments: await Payment.find(filter).sort("-createdAt").limit(500).populate("user", "name email") });
});
router.patch("/payments/:id", async (req, res) => {
  const payment = await Payment.findByIdAndUpdate(req.params.id, { note: String(req.body?.note ?? "") }, { returnDocument: "after", runValidators: true });
  payment ? res.json({ payment }) : notFound(res);
});
router.post("/payments/:id/refund", async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) return notFound(res);
  if (payment.status !== "paid") return res.status(409).json({ message: "Only paid payments can be refunded" });
  if (!razorpay) return res.status(503).json({ message: "Payments are not configured yet" });
  try {
    await razorpay.payments.refund(payment.paymentId, { amount: Math.round(payment.amount * 100) });
  } catch (err) {
    return res.status(502).json({ message: err.error?.description || "Razorpay refund failed" });
  }
  payment.status = "refunded";
  await payment.save();
  res.json({ message: "Refund started" });
});
router.delete("/payments/:id", async (req, res) => {
  // Paid and refunded rows are financial records and stay
  const gone = await Payment.findOneAndDelete({ _id: req.params.id, status: { $in: ["created", "failed"] } });
  gone ? res.json({ message: "Deleted" }) : res.status(409).json({ message: "Only unpaid records can be deleted" });
});

router.get("/users", async (req, res) => res.json({ users: await User.find().sort("-createdAt").limit(500) }));
router.get("/enquiries", async (req, res) => res.json({ enquiries: await Enquiry.find().sort("-createdAt").limit(500) }));
router.patch("/enquiries/:id", async (req, res) => {
  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { handled: Boolean(req.body?.handled) }, { returnDocument: "after" });
  enquiry ? res.json({ enquiry }) : notFound(res);
});
router.delete("/enquiries/:id", async (req, res) => {
  (await Enquiry.findByIdAndDelete(req.params.id)) ? res.json({ message: "Deleted" }) : notFound(res);
});

export default router;

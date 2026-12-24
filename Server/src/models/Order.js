import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    amount: { type: Number, required: true }, // paise, fixed when the order is created
    currency: { type: String, default: "INR" },
    status: { type: String, enum: ["created", "paid"], default: "created" },
    razorpayOrderId: { type: String, required: true, unique: true },
    razorpayPaymentId: String,
    paidAt: Date,
  },
  { timestamps: true }
);

orderSchema.index({ user: 1, course: 1, status: 1 });
orderSchema.index({ status: 1, paidAt: -1 });

export const Order = mongoose.model("Order", orderSchema);

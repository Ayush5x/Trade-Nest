import mongoose from "mongoose";

const { ObjectId } = mongoose.Schema.Types;
const schema = new mongoose.Schema(
  {
    user: { type: ObjectId, ref: "User", required: true, index: true },
    course: { type: ObjectId, ref: "Course", required: true },
    courseTitle: String, // kept even if the course changes later
    amount: { type: Number, required: true }, // rupees
    orderId: { type: String, required: true, unique: true },
    paymentId: String,
    status: { type: String, enum: ["created", "paid", "failed", "refunded"], default: "created" },
    note: { type: String, default: "", maxlength: 500 },
  },
  { timestamps: true }
);
export const Payment = mongoose.model("Payment", schema);

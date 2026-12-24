import crypto from "node:crypto";
import { env } from "./env.js";

export const razorpayReady = Boolean(env.razorpayKeyId && env.razorpayKeySecret);

async function call(method, path, body) {
  const auth = Buffer.from(`${env.razorpayKeyId}:${env.razorpayKeySecret}`).toString("base64");
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method,
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Razorpay ${res.status}: ${data.error?.description}`);
  return data;
}

export const razorpay = {
  createOrder: (body) => call("POST", "/orders", body),
  fetchOrder: (id) => call("GET", `/orders/${encodeURIComponent(id)}`),
  fetchOrderPayments: (id) => call("GET", `/orders/${encodeURIComponent(id)}/payments`),
  fetchPayment: (id) => call("GET", `/payments/${encodeURIComponent(id)}`),
  capturePayment: (id, amount, currency) =>
    call("POST", `/payments/${encodeURIComponent(id)}/capture`, { amount, currency }),
};

export function signatureMatches(data, signature, secret) {
  if (typeof signature !== "string") return false;
  const expected = Buffer.from(crypto.createHmac("sha256", secret).update(data).digest("hex"));
  const received = Buffer.from(signature);
  return expected.length === received.length && crypto.timingSafeEqual(expected, received);
}

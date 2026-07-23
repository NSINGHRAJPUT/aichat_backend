import crypto from "crypto";
import { razorpay } from "../config/razorpay.js";
import User from "../models/User.js";

export const createOrderService = async () => {
    const options = {
        amount: 9900,
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
    };

    return await razorpay.orders.create(options);
};

export const verifyPaymentService = async (
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    userId
) => {
    const generatedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

    if (generatedSignature !== razorpay_signature) {
        throw new Error("Payment Verification Failed");
    }

    await User.findByIdAndUpdate(userId, {
        isPremium: true,
    });

    return true;
};
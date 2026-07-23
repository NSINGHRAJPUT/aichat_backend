import {
    createOrderService,
    verifyPaymentService,
} from "../services/payment.service.js";

import { io } from "../server.js";

export const createOrder = async (req, res) => {
    try {
        const order = await createOrderService();

        return res.json({
            success: true,
            data: order,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        } = req.body;

        await verifyPaymentService(
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            req.user._id
        );

        io.to("general-room").emit("premium-unlocked", {
            userId: req.user._id,
        });

        return res.json({
            success: true,
            message: "Payment Successful",
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
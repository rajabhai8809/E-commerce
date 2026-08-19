import Payment from "@/models/Payment";
import Order from "@/models/Order";
import connectDb from "@/db/Connectdb";
import { NextResponse } from "next/server";
import crypto from "crypto";

export const POST = async (req) => {
  try {
    await connectDb();

    const body = await req.formData();

    const razorpay_order_id = body.get("razorpay_order_id");
    const razorpay_payment_id = body.get("razorpay_payment_id");
    const razorpay_signature = body.get("razorpay_signature");

    // ✅ Verify Signature
    const generated_signature = crypto
      .createHmac("sha256", process.env.KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Signature",
        },
        { status: 400 }
      );
    }

    // ✅ Payment Record
    const payment = await Payment.findOne({
      oid: razorpay_order_id,
    });

    if (!payment) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment not found",
        },
        { status: 404 }
      );
    }

    // ✅ Duplicate Order Check
    const existingOrder = await Order.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!existingOrder) {
      await Order.create({
        userId: payment.userId,
        productId: payment.productId,
        paymentId: razorpay_payment_id,
        razorpayOrderId: razorpay_order_id,
        amount: payment.amount,
        quantity: payment.quantity || 1,
        paymentStatus: "paid",
        orderStatus: "placed",
      });
    }

    // ✅ Payment Complete
    payment.done = true;
    await payment.save();

    return NextResponse.json({
      success: true,
      message: "Payment Verified",
    });

  } catch (error) {
    console.error("RAZORPAY ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
};  
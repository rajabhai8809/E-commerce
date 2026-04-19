import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import connectDb from "@/db/Connectdb";
import { NextResponse } from "next/server";
import Success from "@/app/success/page";

export const POST = async (req) => {
  try {
    await connectDb();
    const body = await req.formData();

    const razorpay_order_id = body.get("razorpay_order_id");
    const razorpay_payment_id = body.get("razorpay_payment_id");
    const razorpay_signature = body.get("razorpay_signature");

    // Verify signature

    const generated_signature = crypto
      .createHmac("sha256", process.env.KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Invalid signature" },
        { status: 400 },
      );
    }

    // Save the payment data in the database
    await Payment.create({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
      status: "success",
    });

    // 🔁 Step 3: Redirect to success page
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL}/success`);
  } catch (error) {
    console.log("RAZORPAY ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 },
    );
  }
};

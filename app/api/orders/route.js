import { NextResponse } from "next/server";
import connectDb from "@/db/Connectdb";
import Order from "@/models/Order";
import "@/models/Products";

export async function GET(req) {
  try {
    await connectDb();
   
    const orders = await Order.find().lean();
    return NextResponse.json(
      {
        success: true,
        orders,
      },
      { status: 200 }
    );


  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}
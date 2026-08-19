"use server";
import mongoose from "mongoose";
import connectDb from "@/db/Connectdb";
import Products from "@/models/Products";
import Payment from "@/models/Payment";
import Users from "@/models/User";
import Razorpay from "razorpay";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

// ek product db me add krna
export const addProduct = async (data) => {
  try {
    await connectDb();

    const product = await Products.create({
      name: data.name,
      price: Number(data.price),
      description: data.description,
      image: data.image || "",
    });

    // ✅ CLEAN OBJECT (IMPORTANT)
    return {
      success: true,
      product: {
        _id: product._id.toString(), // 🔥 MOST IMPORTANT FIX
        name: product.name,
        price: product.price,
        description: product.description,
        image: product.image,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

// All products db se lena
export const getProducts = async () => {
  await connectDb();

  const products = await Products.find().lean();

  return products.map((p) => ({
    _id: p._id.toString(),
    name: p.name,
    price: p.price,
    description: p.description,
    image: p.image,
  }));
};

// ek specil product db se lena
export const getProductById = async (id) => {
  await connectDb();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null; // ❗ invalid id
  }

  const product = await Products.findById(id).lean();

  if (!product) return null;

  return {
    _id: product._id.toString(),
    name: product.name,
    price: product.price,
    description: product.description,
    image: product.image,
  };
};

// onboarding data save karna db me 
export const updateProfile = async ({ phone, address }) => {
  const session = await getServerSession();
  console.log("PHONE:", phone);
  console.log("ADDRESS:", address);

  if (!session) {
    throw new Error("Not authenticated");
  }

  await connectDb();

  await Users.findOneAndUpdate(
    { email: session.user.email },
    {
      phone,
      address,
      isProfileComplete: true,
    }
  );

  return { success: true };
};

// order create karna or Payment data save karna
export const initiate = async (productId, amount, email) => {
  await connectDb();

  let user = await Users.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  const instance = new Razorpay({
    key_id: process.env.NEXT_PUBLIC_KEY_ID,
    key_secret: process.env.KEY_SECRET,
  });

  let options = {
    amount: Number.parseInt(amount * 100),
    currency: "INR",
  };

  let x = await instance.orders.create(options);

  await Payment.create({
    oid: x.id,
    to_user: user.email,
    userId: user._id,
    productId,
    amount: amount * 100,
    name: "Razorpay",
  });

  return x;
};

export const getOrders = async (email) => {
  await connectDb();

  const user = await Users.findOne({ email });

  if (!user) {
    return [];
  }

  const orders = await Payment.aggregate([
    {
      $match: {
        userId: user._id,
        done: true,
      },
    },
    {
      $lookup: {
        from: "orders",
        localField: "oid",
        foreignField: "razorpayOrderId",
        as: "order",
      },
    },
    {
      $unwind: "$order",
    },
    {
      $lookup: {
        from: "products",
        localField: "productId",
        foreignField: "_id",
        as: "product",
      },
    },
    {
      $unwind: "$product",
    },
    {
      $project: {
        _id: "$order._id",
        paymentId: "$order.paymentId",
        razorpayOrderId: "$order.razorpayOrderId",
        paymentStatus: "$order.paymentStatus",
        orderStatus: "$order.orderStatus",
        quantity: "$order.quantity",
        amount: "$order.amount",
        createdAt: "$order.createdAt",
        product: {
          _id: "$product._id",
          name: "$product.name",
          description: "$product.description",
          image: "$product.image",
          price: "$product.price",
        },
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
  ]);

  return JSON.parse(JSON.stringify(orders));
};
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined.");
}

const connectDb = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      console.log("✅ MongoDB already connected");
      return;
    }

    const conn = await mongoose.connect(MONGODB_URI);

    console.log(
      `✅ MongoDB Connected: ${conn.connection.name}`
    );
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    throw error;
  }
};  

export default connectDb;
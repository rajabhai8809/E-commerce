import mongoose from "mongoose";

const MONGODB_URI = "mongodb://localhost:27017/Ecommerce";

const connectDb = async () => {

  if (mongoose.connection.readyState === 1) {
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }

};

export default connectDb;
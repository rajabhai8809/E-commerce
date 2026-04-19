import mongoose from "mongoose";
const { Schema, model } = mongoose;

const userSchema = new Schema(
  {
    name: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    image: {
      type: String,
    },

    // ✅ fixed
    phone: {
      type: String,
      default: "",
    },

    // ✅ optional for onboarding
    address: {
      type: String,
      default: "",
    },

    // 🔥 onboarding logic
    isProfileComplete: {
      type: Boolean,
      default: false,
    },

    // 🔥 provider (google, etc.)
    provider: {
      type: String,
      default: "google",
    },

    // 🔥 role system
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // 🔥 optional
    isVerified: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

export default mongoose.models.User || model("User", userSchema);

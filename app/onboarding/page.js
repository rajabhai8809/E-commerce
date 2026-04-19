"use client";
import { useState } from "react";
import { updateProfile } from "@/actions/useractions";
import { useRouter } from "next/navigation";

const Onboarding = () => {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

const handleSubmit = async () => {
  if (!phone || !address) {
    alert("Fill all fields");
    return;
  }

  setLoading(true);

  try {
    await updateProfile({
      phone,
      address,
    });

    router.push("/"); 
  } catch (err) {
    console.log(err);
    alert("Something went wrong");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="w-full max-w-lg space-y-10">
        {/* HEADER */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight">
            Complete Your Profile
          </h1>
          <p className="text-gray-500 text-sm">
            Just a few more details to continue your experience
          </p>
        </div>

        {/* FORM */}
        <div className="space-y-6">
          {/* PHONE */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-500">
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="Enter your phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border-b border-gray-300 py-3 outline-none focus:border-black transition-all text-sm"
            />
          </div>

          {/* ADDRESS */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-500">
              Address
            </label>

            <textarea
              placeholder="Enter your address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border-b border-gray-300 py-3 outline-none focus:border-black transition-all text-sm resize-none"
              rows={3}
            />
          </div>

          {/* BUTTON */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-black cursor-pointer text-white py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-zinc-800 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Continue"}
          </button>
        </div>

        {/* FOOTER */}
        <p className="text-center text-xs text-gray-400">
          Your information is secure and used only for delivery purposes
        </p>
      </div>
    </div>
  );
};

export default Onboarding;

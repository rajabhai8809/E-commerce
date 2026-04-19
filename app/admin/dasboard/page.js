"use client";
import React from "react";
import { addProduct } from "@/actions/useractions";
import { useState, useEffect } from "react";
import Loader from "@/components/Loader";
import SuccessAlert from "@/components/SuccessAlert";
import {
  PackagePlus,
  Image as ImageIcon,
  IndianRupee,
  FileText,
  LayoutGrid,
} from "lucide-react";

const AdminDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState(null);
  const [form, setform] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    // ✅ validation
    if (!form.name || !form.price || !form.description) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await addProduct({
        ...form,
        price: Number(form.price),
      });

      if (!res?.success) {
        throw new Error(res?.error || "Something went wrong");
      }

      // ✅ success alert trigger
      setShowAlert(true);

      // ✅ reset form
      setform({
        name: "",
        price: "",
        description: "",
        image: "",
      });
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ✅ Loader */}
      {loading && <Loader text="Adding Product..." />}

      {/* ✅ Success Alert */}
      <SuccessAlert
        message="Product added successfully 🚀"
        show={showAlert}
        onClose={() => setShowAlert(false)}
      />

      {/* ❌ Error Alert */}
      {error && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg z-50">
          {error}
        </div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto mb-8 flex items-center gap-3">
          <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20">
            <LayoutGrid className="text-purple-400 w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Admin Panel
            </h1>
            <p className="text-slate-400">Add new products to your store</p>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-5">
            {/* Left Side: Info (Visible on Desktop) */}
            <div className="hidden md:block md:col-span-2 bg-gradient-to-b from-purple-600/20 to-transparent p-8 border-r border-white/10">
              <h3 className="text-xl font-semibold text-white mb-4">
                Quick Tips
              </h3>
              <ul className="space-y-4 text-slate-300 text-sm">
                <li className="flex gap-2">
                  ✨ Use high-quality 1:1 aspect ratio images.
                </li>
                <li className="flex gap-2">
                  💰 Price should be inclusive of all taxes.
                </li>
                <li className="flex gap-2">
                  📝 Write a catchy description to boost sales.
                </li>
              </ul>
            </div>

            {/* Right Side: Form */}
            <form
              onSubmit={handlesubmit}
              className="md:col-span-3 p-8 space-y-6"
            >
              {/* Product Name */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Product Name
                </label>
                <div className="relative">
                  <PackagePlus className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                  <input
                    name="name"
                    value={form.name || ""}
                    onChange={handlechange}
                    type="text"
                    placeholder="e.g. Premium Wireless Headphones"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Description
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                  <textarea
                    name="description"
                    value={form.description || ""}
                    onChange={handlechange}
                    rows={3}
                    placeholder="Tell us about the product..."
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              {/* Price and Image URL Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Price (₹)
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                    <input
                      name="price"
                      value={form.price}
                      onChange={(e) =>
                        setform({
                          ...form,
                          price:
                            e.target.value === "" ? "" : Number(e.target.value),
                        })
                      }
                      type="number"
                      placeholder="0.00"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Image URL
                  </label>
                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                    <input
                      name="image"
                      value={form.image || ""}
                      onChange={handlechange}
                      type="url"
                      placeholder="https://images.com/..."
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full cursor-pointer bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-purple-500/30 transition-all transform active:scale-[0.98] mt-4"
              >
                Add Product to Store
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;

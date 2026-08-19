"use client";

import { addProduct } from "@/actions/useractions";
import { signOut } from "next-auth/react";
import { useState } from "react";

import {
  PackagePlus,
  Image as ImageIcon,
  IndianRupee,
  FileText,
  LogOut,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Loader from "@/components/Loader";
import SuccessAlert from "@/components/SuccessAlert";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  // -----------------------------
  // INPUT CHANGE
  // -----------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -----------------------------
  // ADD PRODUCT
  // -----------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError(null);

    // Product name validation
    if (!form.name.trim()) {
      setError("Product name is required.");
      return;
    }

    // Price validation
    if (!form.price || Number(form.price) <= 0) {
      setError("Please enter a valid product price.");
      return;
    }

    // Description validation
    if (!form.description.trim()) {
      setError("Product description is required.");
      return;
    }

    try {
      setLoading(true);

      const res = await addProduct({
        name: form.name.trim(),
        price: Number(form.price),
        description: form.description.trim(),
        image: form.image.trim(),
      });

      if (!res?.success) {
        throw new Error(res?.error || "Unable to add product.");
      }

      // Success message
      setShowAlert(true);

      // Reset form
      setForm({
        name: "",
        price: "",
        description: "",
        image: "",
      });
    } catch (err) {
      console.error("Add Product Error:", err);

      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // LOGOUT
  // -----------------------------

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await signOut({
        callbackUrl: "/admin/login",
      });
    } catch (error) {
      console.error("Logout Error:", error);

      setLoggingOut(false);
    }
  };

  return (
    <>
      {/* =========================
          LOADER
      ========================== */}

      {loading && <Loader text="Adding Product..." />}

      {/* =========================
          SUCCESS ALERT
      ========================== */}

      <SuccessAlert
        message="Product added successfully 🚀"
        show={showAlert}
        onClose={() => setShowAlert(false)}
      />

      {/* =========================
          ERROR ALERT
      ========================== */}

      {error && (
        <div className="fixed left-1/2 top-5 z-[100] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-red-400/20 bg-red-500/90 px-5 py-4 text-sm font-medium text-white shadow-2xl backdrop-blur-xl">
          {error}
        </div>
      )}

      {/* =========================
          MAIN
      ========================== */}

      <main className="min-h-screen bg-[#070711] text-white">
        {/* Background Effects */}

        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-purple-600/20 blur-[100px]" />

          <div className="absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-pink-600/10 blur-[100px]" />
        </div>

        {/* =========================
            NAVBAR
        ========================== */}

        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070711]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            {/* Logo / Title */}

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 shadow-lg shadow-purple-500/20">
                <LayoutGrid className="h-5 w-5" />
              </div>

              <div>
                <h1 className="text-base font-bold sm:text-lg">
                  Admin Panel
                </h1>

                <p className="hidden text-xs text-slate-400 sm:block">
                  E-commerce Management
                </p>
              </div>
            </div>

            {/* Logout */}

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
            >
              <LogOut className="h-4 w-4" />

              <span className="hidden sm:inline">
                {loggingOut ? "Logging out..." : "Logout"}
              </span>
            </button>
          </div>
        </header>

        {/* =========================
            CONTENT
        ========================== */}

        <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          {/* Heading */}

          <div className="mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-300">
              <ShieldCheck className="h-3.5 w-3.5" />

              Admin Access
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Add a new product
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Create and publish a new product to your e-commerce store.
            </p>
          </div>

          {/* =========================
              MAIN CARD
          ========================== */}

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              {/* =========================
                  LEFT SIDE
              ========================== */}

              <aside className="relative hidden overflow-hidden border-r border-white/10 bg-gradient-to-br from-purple-600/15 via-transparent to-pink-600/10 p-8 lg:block xl:p-10">
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />

                <div className="relative">
                  {/* Icon */}

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-300 ring-1 ring-purple-400/20">
                    <PackagePlus className="h-7 w-7" />
                  </div>

                  <h3 className="text-2xl font-bold">
                    Product Management
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Add product information carefully. Product data will be
                    stored in your store database.
                  </p>

                  {/* Tips */}

                  <div className="mt-8 space-y-5">
                    {/* Tip 1 */}

                    <div className="flex gap-3">
                      <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-purple-400" />

                      <div>
                        <p className="text-sm font-medium text-white">
                          High-quality images
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Use clear product images with a consistent aspect
                          ratio.
                        </p>
                      </div>
                    </div>

                    {/* Tip 2 */}

                    <div className="flex gap-3">
                      <IndianRupee className="mt-0.5 h-5 w-5 shrink-0 text-pink-400" />

                      <div>
                        <p className="text-sm font-medium text-white">
                          Accurate pricing
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Double-check the product price before publishing.
                        </p>
                      </div>
                    </div>

                    {/* Tip 3 */}

                    <div className="flex gap-3">
                      <FileText className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />

                      <div>
                        <p className="text-sm font-medium text-white">
                          Useful descriptions
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Give customers enough information to understand the
                          product.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              {/* =========================
                  FORM
              ========================== */}

              <form
                onSubmit={handleSubmit}
                className="p-5 sm:p-7 lg:p-8 xl:p-10"
              >
                <div className="space-y-6">
                  {/* Product Name */}

                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Product Name
                    </label>

                    <div className="relative">
                      <PackagePlus className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

                      <input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        type="text"
                        autoComplete="off"
                        placeholder="e.g. Premium Wireless Headphones"
                        className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-purple-500/60 focus:ring-4 focus:ring-purple-500/10"
                      />
                    </div>
                  </div>

                  {/* Description */}

                  <div>
                    <label
                      htmlFor="description"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Description
                    </label>

                    <div className="relative">
                      <FileText className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-500" />

                      <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell customers about this product..."
                        className="w-full resize-none rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-purple-500/60 focus:ring-4 focus:ring-purple-500/10"
                      />
                    </div>
                  </div>

                  {/* Price + Image */}

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Price */}

                    <div>
                      <label
                        htmlFor="price"
                        className="mb-2 block text-sm font-medium text-slate-300"
                      >
                        Price
                      </label>

                      <div className="relative">
                        <IndianRupee className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

                        <input
                          id="price"
                          name="price"
                          value={form.price}
                          onChange={handleChange}
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-purple-500/60 focus:ring-4 focus:ring-purple-500/10"
                        />
                      </div>
                    </div>

                    {/* Image URL */}

                    <div>
                      <label
                        htmlFor="image"
                        className="mb-2 block text-sm font-medium text-slate-300"
                      >
                        Image URL
                      </label>

                      <div className="relative">
                        <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

                        <input
                          id="image"
                          name="image"
                          value={form.image}
                          onChange={handleChange}
                          type="url"
                          placeholder="https://..."
                          className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-purple-500/60 focus:ring-4 focus:ring-purple-500/10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:from-purple-500 hover:to-pink-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <PackagePlus className="h-5 w-5 transition group-hover:scale-110" />

                    {loading ? "Adding Product..." : "Add Product to Store"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
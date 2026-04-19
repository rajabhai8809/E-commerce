"use client";

import { useState } from "react";
import { Mail, Lock } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f3f3] px-4">
      
      {/* Main Card */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">
        
        {/* LEFT SIDE (Brand / Image) */}
        <div className="hidden md:flex flex-col justify-between p-10 bg-black text-white">
          <div>
            <h1 className="text-2xl font-semibold tracking-widest">
              ADMIN PANEL
            </h1>
            <p className="text-sm mt-2 text-gray-400">
              Manage your products, orders & users
            </p>
          </div>

          <div className="text-sm text-gray-400">
            © 2026 Your Brand
          </div>
        </div>

        {/* RIGHT SIDE (Form) */}
        <div className="p-8 md:p-12">
          
          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Welcome Back 👋
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Login to access admin dashboard
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="email"
                placeholder="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-xl text-sm tracking-widest hover:bg-gray-900 transition-all duration-300"
            >
              LOGIN
            </button>
          </form>

          {/* Footer */}
          <p className="text-xs text-gray-400 mt-6 text-center">
            Authorized access only
          </p>
        </div>
      </div>
    </div>
  );
}
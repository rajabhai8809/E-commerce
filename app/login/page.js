"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const [show, setShow] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">

      <div className="w-full max-w-md space-y-8">

        {/* TITLE */}
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-wide">
            My Account
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Sign in to continue
          </p>
        </div>

        {/* GOOGLE LOGIN */}
        <button
          onClick={() =>
            signIn("google", {
              callbackUrl: "/check-user",
            })
          }
          className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-full py-4 text-sm font-medium hover:bg-gray-50 transition"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* DIVIDER */}
        <div className="flex items-center justify-center text-sm text-gray-400">
          Or
        </div>

        {/* FORM */}
        <div className="space-y-6">

          {/* EMAIL */}
          <div>
            <label className="text-sm mb-1 block">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-black transition"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm mb-1 block">Password</label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-md px-4 py-3 pr-10 outline-none focus:border-black transition"
              />
              <span
                onClick={() => setShow(!show)}
                className="absolute right-3 top-3 text-gray-500 cursor-pointer"
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
          </div>

          {/* FORGOT */}
          <div className="text-right">
            <span className="text-sm text-gray-500 cursor-pointer hover:underline">
              Forgot password?
            </span>
          </div>

          {/* LOGIN BUTTON */}
          <button onClick={() =>
            signIn("google", {
              callbackUrl: "/check-user",
            })
          } className="w-full bg-black text-white py-4 rounded-full text-sm uppercase tracking-widest hover:bg-zinc-800 transition">
            Sign In
          </button>
        </div>

        {/* FOOTER */}
        <p className="text-center text-sm text-gray-500">
          New here?{" "}
          <span className="underline cursor-pointer">
            Create an account
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
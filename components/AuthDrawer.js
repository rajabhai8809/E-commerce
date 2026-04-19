"use client";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";
import Google from "next-auth/providers/google";
import Loader from "./Loader";

const AuthDrawer = ({ open, setOpen }) => {
  const [show, setShow] = useState(false);
  const { data: session, status } = useSession();

  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[50%] bg-white z-50 transform transition-transform duration-500 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-gray-100">
          <h2 className="text-lg font-medium">My Account</h2>
          <X className="cursor-pointer" onClick={() => setOpen(false)} />
        </div>

        {/* CONTENT */}
        <div className="px-8 py-10 space-y-8 overflow-y-auto h-[calc(100%-80px)]">
          {/* TITLE */}
          <p className="text-base text-gray-700">I already have an account</p>

          {/* GOOGLE BUTTON */}
          {!session && (
            <button
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/check-user",
                })
              }
              className="w-full flex cursor-pointer items-center justify-center gap-3 border border-gray-300 rounded-full py-4 text-sm font-medium hover:bg-gray-50 transition"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-5 h-5"
              />
              Sign In with Google
            </button>
          )}

          {/* OR */}
          <div className="flex items-center justify-center text-sm text-gray-500">
            Or
          </div>

          {/* FORM */}
          <div className="space-y-6">
            {/* LOGIN */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <label>Login *</label>
                <span className="text-gray-400 text-xs">Required Fields *</span>
              </div>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-black transition"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm mb-1 block">Password *</label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 pr-10 outline-none focus:border-black transition"
                />
                <span
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-3 text-gray-500 cursor-pointer"
                >
                  👁
                </span>
              </div>
            </div>

            {/* FORGOT */}
            <p className="text-sm underline cursor-pointer">
              Forgot your password?
            </p>

            {/* EMAIL LINK */}
            <p className="text-sm text-gray-600">
              Or use a one-time login link to Sign In:{" "}
              <span className="underline cursor-pointer">
                Email me the link
              </span>
            </p>

            {/* LOGIN BUTTON */}
            {!session && (
              <button className="w-full cursor-pointer bg-black text-white py-4 rounded-full text-sm uppercase tracking-widest hover:bg-zinc-800 transition">
                Sign In
              </button>
            )}
            {session && (
              <button
                onClick={() => signOut("google")}
                className="w-full cursor-pointer bg-black text-white py-4 rounded-full text-sm uppercase tracking-widest hover:bg-zinc-800 transition"
              >
                Log Out
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthDrawer;

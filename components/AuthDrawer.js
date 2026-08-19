"use client";
import { X, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import Loader from "./Loader";

const AuthDrawer = ({ open, setOpen }) => {
  const [show, setShow] = useState(false);
  const { data: session, status } = useSession();

  const isLoggedIn = status === "authenticated" && !!session;
  const isAuthLoading = status === "loading";

  const handleClose = () => setOpen(false);

  const handleLogout = () => {
    signOut({ callbackUrl: "/" });
  };

  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={handleClose}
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
        <div className="flex justify-between items-center px-6 md:px-8 py-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <button
              onClick={handleClose}
              className="cursor-pointer text-gray-500 p-1 -ml-1 rounded-full hover:bg-gray-100 transition"
            >
              <ArrowLeft size={20} />
            </button>
            <h2 className="text-lg font-medium">
              {isLoggedIn ? "My Account" : "Sign In"}
            </h2>
          </div>
          <X className="cursor-pointer" onClick={handleClose} />
        </div>

        {/* CONTENT */}
        <div className="px-6 md:px-8 py-10 space-y-8 overflow-y-auto h-[calc(100%-80px)]">
          {/* LOADING */}
          {isAuthLoading && (
            <div className="flex items-center justify-center py-16">
              <Loader text="Checking your session..." />
            </div>
          )}

          {/* LOGGED IN VIEW */}
          {!isAuthLoading && isLoggedIn && (
            <div className="space-y-8">
              <div className="flex flex-col items-center text-center gap-3 py-4">
                {session.user?.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "Profile"}
                    className="w-20 h-20 rounded-full object-cover ring-1 ring-black/10"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-medium text-gray-500">
                    {session.user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}
                <div>
                  <p className="text-base font-medium">{session.user?.name}</p>
                  <p className="text-sm text-gray-500">{session.user?.email}</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full cursor-pointer bg-black text-white py-4 rounded-full text-sm uppercase tracking-widest hover:bg-zinc-800 transition"
              >
                Log Out
              </button>
            </div>
          )}

          {/* LOGGED OUT VIEW */}
          {!isAuthLoading && !isLoggedIn && (
            <>
              {/* TITLE */}
              <p className="text-base text-gray-700">I already have an account</p>

              {/* GOOGLE BUTTON */}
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
                  alt="Google"
                />
                Sign In with Google
              </button>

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
                      className="absolute right-3 top-3.5 text-gray-500 cursor-pointer"
                    >
                      {show ? <EyeOff size={18} /> : <Eye size={18} />}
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
                <button className="w-full cursor-pointer bg-black text-white py-4 rounded-full text-sm uppercase tracking-widest hover:bg-zinc-800 transition">
                  Sign In
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default AuthDrawer;  
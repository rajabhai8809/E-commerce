"use client";
import React from "react";
import { CiSearch, CiHeart, CiUser, CiMenuBurger } from "react-icons/ci";
import { HiOutlineShoppingBag, HiOutlineArrowRightOnRectangle, HiXMark } from "react-icons/hi2";
import Image from "next/image";
import { useState, useEffect } from "react";
import AuthDrawer from "./AuthDrawer";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Navbar = ({ forcescrolled }) => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoggedIn = status === "authenticated" && !!session;
  const isAuthLoading = status === "loading";

  useEffect(() => {
    const handlescroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handlescroll);
    return () => {
      window.removeEventListener("scroll", handlescroll);
    };
  }, []);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isScrolled = forcescrolled !== undefined ? forcescrolled : scrolled;

  const handleUserIconClick = () => {
    setOpen(!open);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: "/" });
  };

  const handleOrdersClick = () => {
    setMobileMenuOpen(false);
    router.push("/orders");
  };

  return (
    <>
      <nav
        className={`group flex hover:text-black fixed top-0 left-0 right-0 z-50 justify-between items-center p-4 md:p-8 hover:bg-gray-100 transition duration-175 ${isScrolled
          ? "bg-gray-100 text-black"
          : "text-white hover:bg-gray-100 hover:text-black"
          }`}
      >
        {/* LEFT — desktop: Menu + Search | mobile: hamburger only */}
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="left cursor-pointer flex gap-4 items-center"
          >
            <div className="flex flex-col gap-1 cursor-pointer md:flex hidden">
              <span
                className={`block w-6 h-[2px] group-hover:bg-black transition duration-200 ease-in-out ${isScrolled ? "bg-black" : "bg-white"
                  }`}
              ></span>
              <span
                className={`block w-6 h-[2px] group-hover:bg-black transition duration-200 ease-in-out ${isScrolled ? "bg-black" : "bg-white"
                  }`}
              ></span>
              <span
                className={`block w-6 h-[2px] group-hover:bg-black transition duration-200 ease-in-out ${isScrolled ? "bg-black" : "bg-white"
                  }`}
              ></span>
            </div>
            <CiMenuBurger className="md:hidden" size={24} />
            <span className="hidden md:inline">Menu</span>
          </button>

          <button className="surch cursor-pointer hidden md:flex gap-4 items-center">
            <CiSearch size={25} />
            <span>Search</span>
          </button>

          {/* search icon only, visible on mobile */}
          <button className="md:hidden cursor-pointer">
            <CiSearch size={24} />
          </button>
        </div>

        {/* MIDDLE — logo, scales down on mobile */}
        <div className="middle">
          <Link href="/">
            <Image
              src="/logo.svg"
              alt="logo"
              className={`cursor-pointer group-hover:invert-0 transition duration-200 ease-in-out w-[150px] md:w-[250px] h-auto ${isScrolled ? "dark:invert-0" : "dark:invert"
                }`}
              width={250}
              height={250}
              priority
            />
          </Link>
        </div>

        {/* RIGHT — desktop: full row | mobile: just heart + user */}
        <div className="right flex items-center gap-3">
          <button className="cursor-pointer hidden md:inline">Call Us</button>

          {/* Only show these once we actually know the auth state — avoids the wrong option flashing */}
          {!isAuthLoading && isLoggedIn && (
            <>
              <button
                className="cursor-pointer hidden md:inline-flex"
                title="My Orders"
                onClick={() => router.push("/orders")}
              >
                <HiOutlineShoppingBag size={24} />
              </button>

              <button
                onClick={handleLogout}
                className="cursor-pointer hidden md:inline-flex"
                title="Logout"
              >
                <HiOutlineArrowRightOnRectangle size={24} />
              </button>
            </>
          )}

          <CiHeart className="cursor-pointer hidden sm:inline" size={25} />

          {session?.user?.image ? (
            <img
              src={session.user.image}
              alt={session.user.name || "Profile"}
              onClick={handleUserIconClick}
              className="w-6 h-6 rounded-full object-cover cursor-pointer ring-1 ring-black/10"
            />
          ) : (
            <CiUser
              className="cursor-pointer"
              onClick={handleUserIconClick}
              size={25}
              title={isLoggedIn ? "Account" : "Login"}
            />
          )}

          <AuthDrawer open={open} setOpen={setOpen} />
        </div>
      </nav>

      {/* MOBILE MENU — slides down, only rendered on small screens via md:hidden */}
      <div
        className={`fixed inset-0 z-[60] md:hidden transition-all duration-300 ${mobileMenuOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
          }`}
      >
        {/* backdrop */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/40"
        />

        {/* panel */}
        <div
          className={`absolute top-0 left-0 right-0 bg-white text-black p-6 rounded-b-2xl shadow-lg transition-transform duration-300 ${mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
            }`}
        >
          <div className="flex justify-between items-center mb-6">
            <span className="font-medium text-lg">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)} className="cursor-pointer">
              <HiXMark size={26} />
            </button>
          </div>

          <div className="flex flex-col gap-4 text-base">
            <button className="flex items-center gap-3 py-2 cursor-pointer">
              <CiSearch size={22} />
              <span>Search</span>
            </button>

            <button className="flex items-center gap-3 py-2 cursor-pointer">
              <span>Call Us</span>
            </button>

            <button className="flex items-center gap-3 py-2 cursor-pointer">
              <CiHeart size={22} />
              <span>Wishlist</span>
            </button>

            <div className="h-[1px] bg-gray-100 w-full my-1" />

            {!isAuthLoading && isLoggedIn && (
              <>
                <button
                  onClick={handleOrdersClick}
                  className="flex items-center gap-3 py-2 cursor-pointer"
                >
                  <HiOutlineShoppingBag size={22} />
                  <span>My Orders</span>
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 py-2 cursor-pointer text-red-600"
                >
                  <HiOutlineArrowRightOnRectangle size={22} />
                  <span>Logout</span>
                </button>
              </>
            )}

            {!isAuthLoading && !isLoggedIn && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setOpen(true);
                }}
                className="flex items-center gap-3 py-2 cursor-pointer"
              >
                <CiUser size={22} />
                <span>Login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;  
"use client";
import React from "react";
import { CiSearch, CiHeart, CiUser } from "react-icons/ci";
import Image from "next/image";
import { useState, useEffect } from "react";
import AuthDrawer from "./AuthDrawer";

const Navbar = ({ forcescrolled}) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false)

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

  const isScrolled = forcescrolled !== undefined ? forcescrolled : scrolled;

  return (
    <nav
      className={`group flex hover:text-black fixed top-0 left-0 right-0 z-50 justify-between items-center p-4 md:p-8 hover:bg-gray-100 transition duration-175  ${
        isScrolled
          ? "bg-gray-100 text-black"
          : "text-white hover:bg-gray-100 hover:text-black"
      }`}
    >
      <div className="flex gap-4 items-center">
        <button className="left cursor-pointer flex gap-4 items-center">
          <div className="flex flex-col gap-1 cursor-pointer">
            <span className={`block w-6 h-[2px] group-hover:bg-black transition duration-200 ease-in-out ${
              isScrolled
                ? "bg-black"
                : "bg-white"
            }`}></span>
            <span className={`block w-6 h-[2px] group-hover:bg-black transition duration-200 ease-in-out ${
              isScrolled
                ? "bg-black"
                : "bg-white"
            }`}></span>
            <span className={`block w-6 h-[2px] group-hover:bg-black transition duration-200 ease-in-out ${
              isScrolled
                ? "bg-black"
                : "bg-white"
            }`}></span>
          </div>
          <span>Menu</span>
        </button>
        <button className="surch cursor-pointer flex gap-4 items-center">
          <CiSearch size={25} />
          <span>Search</span>
        </button>
      </div>
      <div className="middle">
        <Image
          src="/logo.svg"
          alt="Vercel Logo"
          className={`cursor-pointer group-hover:invert-0 transition duration-200 ease-in-out ${
            isScrolled
              ? "dark:invert-0"
              : "dark:invert"
          }`}
          width={250}
          height={250}
          priority
        />
      </div>
      <div className="right flex items-center gap-3">
        <button className="cursor-pointer">Call Us</button>
        <CiHeart className="cursor-pointer" size={25} />
        <CiUser className="cursor-pointer" onClick={() => setOpen(!open)} size={25} />
          <AuthDrawer open={open} setOpen={setOpen} />
      </div>
    </nav>
  );
};

export default Navbar;

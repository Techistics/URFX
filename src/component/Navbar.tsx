"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-8"><nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50 ">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center">
          <span className="font-extrabold text-xl">URFX</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-semibold">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/about">About Us</Link>
          <Link href="/faqs">FAQs</Link>
          <Link
            href="/login"
            className="px-4 py-1.5 rounded bg-black text-white text-sm font-medium hover:bg-gray-800 transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-1.5 rounded text-white text-sm font-medium 
             bg-gradient-to-r from-[#3bcfca] to-[#bed551] 
             transition"
          >
            Register
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden flex items-center text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-4">
          <Link href="/" className="block">
            Home
          </Link>
          <Link href="/dashboard" className="block">
            Dashboard
          </Link>
          <Link href="/pricing" className="block">
            Pricing
          </Link>
          <Link href="/contact" className="block">
            Contact Us
          </Link>
          <Link href="/about" className="block">
            About Us
          </Link>
          <Link href="/faqs" className="block">
            FAQs
          </Link>

          <div className="flex flex-col gap-3 pt-2">
            <Link
              href="/login"
              className="px-4 py-2 rounded bg-black text-white text-sm font-medium hover:bg-gray-800 transition text-center"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded text-white text-sm font-medium 
              bg-gradient-to-r from-[#3bcfca] to-[#bed551] 
              transition text-center"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav></div>
    
  );
};

export default Navbar;

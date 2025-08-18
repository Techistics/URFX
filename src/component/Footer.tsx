import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#25cdde] to-[#d5d63a] py-12 px-6 md:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo + Info */}
        <div>
          <Image src="/urfx.png" alt="URFX" width={80} height={20} />
          <p className="mt-2">URPFX Global Trading Inc.</p>
          <p>Registered Vancouver, Canada</p>
          <p className="pt-6">support@urpfx.com</p>
          <p>+1-555-567-5677</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">Testimonials</a></li>
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Contact Us</a></li>
            <li><a href="#" className="hover:underline">FAQs</a></li>
            <li><a href="#" className="hover:underline">Trading Rules</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-bold mb-2">Legal</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:underline">Disclaimer</a></li>
            <li><a href="#" className="hover:underline">Become a Partner</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-xl lg:text-2xl mb-4">
            Subscribe to our Newsletter
          </h3>
          <form className="flex flex-col sm:flex-row lg:flex-col gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-2 bg-[#B5C547] placeholder-black focus:outline-none"
            />
            <button
              type="submit"
              className="bg-white p-2 px-4 border hover:bg-gray-100 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

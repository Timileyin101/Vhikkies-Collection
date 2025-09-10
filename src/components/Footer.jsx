import React from "react";
import { useState } from "react";
import ContactModal from "./ContactModal";
import {Link} from "react-router-dom";
import { FaFacebook, FaInstagram, FaTiktok,FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  return (
    <footer className="bg-[#b06f5f] text-white py-10 px-6 hover:bg-[#9e5f50]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold">Vhikkie’s Collections</h2>
          <p className="mt-2 text-sm">Elegant. Affordable. Uniquely You.</p>
        </div>

        {/* Navigation */}
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="#hero" className="hover:underline">Home</a></li>
            <li> <a href="#about" className="hover:underline">About Us</a></li>
            <li> <a href="#products" className="hover:underline">Shop</a></li>
            <li><Link onClick={() => setIsContactOpen(true)} className="hover:underline">Contact Us</Link></li>
          </ul>
        </div>

        {/* Social + Contact */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Connect With Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-gray-200"><FaFacebook /></a>
            <a href="https://www.instagram.com/vhikkies/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-200"><FaInstagram /></a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-gray-200"><FaTiktok /></a>
          </div>
          <p className="text-sm mt-2">Email: support@vhikkies.com</p>
          <p className="text-sm mt-2 flex items-center space-x-2">
  <FaWhatsapp />
  <span>‪+234 9138455814‬</span>
</p>


        </div>
      </div>

      <hr className="my-6 border-white opacity-30" />

      <p className="text-center text-sm opacity-80">
        © {new Date().getFullYear()} Vhikkie’s Collections. All rights reserved.
      </p>
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />


    </footer>
  );
}

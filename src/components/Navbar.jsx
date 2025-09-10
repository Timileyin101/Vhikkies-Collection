import { useState } from "react";
import React from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-white p-3 shadow-md sticky top-0 z-50 bg-opacity-90">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold pl-10 text-[#d99382]">
          Vhikkie’s Collections
        </h1>

        {/* Hamburger Icon (Mobile) */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-2xl text-[#d99382] focus:outline-none"
        >
          ☰
        </button>

        {/* Navigation Links */}
        <ul
          className={`${
            menuOpen ? "block" : "hidden"
          } absolute  md:static top-[70px]  left-0 w-full md:w-auto bg-white md:bg-transparent md:flex gap-6 md:gap-10 text-sm font-medium text-gray-700 px-6 py-4 md:px-0 md:py-0 transition-all duration-300`}
        >
          <li>
            <a
              href="#hero"
              className="hover:text-[#d99382] pr-5 hover:underline underline-offset-4 transition block py-2"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#categories"
              className="hover:text-[#d99382] pr-5 hover:underline underline-offset-4 transition block py-2"
            >
              Categories
            </a>
          </li>
          <li>
            <a
              href="#products"
              className="hover:text-[#d99382] pr-5 hover:underline underline-offset-4 transition block py-2"
            >
              Products
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-[#d99382] pr-12 hover:underline underline-offset-4 transition block py-2"
            >
              About Us
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

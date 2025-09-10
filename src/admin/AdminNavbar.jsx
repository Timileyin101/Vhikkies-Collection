import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { Menu, X } from "lucide-react";

export default function AdminNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/admin/signin");
  };

  const linkClass = (path) =>
    `block px-4 py-2 rounded ${
      location.pathname === path
        ? "bg-[#d99382] text-white"
        : "hover:bg-[#f5ebe0]"
    }`;

  return (
    <>
      {/* Toggle Button for Small Screens */}
      <div className="bg-white border-b p-4 lg:hidden flex justify-between items-center">
        <h2 className="text-xl font-bold text-[#d99382]">Admin</h2>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "block" : "hidden"
        } lg:block bg-white border-r p-4 shadow-sm w-full lg:w-64 min-h-screen`}
      >
        <h2 className="text-xl font-bold mb-6 text-[#d99382] hidden lg:block">
          Admin Dashboard
        </h2>
        <ul className="space-y-2 text-sm font-medium">
          <li>
            <Link
              to="/admin"
              className={linkClass("/admin")}
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/admin/orders"
              className={linkClass("/admin/orders")}
              onClick={() => setIsOpen(false)}
            >
              Orders Table
            </Link>
          </li>
          <li>
            <Link
              to="/admin/messages"
              className={linkClass("/admin/messages")}
              onClick={() => setIsOpen(false)}
            >
              Messages Table
            </Link>
          </li>
          <li>
            <Link
              to="/admin/products"
              className={linkClass("/admin/products")}
              onClick={() => setIsOpen(false)}
            >
              Products Table
            </Link>
          </li>
          <li>
            <Link
              to="/admin/upload"
              className={linkClass("/admin/upload")}
              onClick={() => setIsOpen(false)}
            >
              Upload Product
            </Link>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="mt-2 bg-white text-[#d99382] px-3 py-1 rounded hover:bg-gray-200"
            >
              Log Out
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}

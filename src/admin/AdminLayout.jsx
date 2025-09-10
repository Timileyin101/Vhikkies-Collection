// src/admin/AdminLayout.jsx

import React from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "./AdminNavbar"; // ← Sidebar nav

export default function AdminLayout() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      {/* Sidebar */}
      <AdminNavbar />

      {/* Main content area */}
      <div className="flex-1 bg-[#f5ebe0] overflow-y-auto p-6">
        <Outlet />
      </div>
    </div>
  );
}

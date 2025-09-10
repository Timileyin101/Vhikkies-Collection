import React from "react";
import DashboardStats from "./DashboardStats";
import RecentOrdersAdmin from "./RecentOrdersAdmin";
import MessagesPreview from "./MessagesPreview";
import QuickActions from "./QuickActions";

export default function DashboardHome() {
  return (
    <div className="p-6 ml-2 mt-4 bg-white rounded">
      <h1 className="text-2xl font-bold text-[#d99382] mb-6">
        Welcome, Admin 👋
      </h1>
      <DashboardStats />
      <QuickActions />
      <RecentOrdersAdmin />
      <MessagesPreview />
      {/* You can add charts, latest orders, etc. later */}
    </div>
  );
}

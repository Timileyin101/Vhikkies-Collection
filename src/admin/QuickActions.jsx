import React from "react";
import { useNavigate } from "react-router-dom";

export default function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    { label: "View Orders", path: "/admin/orders" },
    { label: "Uploaded Product", path: "/admin/products" },
    { label: "Messages", path: "/admin/messages" },
  ];

  return (
    <div className="flex gap-4 mb-4 flex-wrap">
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={() => navigate(action.path)}
          className="bg-[#d99382] text-white px-4 py-2 rounded hover:bg-[#c77a6e] transition text-sm"
        >
          {action.label}
        </button>
      ))}
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

export default function OrdersTable() {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
  if (searchTerm) {
    setIsSearching(true);
    const timeout = setTimeout(() => setIsSearching(false), 800);
    return () => clearTimeout(timeout); // clear on retype
  }
}, [searchTerm]);


  const fetchOrders = async () => {
    const snapshot = await getDocs(collection(db, "orders"));
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setOrders(items);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "orders", id), { status });
    fetchOrders(); // Refresh table
  };

  const deleteOrder = async (id) => {
    await deleteDoc(doc(db, "orders", id));
    fetchOrders();
  };

  const filteredOrders = orders.filter((order) => {
    const term = searchTerm.toLowerCase();
    return (
      order.productName?.toLowerCase().includes(term) ||
      order.fullName?.toLowerCase().includes(term) ||
      order.phone?.toLowerCase().includes(term) ||
      order.address?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="p-4 overflow-x-auto w-full h-screen bg-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-[#d99382]">Customer Orders</h2>
        <input
      type="text"
      placeholder="Search Orders..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className={`border rounded px-3 py-1 text-sm transition-all duration-300 ease-in-out focus:outline-none focus:ring-1 focus:ring-black focus:border-black ${
        isSearching ? 'scale-105 shadow-md' : ''
      }`}       
      />
      </div>

      <table className="w-full border text-sm">
        <thead className="bg-[#f5ebe0] text-left">
          <tr>
            <th className="px-3 py-2">Product</th>
            <th className="px-3 py-2">Customer</th>
            <th className="px-3 py-2">Phone</th>
            <th className="px-3 py-2">Address</th>
            <th className="px-3 py-2">Status</th>
            <th className="px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map((order) => (
            <tr key={order.id} className="border-t">
              <td className="px-3 py-2 font-medium">{order.productName}</td>
              <td className="px-3 py-2">{order.fullName}</td>
              <td className="px-3 py-2">{order.phone}</td>
              <td className="px-3 py-2">{order.address}</td>
              <td className="px-3 py-2">
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    order.status === "Done"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {order.status || "Pending"}
                </span>
              </td>
              <td className="px-3 py-2 space-x-1">
                <button
                  onClick={() => updateStatus(order.id, "Done")}
                  className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600"
                >
                  Mark Done
                </button>
                <button
                  onClick={() => deleteOrder(order.id)}
                  className="bg-red-500 text-white px-5 py-1 mt-1 rounded text-xs hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

                {orders.length > 0 &&
        filteredOrders.length === 0 && (
          <tr>
            <td colSpan="6" className="text-center py-10 text-gray-500">
               No orders match your search.
            </td>
          </tr>
      )}

      {orders.length === 0 && (
        <tr>
          <td colSpan="6" className="text-center py-10 text-gray-500">
            📭 No orders have been placed yet.
          </td>
        </tr>
      )}

        </tbody>
      </table>
    </div>
  );
}

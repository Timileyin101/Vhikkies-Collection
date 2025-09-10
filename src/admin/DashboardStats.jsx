// admin/DashboardSummary.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { motion } from "framer-motion";

export default function DashboardSummary() {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);

 useEffect(() => {
  const fetchOrders = async () => {
    const snapshot = await getDocs(collection(db, "orders"));
    const items = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    const allprices = items.map((p) => p.productPrice);
    console.log(allprices);
    setOrders(items);
  };

  fetchOrders();
}, []);

const totalOrders = orders.length;

const completedOrders = orders.filter((o) => o.status === "Done").length;

const totalRevenue = orders
  .filter((o) => o.status === "Done")
  .reduce((sum, order) => sum + Number(order.productPrice), 0);


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 p-4">
      <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.9 }}
      className="bg-white p-6 rounded-lg shadow transition-transform duration-300 transform hover:-translate-y-2 hover:shadow-md border-l-4 border-[#d99382]">
        <h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
        <p className="text-2xl font-bold text-[#d99382]">{totalOrders}</p>
      </motion.div>

      <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="bg-white p-6 rounded-lg shadow transition-transform duration-300 transform hover:-translate-y-2 hover:shadow-md border-l-4 border-green-500">
        <h3 className="text-sm font-medium text-gray-500">Completed Orders</h3>
        <p className="text-2xl font-bold text-green-600">{completedOrders}</p>
      </motion.div>

      <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.4 }}
      className="bg-white p-6 rounded-lg shadow transition-transform duration-300 transform hover:-translate-y-2 hover:shadow-md border-l-4 border-indigo-500">
        <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
        <p className="text-2xl font-bold text-indigo-600">₦{totalRevenue.toLocaleString()}</p>
      </motion.div>
    </div>
  );
}

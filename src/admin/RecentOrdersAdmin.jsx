import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy, limit } from "firebase/firestore";

export default function RecentOrdersAdmin() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "orders"),
      orderBy("timestamp", "desc"),
      limit(5)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(data);
    });

    return () => unsubscribe(); // cleanup on unmount
  }, []);

  return (
    <div className="bg-white rounded shadow p-4 mt-4">
      <h3 className="text-lg font-bold mb-2 text-[#d99382]">Recent Orders</h3>
      {orders.length === 0 ? (
        <p className="text-sm text-gray-500">No recent orders found.</p>
      ) : (
        <ul className="space-y-2 text-sm">
          {orders.map(order => (
            <li key={order.id} className="border-b pb-2">
              <div className="flex justify-between">
                <span className="font-semibold">{order.name}</span>
                <span className="text-gray-600">₦{order.price}</span>
              </div>
              <p className="text-xs text-gray-500">
                {order.timestamp?.toDate
                  ? new Date(order.timestamp.toDate()).toLocaleString()
                  : "No timestamp"}
              </p>
              <p
                className={`inline-block text-xs mt-1 px-2 py-1 rounded ${
                  order.status === "done"
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {order.status || "pending"}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, orderBy, query, limit } from "firebase/firestore";

export default function MessagesPreview() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      const q = query(collection(db, "messages"), orderBy("timestamp", "desc"), limit(5));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setMessages(data);
    };

    fetchMessages();
  }, []);

  return (
    <div className="bg-white rounded shadow p-4 mt-6">
      <h3 className="text-lg font-bold mb-2 text-[#d99382]">Recent Messages</h3>
      {messages.length === 0 ? (
        <p className="text-sm text-gray-500">No recent messages.</p>
      ) : (
        <ul className="space-y-3 text-sm">
          {messages.map((msg) => (
            <li key={msg.id} className="border-b pb-2">
              <p className="font-semibold">{msg.name}</p>
              <p className="text-xs text-gray-500">{msg.email}</p>
              <p className="text-sm mt-1">{msg.message.slice(0, 50)}...</p>
              <p className="text-xs text-gray-400">
                {new Date(msg.timestamp?.toDate()).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

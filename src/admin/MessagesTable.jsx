import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

export default function MessagesTable() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (searchTerm) {
      setIsSearching(true);
      const timeout = setTimeout(() => setIsSearching(false), 800);
      return () => clearTimeout(timeout); // clear on retype
    }
  }, [searchTerm]);

  const fetchMessages = async () => {
    const querySnapshot = await getDocs(collection(db, "messages"));
    const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setMessages(data);
    setLoading(false);
  };

  const deleteMessage = async (id) => {
    await deleteDoc(doc(db, "messages", id));
    setMessages(messages.filter(msg => msg.id !== id));
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  if (loading) return <p className="p-6">Loading messages...</p>;

  return (
    <div className="h-screen overflow-auto p-6 bg-white">
      <div className="flex items-center justify-between mb-4">
      <h2 className="text-2xl font-bold mb-4">Messages</h2>
      <input
      type="text"
      placeholder="Search Messages..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className={`border rounded px-3 py-1 text-sm transition-all duration-300 ease-in-out focus:outline-none focus:ring-1 focus:ring-black focus:border-black ${
        isSearching ? 'scale-105 shadow-md' : ''
      }`}       
      />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full table-auto border border-gray-300">
          <thead className="bg-[#f5ebe0]">
            <tr>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Message</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {messages.map(msg => (
              <tr key={msg.id} className="text-sm">
                <td className="p-2 border">{msg.name}</td>
                <td className="p-2 border">{msg.email}</td>
                <td className="p-2 border">{msg.message}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => deleteMessage(msg.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {messages.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-4">No messages yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

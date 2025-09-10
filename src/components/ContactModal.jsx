import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { FaSpinner } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ContactModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await addDoc(collection(db, "messages"), {
        name,
        email,
        message,
        createdAt: serverTimestamp(),
      });

      // ✅ Reset form and close modal after a short delay
      setTimeout(() => {
        setName("");
        setEmail("");
        setMessage("");
        onClose();
      }, 1500);
    } catch (error) {
      alert("Error sending message.");
      console.error("Firebase error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
      <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0}}
      transition={{ duration: 0.3 }}
      className="bg-white w-full max-w-md p-6 rounded shadow relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-600 text-2xl hover:text-red-500"
        >
          &times;
        </button>

        <h2 className="text-xl font-semibold text-[#d99382] mb-4">
          Contact Us
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded px-3 py-2 text-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded px-3 py-2 text-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your Message"
            className="w-full border rounded px-3 py-2 text-black"
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex items-center justify-center bg-[#d99382] text-white py-2 rounded hover:bg-[#c77a6e] transition ${
              isLoading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? (
              <>
                <FaSpinner className="animate-spin mr-2" /> Sending...
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

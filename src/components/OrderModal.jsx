import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import Lottie from "lottie-react";
import successAnimation from "../assets/success.json"; // ✅ Your Lottie file
import { motion } from "framer-motion";

export default function OrderModal({ isOpen, onClose, product }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!isOpen || !product) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const orderData = {
  image: product.image,
  name: product.name,
  price: product.price,
  timestamp: new Date().toISOString()
  };
  localStorage.setItem("recentOrder", JSON.stringify(orderData));


    try {
      const orderRef = await addDoc(collection(db, "orders"), {
        productName: product.name,
        productPrice: product.price,
        fullName,
        phone,
        address,
        createdAt: serverTimestamp(),
      });

      localStorage.setItem("recentOrderId", orderRef.id); // ✅ Store order ID
      setShowSuccess(true);
      setIsLoading(false); // Move this up so button updates immediately

      setTimeout(() => {
      setShowSuccess(false);
      onClose();
      }, 2000);

      // Reset form after success
      setFullName("");
      setPhone("");
      setAddress("");

    } catch (error) {
      alert("Error submitting order.");
      console.error("Order error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const message = `Hello, I would like to order:\n\nProduct: ${product.name}\nPrice: ₦${product.price}\nName: ${fullName}\nPhone: ${phone}\nAddress: ${address}`;
    const whatsappUrl = `https://wa.me/2349138455814?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white w-full max-w-md p-6 rounded shadow-lg relative">

        <button onClick={onClose} className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl">&times;</button>

        {showSuccess ? (
          <div className="text-center">
            <Lottie animationData={successAnimation} loop={false} className="w-32 mx-auto" />
            <p className="text-green-600 mt-4 text-lg font-medium">Order Placed Successfully!</p>
            <button
              className="mt-6 bg-[#d99382] text-white px-4 py-2 rounded hover:bg-[#c77a6e]"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-4 text-[#d99382]">Order Product</h2>
            <img src={product.image} loading="lazy" alt={product.name} className="w-full h-48 object-cover rounded mb-4" />
            <h3 className="text-lg font-bold mb-2">{product.name}</h3>
            <p className="text-[#d99382] font-semibold mb-4">₦{product.price}</p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              />
              <textarea
                placeholder="Delivery Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border rounded px-3 py-2"
                rows="3"
                required
              ></textarea>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition w-1/2"
                >
                  WhatsApp
                </button>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`bg-[#d99382] text-white px-4 py-2 rounded w-1/2 transition ${
                  isLoading ? "opacity-60 cursor-not-allowed" : "hover:bg-[#c77a6e]"
                 }`}
>
                {isLoading ? "Submitting..." : showSuccess ? "Success!" : "Submit Order"}
                </button>

              </div>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
}

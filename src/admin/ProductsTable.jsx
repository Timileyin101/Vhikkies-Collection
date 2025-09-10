// admin/ProductsTable.jsx
import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { motion } from "framer-motion";

export default function ProductsTable() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);


  useEffect(() => {
  if (searchTerm) {
    setIsSearching(true);
    const timeout = setTimeout(() => setIsSearching(false), 800);
    return () => clearTimeout(timeout); // clear on retype
  }
  }, [searchTerm]);


  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, "products"));
    const items = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setProducts(items);
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this product?");
    if (!confirm) return;
    try {
      await deleteDoc(doc(db, "products", id));
      fetchProducts();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const handleEdit = (product) => {
    setEditProduct(product);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateDoc(doc(db, "products", editProduct.id), {
        name: editProduct.name,
        price: editProduct.price,
        category: editProduct.category,
        gender: editProduct.gender,
      });
      setEditProduct(null);
      fetchProducts();
    } catch (error) {
      console.error("Edit failed:", error);
    }
  };

  return (
    <div className="p-4 overflow-x-auto w-full h-screen bg-white">
      <div className="flex items-center justify-between mb-4">
      <h2 className="text-2xl font-bold text-[#d99382]">Uploaded Products</h2>
          <input
      type="text"
      placeholder="Search products..."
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
            <th className="px-3 py-2">Image</th>
            <th className="px-3 py-2">Name</th>
            <th className="px-3 py-2">Price</th>
            <th className="px-3 py-2">Category</th>
            <th className="px-3 py-2">Gender</th>
            <th className="px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
         {products
        .filter((item) => {
        const term = searchTerm.toLowerCase();
        return (
        item.name?.toLowerCase().includes(term) ||
        item.category?.toLowerCase().includes(term) ||
        item.gender?.toLowerCase().includes(term) ||
        item.price?.toString().includes(term)
      );
      })
      .map((item) => (
            <tr key={item.id} className="border-t">
              <td className="px-3 py-2">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-16 h-16 object-cover rounded"
                />
              </td>
              <td className="px-3 py-2">{item.name}</td>
              <td className="px-3 py-2">₦{item.price}</td>
              <td className="px-3 py-2">{item.category}</td>
              <td className="px-3 py-2">{item.gender}</td>
              <td className="px-3 py-2 flex gap-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-blue-500 pt-5 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 pt-5 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

       {products.length > 0 &&
          products.filter((item) => {
            const term = searchTerm.toLowerCase();
            return (
              item.name?.toLowerCase().includes(term) ||
              item.category?.toLowerCase().includes(term) ||
              item.gender?.toLowerCase().includes(term) ||
              item.price?.toString().includes(term)
            );
       }).length === 0 && (
            <tr>
              <td colSpan="6" className="text-center py-10 text-gray-500">
                No products match your search.
              </td>
            </tr>
        )}

        {products.length === 0 && (
          <tr>
            <td colSpan="6" className="text-center py-10 text-gray-500">
              📦 No products have been uploaded yet.
            </td>
          </tr>
        )}

        </tbody>
      </table>

      {/* EDIT MODAL */}
      {editProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow w-full max-w-md">
            <h2 className="text-xl font-semibold text-[#d99382] mb-4">Edit Product</h2>
            <form onSubmit={handleEditSubmit} className="space-y-3">
              <input
                type="text"
                value={editProduct.name}
                onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                required
              />
              <input
                type="number"
                value={editProduct.price}
                onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                required
              />
              <input
                type="text"
                value={editProduct.category}
                onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}
                className="w-full border px-3 py-2 rounded"
                required
              />
              <select
                value={editProduct.gender}
                onChange={(e) => setEditProduct({ ...editProduct, gender: e.target.value })}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Unisex">Unisex</option>
              </select>

              <div className="flex justify-between mt-4">
                <button
                  type="submit"
                  className="bg-[#d99382] text-white px-4 py-2 rounded hover:bg-[#c77a6e]"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditProduct(null)}
                  className="border px-4 py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

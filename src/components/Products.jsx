import { useState, useEffect, useMemo } from "react";
import OrderModal from './OrderModal';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import SlideFadeInSection from "./SlideFadeInSection";
import React from "react";

export default function Products({ selectedCategory, setSelectedCategory }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGender, setSelectedGender] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const PRODUCTS_PER_PAGE = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      const snapshot = await getDocs(collection(db, "products"));
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProducts(items);
    };
    fetchProducts();
  }, []);

  const handleOrderClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setIsModalOpen(false);
  };

  // ✅ Memoize filtering logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        !selectedCategory ||
        selectedCategory === "All" ||
        product.category?.toLowerCase() === selectedCategory.toLowerCase();

      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesGender =
        !selectedGender || selectedGender === "All" || product.gender === selectedGender;

      return matchesCategory && matchesSearch && matchesGender;
    });
  }, [products, selectedCategory, searchTerm, selectedGender]);

  // ✅ Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const optimizeImage = (url) => {
    if (!url.includes("cloudinary")) return url;
    return url.replace("/upload/", "/upload/w_500,f_auto,q_auto/");
  };

  return (
    <SlideFadeInSection id="products" className="py-12 px-4 bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center text-[#d99382]">Our Products</h2>

      {/* Search + Filter */}
      <div className="flex justify-center items-center gap-4 mb-8 flex-wrap">
        <input
          type="text"
          placeholder="Search products..."
          className="border px-4 py-2 rounded w-full max-w-md"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // Reset page on new search
          }}
        />

        <select
          value={selectedGender}
          onChange={(e) => {
            setSelectedGender(e.target.value);
            setCurrentPage(1); // Reset page on new filter
          }}
          className="border rounded px-3 py-2 bg-white text-sm"
        >
          <option value="All">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Unisex">Unisex</option>
        </select>

        <button
          onClick={() => {
            setSearchTerm("");
            setSelectedCategory("All");
            setSelectedGender("All");
            setCurrentPage(1);
          }}
          className="text-sm text-[#d99382] border border-[#d99382] px-3 py-2 rounded hover:bg-[#d99382] hover:text-white transition"
        >
          Clear
        </button>
      </div>

      {/* Product Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {paginatedProducts.length > 0 ? (
          paginatedProducts.map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded shadow hover:shadow-lg hover:scale-105 transition duration-300"
            >
              <img
                src={optimizeImage(product.image)}
                alt={product.name}
                loading="lazy"
                className="w-full h-48 object-cover rounded mb-4"
              />
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-600">{product.category}</p>
              <p className="text-[#d99382] font-bold">₦{product.price}</p>
              <button
                onClick={() => handleOrderClick(product)}
                className="mt-4 bg-[#d99382] text-white px-4 py-2 rounded hover:bg-[#c77a6e] transition w-full"
              >
                Order Now
              </button>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No products found.</p>
        )}
      </section>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="text-center mt-8 flex justify-center gap-4 flex-wrap">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              className={`px-3 py-1 rounded ${
                pageNum === currentPage
                  ? "bg-[#d99382] text-white"
                  : "border border-[#d99382] text-[#d99382] hover:bg-[#f8e1db]"
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>
      )}

      {/* Modal */}
      <OrderModal isOpen={isModalOpen} onClose={closeModal} product={selectedProduct} />
    </SlideFadeInSection>
  );
}

import React, { useState, lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import OrderModal from "./components/OrderModal";

// 🔁 Lazy-loaded components
const Hero = lazy(() => import("./components/Hero"));
const Categories = lazy(() => import("./components/Categories"));
const Products = lazy(() => import("./components/Products"));
const AboutUs = lazy(() => import("./components/AboutUs"));
const SignIn = lazy(() => import("./admin/SignIn"));
const AdminLayout = lazy(() => import("./admin/AdminLayout"));
const UploadProduct = lazy(() => import("./admin/UploadProduct"));
const ProductsTable = lazy(() => import("./admin/ProductsTable"));
const OrdersTable = lazy(() => import("./admin/OrdersTable"));
const MessagesTable = lazy(() => import("./admin/MessagesTable"));
const DashboardHome = lazy(() => import("./admin/DashboardHome"));

function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  onAuthStateChanged(auth, (u) => {
    setUser(u);
    setChecking(false);
  });

  if (checking) return null;
  return user ? children : <Navigate to="/admin/signin" />;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedGender, setSelectedGender] = useState("");
  const location = useLocation();

  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="bg-[#f5ebe0] min-h-screen">
      {!isAdminRoute && <Navbar />}

      <Suspense fallback={<div className="text-center p-8">Loading...</div>}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Categories setSelectedCategory={setSelectedCategory} />
                <Products
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  selectedGender={selectedGender}
                  setSelectedGender={setSelectedGender}
                  openModal={openModal}
                />
              </>
            }
          />
          <Route path="/about" element={<AboutUs />} />
          <Route
            path="/shop"
            element={
              <Products
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedGender={selectedGender}
                setSelectedGender={setSelectedGender}
                openModal={openModal}
              />
            }
          />
          <Route path="/admin/signin" element={<SignIn />} />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="orders" element={<OrdersTable />} />
            <Route path="messages" element={<MessagesTable />} />
            <Route path="upload" element={<UploadProduct />} />
            <Route path="products" element={<ProductsTable />} />
          </Route>
        </Routes>
      </Suspense>

      <OrderModal isOpen={isModalOpen} onClose={closeModal} product={selectedProduct} />

      {!isAdminRoute && (
        <Suspense fallback={<div className="text-center p-8">Loading...</div>}>
          <>
            <AboutUs />
            <Footer />
          </>
        </Suspense>
      )}
    </div>
  );
}

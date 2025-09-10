import React, { useState } from "react";
import { db } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import axios from "axios";

export default function UploadProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Accessories");
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [gender, setGender ] = useState("");

  const CLOUD_NAME = "dp8y6tk0j"; // ⬅️ Replace with your Cloudinary cloud name
  const UPLOAD_PRESET = "Vhikkie's Collections Upload"; // ⬅️ Your unsigned preset
  const FOLDER_NAME = "Vhikkie's Products"; // ⬅️ Your desired Cloudinary folder

  const handleImageUpload = async (imageFile) => {
    const formData = new FormData();
    formData.append("file", imageFile);
    formData.append("upload_preset", UPLOAD_PRESET);
    formData.append("folder", FOLDER_NAME);

    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      formData
    );

    return response.data.secure_url; // Cloudinary image URL
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let imageUrl = "";
      if (image) {
        imageUrl = await handleImageUpload(image);
      }

      await addDoc(collection(db, "products"), {
        name,
        price,
        category,
        gender,
        image: imageUrl,
        createdAt: serverTimestamp(),
      });

      alert("Product uploaded successfully!");
      setName("");
      setPrice("");
      setCategory("Accessories");
      setImage(null);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload product");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 ml-2 mt-4 max-w-xl mx-auto bg-white rounded shadow mt-12">
      <h2 className="text-2xl font-bold text-[#d99382] mb-4">Upload Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="number"
          placeholder="Price (₦)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
        className="w-full border px-3 py-2 rounded"
      >
        <option value="">Select Category</option>
        <option value="Shoes">Shoes</option>
        <option value="Bags">Bags</option>
        <option value="Wrist Watch">Wrist Watch</option>
        <option value="Accessories">Accessories</option>
        </select>


        <div className="mb-4">
        <select
         value={gender}
         onChange={(e) => setGender(e.target.value)}
         className="w-full border rounded px-3 py-2"
          required
          >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Unisex">Unisex</option>
        </select>
      </div>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
          className="w-full border px-3 py-2 rounded"
        />

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-[#d99382] text-white py-2 rounded ${
            isLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-[#c77a6e]"
          }`}
        >
          {isLoading ? "Uploading..." : "Upload Product"}
        </button>
      </form>
    </div>
  );
}

import bagIcon from "../assets/categories/bags.png";
import shoeIcon from "../assets/categories/shoes.png";
import clothIcon from "../assets/categories/clothes.png";
import wristWatchIcon from "../assets/categories/wristwatch.png";
import React from "react";

// Categories data
const categories = [
  { name: "Bags", image: bagIcon },
  { name: "Shoes", image: shoeIcon },
  { name: "Clothes", image: clothIcon },
  { name: "Wrist Watch", image: wristWatchIcon },
];

// Accept setSelectedCategory as prop
const Categories = ({ setSelectedCategory }) => {
  // Handle category click
  const handleClick = (category) => {
    setSelectedCategory(category);
    const productSection = document.getElementById("products");
    if (productSection) {
      productSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="categories"
      className="bg-white py-20 px-6 md:px-16 text-center"
    >
      <h2 className="text-3xl md:text-4xl font-semibold text-[#3e3e3e] mb-10">
        Shop by Category
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {categories.map((cat, index) => (
          <div
            key={index}
            onClick={() => handleClick(cat.name)} // added
            className="group bg-[#fef4f2] rounded-lg p-6 shadow-sm hover:shadow-md transition hover:scale-105 cursor-pointer"
          >
            <img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
              className="w-20 h-20 mx-auto mb-2  object-contain"
            />
            <p className="text-[#3e3e3e] text-lg font-medium group-hover:text-[#d99382] transition">
              {cat.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;

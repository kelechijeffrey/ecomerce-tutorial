import React, { useState } from "react";
import Navbar from "../component/layout/Navbar";
import Card from "../component/layout/Card";
import Button from "../component/ui/special-button";

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const cardItems = [
    {
      id: 1,
      title: "Classic Shorts",
      img: "/img/short.png",
      alt: "Classic shorts",
      price: "$25",
      category: "Bottoms",
    },
    {
      id: 2,
      title: "Cozy Sweatshirt",
      img: "/img/sweatshirt.png",
      alt: "Cozy sweatshirt",
      price: "$40",
      category: "Tops",
    },
    {
      id: 3,
      title: "Denim Jacket",
      img: "/img/polo.png",
      alt: "Denim jacket",
      price: "$55",
      category: "Summer Wear",
    },
    {
      id: 4,
      title: "Casual Hoodie",
      img: "/img/hoodie.png",
      alt: "Casual hoodie",
      price: "$45",
      category: "Tops",
    },
    {
      id: 5,
      title: "Vintage Tee",
      img: "/img/sweatshirt.png",
      alt: "Vintage tee",
      price: "$30",
      category: "Tops",
    },
    {
      id: 6,
      title: "Summer Shorts",
      img: "/img/short.png",
      alt: "Summer shorts",
      price: "$28",
      category: "Bottoms",
    },
    {
      id: 7,
      title: "Street Jacket",
      img: "/img/short.png",
      alt: "Street jacket",
      price: "$60",
      category: "Summer Wear",
    },
    {
      id: 8,
      title: "Crewneck Sweatshirt",
      img: "/img/sweatshirt.png",
      alt: "Crewneck sweatshirt",
      price: "$42",
      category: "Tops",
    },
    {
      id: 9,
      title: "Urban Shorts",
      img: "/img/short.png",
      alt: "Urban shorts",
      price: "$27",
      category: "Bottoms",
    },
  ];

  // 🟣 Category options
  const categories = ["All", "Tops", "Bottoms", "Summer Wear"];

  // 🟠 Filter cards based on activeCategory
  const filteredCards =
    activeCategory === "All"
      ? cardItems
      : cardItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      <Navbar />

      {/* Header Section */}
      <div className="relative px-6 md:px-12 py-12 bg-white text-neutral-900">
        <h2 className="text-5xl md:text-7xl font-semibold mb-4">Shop</h2>
        <p className="max-w-md text-lg font-medium">
          Explore Fossil's premium lifestyle clothing catalog, featuring
          high-end casual wear for the modern individual.
        </p>
      </div>

      {/* 🏷️ Category Tabs */}
      <div className="flex justify-end px-6 md:px-12 mt-4">
        {categories.map((category) => (
          <Button
            title={category}
            key={category}
            onClick={() => setActiveCategory(category)}
            containerClass={`px-6 py-2 rounded-full border transition-all !text-2xl duration-300 ${
              activeCategory === category
                ? " text-black! font-semibold!"
                : " text-neutral-400 "
            }`}
          />
        ))}
      </div>

      {/* 🧩 Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 md:px-12 pb-12">
        {filteredCards.map((item) => (
          <Card
            key={item.id}
            img={item.img}
            alt={item.alt}
            title={item.title}
            price={item.price}
            
          />
        ))}
      </div>
    </div>
  );
};

export default Shop;

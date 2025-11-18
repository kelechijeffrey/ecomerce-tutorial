import React from "react";
import { FaSearch } from "react-icons/fa";
import { Link, Route } from "react-router-dom";
 

const Navbar = () => {
  const navItems = [
    { item: "shop", link: "/shop" },
    { item: "brand", link: "/brand" },
    { item: "journal", link: "/journal" },
    { item: "contact", link: "/contact" },
  ];

  const addToCart = (item) => {
    console.log("🛒 Item added to cart:", item);
  };


  return (
    <nav className="relative w-full px-4 md:px-8 py-2 md:py-4 bg-white text-neutral-900">
      <div className="flex justify-between items-center">
        <div className="flex items-center  space-x-3">
          {navItems.map(({ item, link }) => (
            <Link
              to={link}
              className="group relative flex flex-col text-sm overflow-hidden"
            >
              {item}
              <div className="absolute left-0 bottom-0 h-px w-full bg-black transform -translate-x-full transition-transform ease-in-out duration-300 group-hover:translate-x-0" />
            </Link>
          ))}
        </div>

        <h1 className="text-3xl">Jeff.</h1>

        <div className="flex items-center space-x-3">
          <div>
            <img
              src="/img/search.svg"
              className="size-6 cursor-pointer hover:scale-110 active:scale-100 transition-all duration-300 ease-in-out   "
              alt=""
            />
          </div>
          <a href="" className="group text-sm relative overflow-hidden">
            Account
            <span className="absolute left-0 bottom-0 h-px w-full bg-black transform -translate-x-full transition-transform ease-in-out duration-300 group-hover:translate-x-0" />
          </a>
          <img className="size-4 cursor-pointer hover:scale-90 active:scale-100 transition-all duration-200 ease-in-out" src="/img/naija.jpg" alt="nigerian flag" />
          <div>
            <button className="text-sm" onClick={addToCart}>
              Cart(0)
            </button>
          </div>
        </div>
      </div>
    </nav>
    
    
  );
};

export default Navbar;

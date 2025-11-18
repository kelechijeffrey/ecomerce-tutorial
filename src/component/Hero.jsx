import React, { useEffect, useState } from "react";
import Button from "./ui/special-button";
import { Link } from "react-router-dom";
import Spotify from "./ui/Spotify";

const Hero = () => {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const mockData = {
      dateTime: "2025-11-07T12:45:32",
      timeZone: "London",
    };

    setTimeout(() => {
      console.log("✅ Using mock time data:", mockData);
      setTime(mockData);
    }, 500);
  }, []);

  if (!time) return <p className="text-white text-center">Loading...</p>;

  const menuItems = [
    { title: "Shop", path: "/shop" },
    { title: "Accessories", path: "/accessories" },
    { title: "Brand", path: "/brand" },
    { title: "Journal", path: "/journal" },
    { title: "Contact", path: "/contact" },
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        src="/videos/hero-vid.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover z-10"
      />

      <nav className="relative flex flex-col justify-center items-center h-96 z-50 my-36 text-center text-white">
        <h1 className="uppercase tracking-[3px] text-3xl md:text-5xl mb-8">
          Jeff.
        </h1>
        <ul className="max-w-2xl mx-auto">
          {menuItems.map(({ title, path }) => (
            <li key={path} className="mb-2">
              <Link to={path}>
                <Button title={title} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute z-50 flex items-center justify-center bottom-0 py-4 text-white w-full text-center">
        <h2 className="font-heading mr-2">{time.timeZone}:</h2>
        <p className="text-xs">
          {new Date(time.dateTime).toLocaleString("en-GB", {
            timeStyle: "medium",
            hour12: false,
          })}
        </p>
      </div>
      <div className="absolute bottom-5 left-5 z-50">
        <Spotify />
      </div>
    </section>
  );
};

export default Hero;

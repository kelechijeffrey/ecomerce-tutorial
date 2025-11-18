import React from "react";
import Navbar from "../component/layout/Navbar";
import Journalcard from "../component/ui/Journal-card";
const Journal = () => {
  const items = [
    {
      title: "Crafting Performance",
      img: "/img/fineshyt.png",
      time: "05.04.2025",
    },
    {
      title: "Timeless Comfort: the Fossil way copy",
      img: "/img/colour.png",
      time: "06.03.2025",
    },
    {
      title: "The Value Quality: Investing in Timeless Fashion",
      img: "/img/forest.png",
      time: "07.03.2025",
    },
    {
      title: "Sustainable: kini",
      img: "/img/snow.png",
      time: "08.05.2025",
    },
    {
      title: "Fashion in Motion",
      img: "/img/omo.png",
      time: "09.02.2025",
    },
    {
      title: "Style keep you active",
      img: "/img/fit.png",
      time: "04.02.2025",
    },
  ];

  return (
    <div className="relative bg-white text-neutral-900 px-4">
      <Navbar />

      <h1 className="text-7xl font-semibold pt-20 pl-4">Journal</h1>
      <span className="font-semibold pl-4 block mb-8">(Featured)</span>

      {/* FIRST SECTION (3 Images – special grid) */}
      <div className="mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3">
          {/* Big item */}
          <div className="lg:col-span-2 lg:row-span-2">
            <Journalcard title={items[0].title} img={items[0].img} time={items[0].time} />
          </div>

          {/* Item 2 */}
          <div>
            <Journalcard title={items[1].title} img={items[1].img} time={items[1].time}/>
          </div>

          {/* Item 3 */}
          <div>
            <Journalcard title={items[2].title} img={items[2].img} time={items[2].time}/>
          </div>
        </div>
      </div>

      {/* SECOND SECTION (3×1 grid) */}
      <div className="">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.slice(3).map((item, index) => (
            <Journalcard key={index} title={item.title} img={item.img} time={item.time}/>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Journal;

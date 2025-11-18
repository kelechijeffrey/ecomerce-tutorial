import React from "react";
import Navbar from "../component/layout/Navbar";
const Brand = () => {
  return (

    <section className="w-full px-6 ">
      <div className="w-full">
        <Navbar/>
        {/* Top Section */}
        <div className="flex flex-col my-24 md:my-32 gap-10">
          <h1 className="text-4xl md:text-6xl text-black">Our Brand</h1>

          <div className="flex flex-col md:flex-row w-full justify-between gap-10">
            {/* Left Image */}
            <div className="md:flex-1">
              <img
                src="/img/brand.png"
                alt=""
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Right Text */}
            <div className="md:flex-1 flex flex-col justify-end text-black text-start max-w-xl">
              <p className="mb-4 text-sm">(Meet The Founder)</p>
              <p className="text-lg md:text-xl font-semibold tracking-wide leading-relaxed">
                From the streets of New York City to the world stage, a passion
                for fashion sparked a movement. What began as a hobby – crafting
                unique garments for fun – evolved into a global brand, iconic
                for its retro flair and timeless style. Today, our watches and
                accessories are worn by style enthusiasts everywhere.
              </p>
            </div>
          </div>
        </div>

        {/* Middle Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl max-w-xl font-bold text-black mx-auto text-center my-28 md:my-40 leading-none">
          (Based) New York
        </h1>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col lg:flex-row gap-6 w-full text-black mt-20 mb-40">
        {/* Text Column */}
        <div className=" max-w-[400px] flex flex-col text-start">
          <h1 className="md:text-xl font-semibold mb-6">
            Sustainable Style: We Source Only the Finest Organic Cotton and
            Wool.
          </h1>

          <div className="flex flex-col md:flex-row justify-between gap-3 text-sm">
            <p className="leading-relaxed">
              At Fossil, we believe fashion and nature go hand-in-hand. That's
              why we source only organic cotton and materials, reducing our
              environmental footprint.
            </p>
            <p className="leading-relaxed">
              Fossil is committed to sustainable practices. From seed to stitch,
              we're minimizing our ecological footprint with 100% organic
              materials.
            </p>
          </div>
        </div>

        {/* Bottom Images */}
        <div className=" w-full flex items-start gap-2">
          {/* Larger Middle Image */}
          <div className=" w-[70%] min-w-0">
            <img
              src="/img/cave.png"
              alt=""
              className="w-full h-auto object-cover "
            />
            <p>(Sourced from Ireland)</p>
          </div>

          {/* Right Smaller Image */}
          <div className="w-[30%] min-w-0">
            <img
              src="/img/cotton.png"
              alt=""
              className="w-full h-auto object-cover "
            />
            (Pima Cotton)
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brand;

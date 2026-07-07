import React from "react";
import Herosection from '../assets/Herosection.png'
const HeroHome = () => {
  return (
    <section className="bg-gradient-to-r from-blue-100 to-blue-50 min-h-[80vh] flex items-center px-20">

      {/* Left */}
      <div className="w-1/2 space-y-8">

        <h1 className="text-6xl font-extrabold leading-tight text-blue-950">
          Find Government Schemes
          <br />
          Made Simple
        </h1>

        <p className="text-xl text-gray-600 leading-8">
          Search government schemes according to your category,
          check your eligibility and understand required
          documents in one place.
        </p>

        <div className="flex gap-6">

          <button className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition duration-300 shadow-lg">
            Explore Schemes
          </button>

          <button className="border-2 border-blue-700 text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 hover:text-white transition duration-300">
            Check Eligibility
          </button>

        </div>

      </div>

      {/* Right */}

      <div className="w-1/2 flex justify-center">

        <img
          src={Herosection}
          alt="Government Scheme"
          className="w-[420px]"
        />

      </div>

    </section>
  );
};

export default HeroHome;
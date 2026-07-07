import React from "react";

const Popularsch = ({ heading, category, detail }) => {
  return (
    <div className="w-80 bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      <h2 className="text-2xl font-bold text-blue-900 mb-4">
        {heading}
      </h2>

      <span className="inline-block bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
        {category}
      </span>

      <p className="text-gray-600 leading-7 mb-6">
        {detail}
      </p>

      <button className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
        Know More
      </button>

    </div>
  );
};

export default Popularsch;
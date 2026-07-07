import React from "react";

const Whyusecard = ({ heading, content }) => {
  return (
    <div className="bg-white w-80 h-60 rounded-xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-blue-700">

      <h2 className="text-2xl font-bold text-blue-900 mb-5">
        {heading}
      </h2>

      <p className="text-gray-600 leading-7">
        {content}
      </p>

    </div>
  );
};

export default Whyusecard;
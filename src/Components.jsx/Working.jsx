import React from "react";

const Working = ({ num, steps }) => {
  return (
    <div className="w-56 h-40 bg-white rounded-xl shadow-lg flex flex-col items-center justify-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      <div className="w-12 h-12 rounded-full bg-blue-700 text-white flex items-center justify-center text-xl font-bold mb-4">
        {num}
      </div>

      <h3 className="text-lg font-semibold text-blue-900 text-center">
        {steps}
      </h3>

    </div>
  );
};

export default Working;
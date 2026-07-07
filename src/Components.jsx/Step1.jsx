import React from "react";

const Step1 = ({ category, setCategory, setStep }) => {
  const handleNext = () => {
    if (category === "") {
      alert("Please select a category");
      return;
    }

    setStep(2);
  };

  return (
    <div>

      <h2 className="text-2xl font-bold mb-6">
        Select Category
      </h2>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full h-14 border border-gray-300 rounded-lg px-4 mb-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select Category</option>
        <option value="Women">Women</option>
        <option value="Student">Student</option>
        <option value="Farmer">Farmer</option>
      </select>

      <div className="flex justify-end">
        <button
          onClick={handleNext}
          className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition"
        >
          Next →
        </button>
      </div>

    </div>
  );
};

export default Step1;
import React from "react";

const Step2 = ({
  category,
  allSchemes,
  selectedScheme,
  setSelectedScheme,
  setStep,
}) => {

  const filteredSchemes = allSchemes.filter(
    (scheme) => scheme.category === category
  );

  const handleNext = () => {
    if (!selectedScheme) {
      alert("Please select a scheme");
      return;
    }

    setStep(3);
  };

  return (
    <div>

      <h2 className="text-2xl font-bold mb-6">
        Select Scheme
      </h2>

      <select
        value={selectedScheme}
        onChange={(e) => setSelectedScheme(Number(e.target.value))}
        className="w-full h-14 border border-gray-300 rounded-lg px-4 mb-8"
      >
        <option value="">Select Scheme</option>

        {filteredSchemes.map((scheme) => (
          <option key={scheme.id} value={scheme.id}>
            {scheme.name}
          </option>
        ))}
      </select>

      <div className="flex justify-between">

        <button
          onClick={() => setStep(1)}
          className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
        >
          ← Previous
        </button>

        <button
          onClick={handleNext}
          className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
        >
          Next →
        </button>

      </div>

    </div>
  );
};

export default Step2;
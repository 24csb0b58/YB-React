import React, { useEffect } from "react";

const Loading = ({ setStep }) => {

  useEffect(() => {

    const timer = setTimeout(() => {
      setStep(5);
    }, 2000);

    return () => clearTimeout(timer);

  }, [setStep]);

  return (
    <div className="text-center">

      <h2 className="text-2xl font-bold text-blue-700 mb-8">
        Checking Eligibility...
      </h2>

      <div className="w-16 h-16 border-8 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>

    </div>
  );
};

export default Loading;
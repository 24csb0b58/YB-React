import React from "react";

const Result = ({ eligible, scheme }) => {
  return (
    <div>

      {eligible ? (

        <>
          <h2 className="text-3xl font-bold text-green-600 mb-4">
             Congratulations!
          </h2>

          <p className="text-lg mb-8">
            You are eligible for this scheme.
          </p>
        </>

      ) : (

        <>
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Sorry
          </h2>

          <p className="text-lg mb-8">
            You are not eligible for this scheme.
          </p>
        </>

      )}

      <h3 className="text-2xl font-semibold mb-4">
        Required Documents
      </h3>

      <ul className="list-disc ml-6 space-y-2">

        {scheme.documents.map((doc, index) => (

          <li key={index}>
            {doc}
          </li>

        ))}

      </ul>

      <button
        className="mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
      >
        Apply Now
      </button>

    </div>
  );
};

export default Result;
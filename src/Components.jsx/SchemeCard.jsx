import React from "react";

const SchemeCard = ({ scheme }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-300">

      <h2 className="text-2xl font-bold text-blue-700">
        {scheme.name}
      </h2>

      <span className="inline-block mt-3 bg-green-600 text-white px-3 py-1 rounded-full text-sm">
        {scheme.category}
      </span>

      <div className="mt-5">

        <h3 className="font-semibold text-lg">
          Required Documents
        </h3>

        <ul className="list-disc ml-6 mt-2 text-gray-600">

          {scheme.documents.map((document, index) => (

            <li key={index}>
              {document}
            </li>

          ))}

        </ul>

      </div>

      <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition duration-300">

        Know More

      </button>

    </div>
  );
};

export default SchemeCard;

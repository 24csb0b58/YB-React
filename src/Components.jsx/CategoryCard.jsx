import React from "react";

const CategoryCard = ({ title, schemes }) => {

    return (

        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-300">

            <h2 className="text-2xl font-bold text-blue-700 mb-3">

                {title}

            </h2>

            <p className="text-gray-500 mb-4">

                {schemes.length} Active Schemes

            </p>

            <ul className="space-y-3">

                {schemes.map((scheme) => (

                    <li
                        key={scheme.id}
                        className="border-b pb-2 text-gray-700"
                    >

                        {scheme.name}

                    </li>

                ))}

            </ul>

        </div>

    );

};

export default CategoryCard;
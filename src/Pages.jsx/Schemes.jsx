import React, { useState } from 'react'
import Navbar from '../Components.jsx/Navbar'
import SearchBar from '../Components.jsx/SearchBar'
import { allSchemes } from '../Data.jsx/schemes';
import SchemeCard from '../Components.jsx/SchemeCard';
import CategoryCard from "../Components.jsx/CategoryCard";
import {
    womenSchemes,
    farmerSchemes,
    studentSchemes
} from "../Data.jsx/schemes";
import News from '../Components.jsx/News';
const Schemes = () => {

    const [search, setSearch] = useState("");

    const filteredSchemes = allSchemes.filter((scheme) =>
        scheme.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Navbar />

            <SearchBar
                search={search}
                setSearch={setSearch}
            />
            <div className="grid grid-cols-3 gap-8 p-10">

                <CategoryCard
                    title="Women"
                    schemes={womenSchemes}
                />

                <CategoryCard
                    title="Student"
                    schemes={studentSchemes}
                />

                <CategoryCard
                    title="Farmer"
                    schemes={farmerSchemes}
                />

            </div>

            
            {search !== "" && (

    <div className="p-6">

        {filteredSchemes.length > 0 ? (

            filteredSchemes.map((scheme) => (

                <div
                    key={scheme.id}
                    className="bg-green-100 border border-green-400 rounded-lg p-4 mb-4"
                >

                    <h2 className="text-xl font-semibold text-green-700">
                         {scheme.name}
                    </h2>

                    <p className="text-gray-700">
                        Category : {scheme.category}
                    </p>

                </div>

            ))

        ) : (

            <div className="bg-red-100 border border-red-400 rounded-lg p-4">

                <h2 className="text-red-700 font-semibold">

                     No Scheme Found

                </h2>

            </div>

        )}

    </div>

)}
   <News />
        </>
    );
};

export default Schemes;
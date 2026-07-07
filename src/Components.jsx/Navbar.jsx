import React from "react";

import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="w-full h-20 bg-white shadow-md flex justify-between items-center px-12 sticky top-0 z-50">

      {/* Logo */}
      <div>
        <Link to="/">

         <h2 className="text-3xl font-bold text-blue-700">
        YojanaBharat
    </h2>

</Link>
      </div>

      {/* Menu */}
      <ul className="flex items-center gap-10 text-blue-950 font-semibold text-lg">

    <li>
        <Link
            to="/"
            className="hover:text-blue-600 transition"
        >
            Home
        </Link>
    </li>

    <li>
        <Link
            to="/schemes"
            className="hover:text-blue-600 transition"
        >
            Schemes
        </Link>
    </li>

    <li>
        <Link
            to="/eligibility"
            className="hover:text-blue-600 transition"
        >
            Eligibility
        </Link>
    </li>

    <li>
        <Link
            to="/about"
            className="hover:text-blue-600 transition"
        >
            About
        </Link>
    </li>

</ul>
    </nav>
  );
};

export default Navbar;
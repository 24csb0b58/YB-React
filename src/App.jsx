import { Routes, Route } from "react-router-dom";

import Home from "./Pages.jsx/Home.jsx";
import Schemes from "./Pages.jsx/Schemes.jsx";
import Eligibility from "./Pages.jsx/Eligibility.jsx";
import About from "./Pages.jsx/About.jsx";


function App() {

    return (

        <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/schemes" element={<Schemes />} />

            <Route path="/eligibility" element={<Eligibility />} />

            <Route path="/about" element={<About />} />

        </Routes>

    );

}

export default App;
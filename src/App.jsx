import {BrowserRouter, Routes, Route } from "react-router-dom";



import Navbar from "./Components/Shared/Navbar";

import Footer from "./Components/Shared/Footer";

import Home from "./pages/Home";

import About from "./pages/About";



import ContactUs from "./pages/ContactUs";



export default function App() {

return (

<BrowserRouter>

    <Navbar />

    <Routes>

    <Route path="/" element={<Home />} />

    <Route path="/About" element={<About />} />

   

    <Route path="/ContactUs" element={<ContactUs />} />

    </Routes>

    <Footer />

</BrowserRouter>

);

}
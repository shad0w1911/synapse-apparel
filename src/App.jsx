import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomeView from "./pages/HomeView";
import AboutView from "./pages/AboutView";
import ServicesView from "./pages/ServicesView";
import ContactView from "./pages/ContactView";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-zinc-900 font-sans">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/about" element={<AboutView />} />
          <Route path="/architecture" element={<ServicesView />} />
          <Route path="/contact" element={<ContactView />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

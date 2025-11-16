// src/App.jsx (Single Page Version)
import React from "react";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import EnhancedVirtualMouse from "./pages/EnhancedVirtualMouse.jsx";
import Features from "./pages/Features.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

const App = () => {
  return (
    <div className="w-full min-h-screen bg-gray-950 overflow-x-hidden">

      {/* Navbar */}
      <Navbar />

      {/* ONE PAGE STACKED SECTIONS */}
      <main className="pt-20">

        <section id="home">
          <Home />
        </section>

        <section id="demo">
          <EnhancedVirtualMouse />
        </section>

        <section id="features">
          <Features />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="contact">
          <Contact />
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default App;

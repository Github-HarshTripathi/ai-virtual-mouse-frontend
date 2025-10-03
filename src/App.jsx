// File: src/App.jsx - FIXED VERSION
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import VirtualMouse from './pages/VirtualMouse';
import Features from './pages/Features';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <div className="App min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo" element={<VirtualMouse />} />
          <Route path="/virtual-mouse" element={<VirtualMouse />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* 404 fallback */}
          <Route path="*" element={<VirtualMouse />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

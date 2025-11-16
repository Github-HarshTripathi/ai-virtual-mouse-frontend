// src/components/Footer.jsx
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  const links = [
    { icon: <FaGithub />, href: "https://github.com" },
    { icon: <FaLinkedin />, href: "https://linkedin.com" },
    { icon: <FaTwitter />, href: "https://twitter.com" },
    { icon: <FaEnvelope />, href: "mailto:contact@aircursor.ai" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Brand */}
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              AirCursor
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              AI-Powered Gesture & Voice Control
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-6 text-2xl">
            {links.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition-colors"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-6"></div>

        {/* Bottom Text */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {year} AirCursor. All Rights Reserved.</p>

          <p className="mt-2 md:mt-0 flex items-center space-x-1">
            <span>Built with</span>
            <FaHeart className="text-pink-500 animate-pulse" />
            <span>AI Productivity</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

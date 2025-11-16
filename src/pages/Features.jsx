// src/pages/Features.jsx
import React from "react";
import {
  FaHandPaper,
  FaArrowsAlt,
  FaVolumeUp,
  FaMicrophone,
  FaLaptop,
  FaRobot,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaHandPaper className="text-6xl text-pink-500 mb-4" />,
    title: "Advanced Gesture Recognition",
    description:
      "21-point hand tracking with highly accurate gesture detection using MediaPipe.",
  },
  {
    id: 2,
    icon: <FaArrowsAlt className="text-6xl text-pink-500 mb-4" />,
    title: "Drag & Drop Support",
    description:
      "Easily drag files, windows, or UI elements using intuitive pinch gestures.",
  },
  {
    id: 3,
    icon: <FaVolumeUp className="text-6xl text-pink-500 mb-4" />,
    title: "System Controls",
    description:
      "Control volume, brightness, and media playback with simple gestures.",
  },
  {
    id: 4,
    icon: <FaMicrophone className="text-6xl text-pink-500 mb-4" />,
    title: "Voice Assistant Integration",
    description:
      "AI-powered voice control for opening apps, managing system tasks, and more.",
  },
  {
    id: 5,
    icon: <FaLaptop className="text-6xl text-pink-500 mb-4" />,
    title: "Multi-Platform Support",
    description:
      "Works smoothly on Windows, macOS, and Linux with optimized performance.",
  },
  {
    id: 6,
    icon: <FaRobot className="text-6xl text-pink-500 mb-4" />,
    title: "AI-Powered Precision",
    description:
      "Adaptive ML models ensure accuracy across different lighting environments.",
  },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          Advanced Features
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Experience next-gen gesture and voice interaction powered by AI and
          computer vision.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {features.map(({ id, icon, title, description }) => (
          <div
            key={id}
            className="p-10 bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-gray-750 border border-gray-700/50"
          >
            <div className="flex justify-center">{icon}</div>
            <h3 className="text-2xl font-bold mb-3 mt-3 text-center">{title}</h3>
            <p className="text-gray-300 text-center leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

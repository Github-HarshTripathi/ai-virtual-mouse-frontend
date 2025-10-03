// File: src/pages/Features.jsx (Fixed)
import React from 'react';
import { 
  FaHandPaper, 
  FaLaptop, 
  FaRobot, 
  FaVolumeUp, 
  FaSun, 
  FaMicrophone, 
  FaArrowsAlt 
} from 'react-icons/fa';

const features = [
  {
    id: 1,
    icon: <FaHandPaper className="text-6xl text-pink-500 mb-4" />,
    title: "Advanced Gesture Recognition",
    description: "Precise hand tracking with 21 landmark points using MediaPipe. Supports multiple gestures simultaneously."
  },
  {
    id: 2,
    icon: <FaArrowsAlt className="text-6xl text-pink-500 mb-4" />, // Changed from FaDrag to FaArrowsAlt
    title: "Drag & Drop Functionality",
    description: "Intuitive drag and drop operations using pinch and hold gestures for seamless file management."
  },
  {
    id: 3,
    icon: <FaVolumeUp className="text-6xl text-pink-500 mb-4" />,
    title: "System Controls",
    description: "Control volume, brightness, and media playback with simple hand gestures without touching hardware."
  },
  {
    id: 4,
    icon: <FaMicrophone className="text-6xl text-pink-500 mb-4" />,
    title: "Voice Assistant Integration",
    description: "AI-powered voice commands for hands-free computer control and smart task automation."
  },
  {
    id: 5,
    icon: <FaLaptop className="text-6xl text-pink-500 mb-4" />,
    title: "Multi-Platform Support",
    description: "Works seamlessly across Windows, macOS, and Linux with optimized performance for each OS."
  },
  {
    id: 6,
    icon: <FaRobot className="text-6xl text-pink-500 mb-4" />,
    title: "AI-Powered Precision",
    description: "Advanced machine learning models ensure accurate gesture recognition in various lighting conditions."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-16 px-6 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          Advanced Features
        </h2>
        <p className="text-xl max-w-3xl mx-auto text-gray-300">
          Revolutionize your computer interaction with cutting-edge AI technology and intuitive controls
        </p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map(({id, icon, title, description}) => (
          <div key={id} className="p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gray-800 hover:bg-gray-750 transform hover:-translate-y-2">
            <div className="flex justify-center">{icon}</div>
            <h3 className="text-2xl font-semibold mb-4 text-center">{title}</h3>
            <p className="text-gray-300 text-center leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
// File: src/pages/Features.jsx - IMPROVED
import React from 'react';
import { 
  FaHandPaper, 
  FaLaptop, 
  FaRobot, 
  FaVolumeUp, 
  FaMicrophone, 
  FaArrowsAlt,
  FaShieldAlt,
  FaAccessibleIcon,
  FaBolt
} from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      id: 1,
      icon: <FaHandPaper className="text-4xl mb-4" />,
      title: "Advanced Gesture Recognition",
      description: "Precise hand tracking with 21 landmark points using MediaPipe. Supports multiple gestures simultaneously with 99% accuracy.",
      color: "from-pink-500 to-rose-500"
    },
    {
      id: 2,
      icon: <FaArrowsAlt className="text-4xl mb-4" />,
      title: "Drag & Drop Functionality",
      description: "Intuitive drag and drop operations using pinch and hold gestures for seamless file management and window control.",
      color: "from-purple-500 to-indigo-500"
    },
    {
      id: 3,
      icon: <FaVolumeUp className="text-4xl mb-4" />,
      title: "System Controls",
      description: "Control volume, brightness, and media playback with simple hand gestures without touching hardware.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 4,
      icon: <FaMicrophone className="text-4xl mb-4" />,
      title: "Voice Assistant Integration",
      description: "AI-powered voice commands for hands-free computer control and smart task automation with natural language processing.",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 5,
      icon: <FaLaptop className="text-4xl mb-4" />,
      title: "Multi-Platform Support",
      description: "Works seamlessly across Windows, macOS, and Linux with optimized performance for each operating system.",
      color: "from-orange-500 to-amber-500"
    },
    {
      id: 6,
      icon: <FaRobot className="text-4xl mb-4" />,
      title: "AI-Powered Precision",
      description: "Advanced machine learning models ensure accurate gesture recognition in various lighting conditions and environments.",
      color: "from-red-500 to-pink-500"
    },
    {
      id: 7,
      icon: <FaShieldAlt className="text-4xl mb-4" />,
      title: "Privacy First",
      description: "All processing happens locally on your device. No data is sent to external servers - your privacy is guaranteed.",
      color: "from-teal-500 to-green-500"
    },
    {
      id: 8,
      icon: <FaAccessibleIcon className="text-4xl mb-4" />,
      title: "Accessibility Focused",
      description: "Designed with accessibility in mind. Perfect for users with mobility challenges or those seeking touchless interaction.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      id: 9,
      icon: <FaBolt className="text-4xl mb-4" />,
      title: "High Performance",
      description: "Optimized algorithms deliver 60 FPS performance with minimal latency for real-time gesture recognition.",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Advanced Features
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Revolutionize your computer interaction with cutting-edge AI technology and intuitive controls
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({id, icon, title, description, color}) => (
              <div 
                key={id}
                className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-700/50 transition-all duration-500 border border-gray-700 hover:border-pink-500/30 hover:transform hover:-translate-y-2"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${color} mb-6 group-hover:scale-110 transition-transform duration-300 text-white`}>
                  {icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
                <p className="text-gray-300 leading-relaxed">{description}</p>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
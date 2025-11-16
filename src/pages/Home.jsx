// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHandPointer, 
  FaMicrophone, 
  FaMagic, 
  FaRocket, 
  FaStar,
  FaShieldAlt,
  FaAccessibleIcon,
  FaMobileAlt
} from 'react-icons/fa';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: FaHandPointer,
      title: "Gesture Control",
      description: "Move cursor, click, scroll, drag & drop using hand gestures with millimeter precision.",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: FaMicrophone,
      title: "Voice Commands",
      description: "Control apps and system functions using smart AI-powered voice commands.",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: FaMagic,
      title: "AI Powered",
      description: "Adaptive ML algorithms that improve gesture accuracy over time automatically.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: FaShieldAlt,
      title: "Privacy First",
      description: "All processing is done offline on your device — zero cloud dependency.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: FaAccessibleIcon,
      title: "Accessibility",
      description: "Designed for everyone — especially users who need touchless interaction.",
      color: "from-orange-500 to-amber-500"
    },
    {
      icon: FaMobileAlt,
      title: "Multi-Platform",
      description: "Works seamlessly on Windows, macOS, and Linux with a responsive UI.",
      color: "from-red-500 to-pink-500"
    }
  ];

  const stats = [
    { number: "99%", label: "Gesture Accuracy" },
    { number: "50ms", label: "Response Time" },
    { number: "60+", label: "Voice Commands" },
    { number: "100%", label: "Privacy Guaranteed" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      
      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-6">
              <FaStar className="text-pink-400 mr-2" />
              <span className="text-pink-300 text-sm font-medium">AI Virtual Mouse v2.0</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                AirCursor
              </span>
            </h1>

            <p className="text-xl sm:text-2xl lg:text-3xl text-white mb-8 font-light">
              Control Your Computer with Gestures & Voice
            </p>

            <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
              Touchless computing for the future. Use hand gestures and voice commands
              to control your PC faster, smoother, and smarter — powered by next-gen
              AI and real-time computer vision.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link 
                to="/demo"
                className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-bold text-lg shadow-2xl hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">🚀 Try Live Demo</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Link>

              <a 
                href="#features"
                className="px-8 py-4 border-2 border-white/20 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                📖 Explore Features
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Why Choose AirCursor?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience the future of human-computer interaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div 
                key={i}
                className="group relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/50 transition-all duration-500 border border-gray-800 hover:border-pink-500/30"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="text-2xl text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">How It Works</h2>
            <p className="text-xl text-gray-300 mt-2">4 simple steps to begin</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Enable Camera", desc: "Allow webcam access for real-time tracking" },
              { step: "2", title: "Show Hand", desc: "Position your hand in front of the camera" },
              { step: "3", title: "Make Gestures", desc: "Use gestures to control everything" },
              { step: "4", title: "Use Voice", desc: "Speak commands for hands-free control" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-2xl font-bold text-white">
                  {item.step}
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <FaRocket className="text-6xl text-pink-400 mx-auto mb-6" />
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Experience the Future?
          </h3>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of users who control their computer using AI
          </p>
          <Link 
            to="/demo"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-semibold text-lg hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
          >
            Launch Live Demo 🚀
          </Link>
        </div>
      </section>

    </div>
  );
}

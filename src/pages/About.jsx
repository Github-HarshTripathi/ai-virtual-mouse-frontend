// File: src/pages/About.jsx - FIXED
import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 py-20">
      <section className="flex flex-col lg:flex-row items-center justify-center px-6 py-16 max-w-6xl mx-auto gap-10">
        
        {/* Image Section */}
        <div className="lg:w-1/2 mb-8 lg:mb-0 flex justify-center">
          <div className="relative">
            <img
              src="/images/team-laptop.jpg"
              alt="Team using AI virtual mouse"
              className="rounded-xl shadow-2xl max-w-xs md:max-w-md w-full h-auto object-cover border-4 border-purple-500/30"
              onError={(e) => {
                // Fallback placeholder
                e.target.src =
                  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMUUxQzJGIi8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDE1MCAyMDBIMjUwTDIwMCAxNTBaIiBmaWxsPSIjOEM1Q0Y2Ii8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTMwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE2Ij5BSSBWaXJ0dWFsIE1vdXNlPC90ZXh0Pgo8L3N2Zz4K';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
          </div>
        </div>

        {/* Content Section */}
        <div className="lg:w-1/2 text-white space-y-6">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            About AI Virtual Mouse
          </h2>

          <p className="text-lg leading-relaxed text-gray-200">
            This project leverages <span className="font-semibold text-pink-300">AI and computer vision</span> 
            to create a completely touchless mouse control system. It uses hand gesture recognition to 
            provide accessibility, convenience, and futuristic interaction—especially useful for disabled 
            users and touchless computing environments.
          </p>

          <p className="text-lg leading-relaxed text-gray-200">
            The backend uses <span className="font-semibold text-pink-300">MediaPipe</span> for real-time 
            hand tracking and advanced gesture classification. It supports moving cursor, clicking, dragging, 
            scrolling, system control actions, and even voice-activated tasks.
          </p>

          <p className="text-lg leading-relaxed text-gray-200">
            This project demonstrates real-world applications of 
            <span className="font-semibold text-pink-300"> AI/ML </span>
            with a user-friendly interface, high accuracy, and smooth real-time performance.
          </p>

          {/* Tech Stack */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4 text-white">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Python",
                "React",
                "OpenCV",
                "MediaPipe",
                "Flask",
                "Socket.IO",
                "Tailwind CSS"
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-purple-600/20 border border-purple-400/30 rounded-full text-sm text-purple-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

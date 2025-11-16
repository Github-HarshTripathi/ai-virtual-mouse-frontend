// src/pages/EnhancedVirtualMouse.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  FaPlay, FaStop, FaVideo, FaHandPointer, FaWifi, 
  FaMicrophone, FaQuestionCircle, FaCog
} from 'react-icons/fa';
import io from 'socket.io-client';

const EnhancedVirtualMouse = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [currentGesture, setCurrentGesture] = useState('NO_HAND');
  const [currentVoiceCommand, setCurrentVoiceCommand] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [fps, setFps] = useState(0);
  const [assistantSpeech, setAssistantSpeech] = useState('');
  const [activeTab, setActiveTab] = useState('basic');
  const [showTutorial, setShowTutorial] = useState(true);
  const [voiceListening, setVoiceListening] = useState(false);
  const [mouseSensitivity, setMouseSensitivity] = useState(1.5);

  const videoRef = useRef(null);
  const socketRef = useRef(null);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    socketRef.current = io(API_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 10
    });

    socketRef.current.on("connect", () => {
      setIsConnected(true);
      setError("");
    });

    socketRef.current.on("disconnect", () => {
      setIsConnected(false);
    });

    socketRef.current.on("connect_error", () => {
      setError("Connection failed. Check backend");
    });

    socketRef.current.on("gesture_data", (data) => {
      setCurrentGesture(data.gesture);
      setFps(data.fps || 0);
    });

    socketRef.current.on("voice_command", (data) => {
      setCurrentVoiceCommand(data.command);
      setTimeout(() => setCurrentVoiceCommand(""), 3000);
    });

    socketRef.current.on("assistant_speech", (data) => {
      setAssistantSpeech(data.text);
      setTimeout(() => setAssistantSpeech(""), 4000);
    });

    socketRef.current.on("voice_status", (data) => {
      if (data.status === "recording") setVoiceListening(true);
      else setVoiceListening(false);
    });

    socketRef.current.on("system_status", (data) => {
      setIsCameraActive(data.gesture_active);
      setIsVoiceActive(data.voice_active);
    });

    socketRef.current.on("error", (data) => {
      setError(data.message || "Unknown error");
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [API_URL]);
  /* -------------------------------------------------------
     CAMERA CONTROL — START
  --------------------------------------------------------*/
  const handleStartCamera = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/start_gesture`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sensitivity: mouseSensitivity }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsCameraActive(true);
      } else {
        setError(data.message || "Failed to start camera");
      }
    } catch (err) {
      setError("Backend unavailable. Check server.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [API_URL, mouseSensitivity]);

  const handleStopCamera = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/stop_gesture`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setIsCameraActive(false);
        setCurrentGesture("NO_HAND");
      } else {
        const data = await response.json();
        setError(data.message || "Failed to stop camera");
      }
    } catch (err) {
      console.error(err);
      setError("Stop camera failed");
    }
  }, [API_URL]);
  /* -------------------------------------------------------
     CAMERA CONTROL — END
  --------------------------------------------------------*/


  /* -------------------------------------------------------
     VOICE ASSISTANT — START
  --------------------------------------------------------*/
  const handleStartVoice = useCallback(async () => {
    try {
      setIsLoading(true);

      const response = await fetch(`${API_URL}/start_voice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();

      if (response.ok) {
        setIsVoiceActive(true);
        setAssistantSpeech("Voice assistant is now active!");
      } else {
        setError(result.message || "Failed to start voice assistant");
      }
    } catch (err) {
      console.error(err);
      setError("Backend unavailable for voice assistant");
    } finally {
      setIsLoading(false);
    }
  }, [API_URL]);

  const handleStopVoice = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/stop_voice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setIsVoiceActive(false);
        setVoiceListening(false);
        setAssistantSpeech("Voice assistant stopped");
      }
    } catch (err) {
      console.error(err);
      setError("Stop voice failed");
    }
  }, [API_URL]);
  /* -------------------------------------------------------
     VOICE ASSISTANT — END
  --------------------------------------------------------*/


  /* -------------------------------------------------------
    UPDATE MOUSE SENSITIVITY (Live via Socket.IO)
  --------------------------------------------------------*/
  const updateSensitivity = useCallback(
    (newSensitivity) => {
      setMouseSensitivity(newSensitivity);

      // Emit to backend in real-time
      if (isCameraActive && socketRef.current?.connected) {
        socketRef.current.emit("update_sensitivity", {
          sensitivity: newSensitivity,
        });
      }
    },
    [isCameraActive]
  );
  /* -------------------------------------------------------
     SENSITIVITY UPDATE — END
  --------------------------------------------------------*/


  /* -------------------------------------------------------
     GESTURE DESCRIPTIONS (UI TEXT + ICONS)
  --------------------------------------------------------*/
  const getGestureDescription = (gesture) => {
    const desc = {
      NO_HAND: {
        text: "Show your hand to activate tracking",
        icon: "👋",
      },
      CURSOR_MOVE: {
        text: "Move cursor using index finger",
        icon: "☝️",
      },
      LEFT_CLICK: {
        text: "Pinch THUMB + INDEX for left click",
        icon: "🤏",
      },
      RIGHT_CLICK: {
        text: "Pinch THUMB + MIDDLE for right click",
        icon: "✌️",
      },
      DOUBLE_CLICK: {
        text: "Pinch THUMB + RING for double click",
        icon: "🤙",
      },
      PEACE_SIGN: {
        text: "Scroll mode enabled",
        icon: "✌️",
      },
      THUMBS_UP: {
        text: "Take screenshot",
        icon: "👍",
      },
      THUMBS_DOWN: {
        text: "Mute volume",
        icon: "👎",
      },
      FIST: {
        text: "Drag start",
        icon: "✊",
      },
      OPEN_PALM: {
        text: "Drag stop",
        icon: "🖐️",
      },
      SCROLL_UP: {
        text: "Scrolling up",
        icon: "⬆️",
      },
      SCROLL_DOWN: {
        text: "Scrolling down",
        icon: "⬇️",
      },
    };

    return desc[gesture] || { text: "Unknown gesture", icon: "❓" };
  };
  /* -------------------------------------------------------
     PART 3: UI LAYOUT — Tutorial, Status, Video Feed, Controls
  --------------------------------------------------------*/
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Tutorial Modal */}
        {showTutorial && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Welcome to AirCursor Pro! 🚀</h2>
                <button 
                  onClick={() => setShowTutorial(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                  aria-label="Close tutorial"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">🎯 Quick Start:</h3>
                  <ol className="text-blue-700 text-sm space-y-2 list-decimal list-inside">
                    <li>Click "Start Camera" to begin</li>
                    <li>Show your hand to the camera</li>
                    <li>Extend ONLY INDEX finger to move cursor</li>
                    <li>Pinch thumb-index for left click</li>
                    <li>Try voice commands like "open Chrome"</li>
                  </ol>
                </div>
                
                <button
                  onClick={() => setShowTutorial(false)}
                  className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600"
                >
                  Start Using AirCursor! 🎯
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => setShowTutorial(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              <FaQuestionCircle />
              <span>Tutorial</span>
            </button>
            
            <h1 className="text-4xl font-bold text-gray-800">
              AirCursor Pro
            </h1>
            
            <div className="w-32" />
          </div>
          <p className="text-gray-600 text-lg">
            AI-Powered Gesture & Voice Control
          </p>
        </div>

        {/* Status Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-6 bg-white rounded-lg p-4 shadow-sm">
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${isConnected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            <FaWifi />
            <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
          
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${isCameraActive ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
            <FaVideo />
            <span>Camera: {isCameraActive ? 'Active' : 'Inactive'}</span>
          </div>
          
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${isVoiceActive ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}>
            <FaMicrophone />
            <span>Voice: {isVoiceActive ? 'Active' : 'Inactive'}</span>
          </div>
          
          {voiceListening && (
            <div className="flex items-center space-x-2 px-3 py-1 rounded-full text-sm bg-red-100 text-red-800 animate-pulse">
              <FaMicrophone />
              <span>Listening...</span>
            </div>
          )}
          
          {fps > 0 && (
            <div className="px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800">
              FPS: {fps}
            </div>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Assistant Speech */}
        {assistantSpeech && (
          <div className="mb-6 bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg">
            <strong>🤖 Proton:</strong> {assistantSpeech}
          </div>
        )}

        {/* Voice Command */}
        {currentVoiceCommand && (
          <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg animate-pulse">
            <strong>🎤 Voice Command:</strong> "{currentVoiceCommand}"
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Video Feed */}
          <div className="xl:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center">
                <FaVideo className="mr-2" />
                Live Camera Feed
              </h2>
              {isCameraActive && (
                <div className="text-sm bg-green-500 px-2 py-1 rounded-full flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                  LIVE
                </div>
              )}
            </div>
            
            <div className="relative aspect-video bg-gray-900">
              {isCameraActive ? (
                <img
                  ref={videoRef}
                  src={`${API_URL}/video_feed?t=${Date.now()}`}
                  alt="Camera feed"
                  className="w-full h-full object-cover"
                  onError={() => setError('Video feed unavailable')}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <FaVideo size={48} className="mb-4 opacity-50" />
                  <p className="text-lg font-medium">Camera is offline</p>
                  <p className="text-sm">Click "Start Camera" to begin</p>
                </div>
              )}
              
              {isCameraActive && (
                <>
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-75 text-white px-3 py-2 rounded-lg">
                    <div className="text-sm font-medium flex items-center">
                      <span className="text-xl mr-2">{getGestureDescription(currentGesture).icon}</span>
                      {currentGesture.replace(/_/g, ' ')}
                    </div>
                    <div className="text-xs opacity-75 mt-1">
                      {getGestureDescription(currentGesture).text}
                    </div>
                  </div>
                  
                  <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white p-3 rounded-lg max-w-xs">
                    <h4 className="font-semibold mb-2 text-sm">Quick Gestures:</h4>
                    <div className="text-xs space-y-1">
                      <div>☝️ Index = Move</div>
                      <div>🤏 Thumb+Index = Click</div>
                      <div>✌️ Peace = Scroll</div>
                      <div>👍 Thumbs = Screenshot</div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex space-x-2">
                {['basic', 'gestures', 'voice', 'settings'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    aria-pressed={activeTab === tab}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Basic Controls Tab */}
            {activeTab === 'basic' && (
              <div className="space-y-6">
                {/* Gesture Control */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center">
                    <FaHandPointer className="mr-2 text-blue-600" />
                    Gesture Control
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="flex space-x-3">
                      <button
                        onClick={handleStartCamera}
                        disabled={isCameraActive || isLoading || !isConnected}
                        className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${isCameraActive || !isConnected ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-green-500 text-white hover:bg-green-600'}`}
                      >
                        {isLoading ? (
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                        ) : (
                          <>
                            <FaPlay className="mr-2" />
                            Start Camera
                          </>
                        )}
                      </button>
                      
                      <button
                        onClick={handleStopCamera}
                        disabled={!isCameraActive || isLoading}
                        className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${!isCameraActive ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-red-500 text-white hover:bg-red-600'}`}
                      >
                        <FaStop className="mr-2" />
                        Stop Camera
                      </button>
                    </div>
                    
                    {/* Sensitivity Control */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mouse Sensitivity: {mouseSensitivity.toFixed(1)}
                      </label>
                      <input
                        type="range"
                        min="0.5"
                        max="3.0"
                        step="0.1"
                        value={mouseSensitivity}
                        onChange={(e) => updateSensitivity(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        aria-label="Mouse sensitivity"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Slow (Precise)</span>
                        <span>Fast (Quick)</span>
                      </div>
                    </div>
                    
                    {/* Current Gesture Display */}
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h3 className="font-medium text-blue-800 mb-2">Current Gesture</h3>
                      <div className="text-2xl font-bold text-blue-600 mb-1 flex items-center">
                        <span className="text-3xl mr-2">{getGestureDescription(currentGesture).icon}</span>
                        {currentGesture.replace(/_/g, ' ')}
                      </div>
                      <p className="text-sm text-blue-700">
                        {getGestureDescription(currentGesture).text}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Voice Control */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center">
                    <FaMicrophone className="mr-2 text-purple-600" />
                    Voice Assistant
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="flex space-x-3">
                      <button
                        onClick={handleStartVoice}
                        disabled={isVoiceActive || !isConnected}
                        className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${isVoiceActive || !isConnected ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-purple-500 text-white hover:bg-purple-600'}`}
                      >
                        <FaMicrophone className="mr-2" />
                        Start Voice
                      </button>
                      
                      <button
                        onClick={handleStopVoice}
                        disabled={!isVoiceActive}
                        className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${!isVoiceActive ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-red-500 text-white hover:bg-red-600'}`}
                      >
                        <FaStop className="mr-2" />
                        Stop Voice
                      </button>
                    </div>
                    
                    {isVoiceActive && (
                      <div className={`p-4 rounded-lg ${voiceListening ? 'bg-red-100 border border-red-300' : 'bg-purple-100 border border-purple-300'}`}>
                        <div className="flex items-center justify-center space-x-2">
                          {voiceListening ? (
                            <>
                              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                              <span className="text-red-700 font-medium">Listening... Speak now!</span>
                            </>
                          ) : (
                            <>
                              <div className="w-3 h-3 bg-purple-500 rounded-full" />
                              <span className="text-purple-700">Voice active - Ready for commands</span>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            {/* Gestures Tab */}
            {activeTab === 'gestures' && (
              <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
                <h2 className="text-xl font-semibold mb-4">Gesture Guide</h2>

                <div className="space-y-4">
                  {[
                    { icon: "☝️", name: "CURSOR_MOVE", text: "Move cursor using index finger" },
                    { icon: "🤏", name: "LEFT_CLICK", text: "Pinch Thumb + Index for click" },
                    { icon: "✌️", name: "RIGHT_CLICK", text: "Pinch Thumb + Middle for right click" },
                    { icon: "🤙", name: "DOUBLE_CLICK", text: "Thumb + Ring for double click" },
                    { icon: "✌️", name: "PEACE_SIGN", text: "Scroll mode activation" },
                    { icon: "⬆️", name: "SCROLL_UP", text: "Scroll up" },
                    { icon: "⬇️", name: "SCROLL_DOWN", text: "Scroll down" },
                    { icon: "✊", name: "FIST", text: "Drag start (hold)" },
                    { icon: "🖐️", name: "OPEN_PALM", text: "Drag release" },
                    { icon: "👍", name: "THUMBS_UP", text: "Screenshot" },
                    { icon: "👎", name: "THUMBS_DOWN", text: "Mute volume" },
                  ].map((g, i) => (
                    <div key={i} className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="text-3xl mr-4">{g.icon}</div>
                      <div>
                        <div className="font-semibold text-gray-800">{g.name.replace(/_/g, " ")}</div>
                        <div className="text-sm text-gray-600">{g.text}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Voice Tab */}
            {activeTab === 'voice' && (
              <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
                <h2 className="text-xl font-semibold mb-4">Voice Commands</h2>

                <div className="space-y-4">
                  {[
                    { cmd: "open chrome", desc: "Launch Google Chrome" },
                    { cmd: "open youtube", desc: "Open YouTube" },
                    { cmd: "increase volume", desc: "Raise system volume" },
                    { cmd: "decrease volume", desc: "Lower system volume" },
                    { cmd: "mute", desc: "Mute system audio" },
                    { cmd: "unmute", desc: "Unmute audio" },
                    { cmd: "take screenshot", desc: "Capture your screen" },
                    { cmd: "scroll down", desc: "Scroll webpage down" },
                    { cmd: "scroll up", desc: "Scroll webpage up" },
                    { cmd: "stop", desc: "Stop current action" },
                  ].map((v, i) => (
                    <div key={i} className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="font-semibold text-purple-900">“{v.cmd}”</div>
                      <div className="text-sm text-purple-700">{v.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <FaCog className="mr-2 text-gray-700" />
                  App Settings
                </h2>

                <div className="space-y-6">
                  {/* Reopen Tutorial */}
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Show Tutorial Again</span>
                    <button
                      onClick={() => setShowTutorial(true)}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      Open Tutorial
                    </button>
                  </div>

                  {/* Reset Sensitivity */}
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Reset Mouse Sensitivity</span>
                    <button
                      onClick={() => updateSensitivity(1.5)}
                      className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                    >
                      Reset
                    </button>
                  </div>

                  {/* Connection Status */}
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Backend Status</span>
                    <span className={`px-4 py-2 rounded-lg text-white ${isConnected ? "bg-green-500" : "bg-red-500"}`}>
                      {isConnected ? "Connected" : "Disconnected"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default EnhancedVirtualMouse;

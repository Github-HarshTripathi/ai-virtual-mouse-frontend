// File: src/pages/VirtualMouse.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaVideo, FaMicrophone, FaHandPaper, FaMousePointer, 
  FaWifi, FaCog, FaExpand, FaCompress, FaPlay, FaStop,
  FaExclamationTriangle, FaCheckCircle 
} from 'react-icons/fa';
import { io } from "socket.io-client";

const apiUrl = import.meta.env.VITE_API_URL; // <- Environment variable

const VirtualMouse = () => {
  // State management
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [currentGesture, setCurrentGesture] = useState('NO_HAND');
  const [voiceCommand, setVoiceCommand] = useState('');
  const [voiceStatus, setVoiceStatus] = useState('idle');
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const [landmarks, setLandmarks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Settings
  const [settings, setSettings] = useState({
    sensitivity: 1.2,
    smoothing: 5,
    voiceTimeout: 5
  });
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Performance monitoring
  const [performance, setPerformance] = useState({
    fps: 0,
    latency: 0,
    landmarksCount: 0,
    connected: false
  });

  // Refs
  const socketRef = useRef(null);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const performanceRef = useRef({ 
    frameCount: 0, 
    lastTime: Date.now(),
    connectionTime: null
  });

  // Socket connection with enhanced error handling
  useEffect(() => {
    const connectSocket = () => {
      try {
        setError('');
        const socket = io(apiUrl, {  // <- replaced
          reconnection: true,
          reconnectionAttempts: 10,
          reconnectionDelay: 1000,
          timeout: 20000,
          transports: ['websocket', 'polling']
        });

        socketRef.current = socket;
        performanceRef.current.connectionTime = Date.now();

        socket.on("connect", () => {
          console.log("✅ Connected to backend");
          setIsBackendConnected(true);
          setError('');
          setPerformance(prev => ({ ...prev, connected: true }));
        });

        socket.on("disconnect", (reason) => {
          console.log("❌ Disconnected from backend:", reason);
          setIsBackendConnected(false);
          setError(`Disconnected: ${reason}`);
          setPerformance(prev => ({ ...prev, connected: false }));
        });

        socket.on("gesture_data", (data) => {
          setCurrentGesture(data.gesture || 'NO_HAND');
          setLandmarks(data.landmarks || []);
          
          // Performance monitoring
          performanceRef.current.frameCount++;
          const now = Date.now();
          if (now - performanceRef.current.lastTime >= 1000) {
            setPerformance(prev => ({
              ...prev,
              fps: performanceRef.current.frameCount,
              landmarksCount: data.landmarks?.length || 0,
              latency: performanceRef.current.connectionTime ? 
                      now - performanceRef.current.connectionTime : 0
            }));
            performanceRef.current.frameCount = 0;
            performanceRef.current.lastTime = now;
          }
        });

        socket.on("voice_command", (data) => {
          setVoiceCommand(data.command);
          handleVoiceCommand(data.command);
        });

        socket.on("voice_status", (data) => {
          setVoiceStatus(data.status);
        });

        socket.on("settings_updated", (data) => {
          setSettings(prev => ({ ...prev, ...data }));
        });

        socket.on("connect_error", (error) => {
          console.error("Connection error:", error);
          setIsBackendConnected(false);
          setError(`Connection failed: ${error.message || 'Unknown error'}`);
        });

        socket.on("pong", (data) => {
          if (performanceRef.current.connectionTime) {
            const latency = Date.now() - performanceRef.current.connectionTime;
            setPerformance(prev => ({ ...prev, latency }));
          }
        });

      } catch (err) {
        console.error("Socket connection error:", err);
        setError(`Socket error: ${err.message}`);
      }
    };

    connectSocket();

    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  // Ping backend for latency monitoring
  useEffect(() => {
    const pingInterval = setInterval(() => {
      if (socketRef.current && isBackendConnected) {
        performanceRef.current.connectionTime = Date.now();
        socketRef.current.emit('ping');
      }
    }, 5000);

    return () => clearInterval(pingInterval);
  }, [isBackendConnected]);

  const handleVoiceCommand = (command) => {
    const cmd = command.toLowerCase();
    
    if (cmd.includes('start camera') || cmd.includes('start mouse')) {
      handleStartCamera();
    } else if (cmd.includes('stop camera') || cmd.includes('stop mouse')) {
      handleStopCamera();
    } else if (cmd.includes('start voice')) {
      handleStartVoice();
    } else if (cmd.includes('stop voice')) {
      handleStopVoice();
    } else if (cmd.includes('fullscreen')) {
      toggleFullscreen();
    }
  };

  const handleStartCamera = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${apiUrl}/start_gesture`, { // <- replaced
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to start camera');
      }

      if (data.status === 'started' || data.status === 'already_running') {
        setIsCameraActive(true);
        setError('');
      } else {
        throw new Error(data.message || 'Unknown error');
      }
      
    } catch (error) {
      console.error('Error starting camera:', error);
      setError(`Failed to start camera: ${error.message}`);
      setIsCameraActive(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStopCamera = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch(`${apiUrl}/stop_gesture`, { method: "POST" }); // <- replaced
      
      if (response.ok) {
        setIsCameraActive(false);
        setCurrentGesture('NO_HAND');
        setLandmarks([]);
        setError('');
      } else {
        throw new Error('Failed to stop camera');
      }
    } catch (error) {
      console.error('Error stopping camera:', error);
      setError(`Failed to stop camera: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartVoice = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${apiUrl}/start_voice`, { method: "POST" }); // <- replaced
      
      const data = await response.json();
      
      if (response.ok && data.status === 'started') {
        setIsVoiceActive(true);
        setVoiceCommand('Voice assistant activated. Say "Start Camera" to begin...');
      } else {
        throw new Error(data.message || 'Failed to start voice recognition');
      }
    } catch (error) {
      console.error('Error starting voice:', error);
      setError(`Voice recognition error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStopVoice = async () => {
    try {
      await fetch(`${apiUrl}/stop_voice`, { method: "POST" }); // <- replaced
      setIsVoiceActive(false);
      setVoiceCommand('');
      setVoiceStatus('idle');
    } catch (error) {
      console.error('Error stopping voice:', error);
    }
  };

  const updateSettings = (newSettings) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    
    if (socketRef.current && isBackendConnected) {
      socketRef.current.emit('adjust_settings', updated);
    }
  };

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        containerRef.current?.requestFullscreen?.();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen?.();
        setIsFullscreen(false);
      }
    } catch (error) {
      console.error('Fullscreen error:', error);
    }
  };

  // Gesture descriptions
  const getGestureDescription = (gesture) => {
    const descriptions = {
      'CURSOR_MOVE': '👆 Point with index finger to move cursor',
      'LEFT_CLICK': '🤏 Pinch thumb and index finger for left click',
      'RIGHT_CLICK': '🤙 Pinch thumb and middle finger for right click',
      'SCROLL': '✌️ Bring index and middle fingers close to scroll',
      'DOUBLE_CLICK': '🤏🤏 Quick double pinch for double click',
      'VOLUME_UP': '🔊 Pinch thumb and ring finger for volume up',
      'VOLUME_DOWN': '🔉 Pinch thumb and pinky for volume down',
      'DRAG_START': '✊ Two fingers to start dragging',
      'NO_HAND': '🖐️ Show your hand to the camera'
    };
    return descriptions[gesture] || 'Unknown gesture';
  };

  // Connection status indicator
  const ConnectionStatus = () => (
    <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${
      isBackendConnected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`}>
      <FaWifi className={isBackendConnected ? 'text-green-500' : 'text-red-500'} />
      <span>{isBackendConnected ? 'Connected' : 'Disconnected'}</span>
      {performance.connected && (
        <span className="text-xs opacity-75">
          {performance.fps} FPS | {performance.latency}ms
        </span>
      )}
    </div>
  );

  // Settings panel
  const SettingsPanel = () => (
    showSettings && (
      <div className="absolute top-16 right-4 bg-white rounded-lg shadow-lg p-4 w-64 z-50">
        <h3 className="font-semibold mb-3">Settings</h3>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">
              Sensitivity: {settings.sensitivity}
            </label>
            <input
              type="range"
              min="0.1"
              max="3.0"
              step="0.1"
              value={settings.sensitivity}
              onChange={(e) => updateSettings({ sensitivity: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">
              Smoothing: {settings.smoothing}
            </label>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={settings.smoothing}
              onChange={(e) => updateSettings({ smoothing: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>
        </div>
        
        <button
          onClick={() => setShowSettings(false)}
          className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Close
        </button>
      </div>
    )
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50" ref={containerRef}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            AI Virtual Mouse Control
          </h1>
          <p className="text-gray-600 text-lg">
            Control your computer with hand gestures and voice commands
          </p>
        </div>

        {/* Status Bar */}
        <div className="flex justify-between items-center mb-6 bg-white rounded-lg p-4 shadow-sm">
          <ConnectionStatus />
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
              title="Settings"
            >
              <FaCog />
            </button>
            
            <button
              onClick={toggleFullscreen}
              className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? <FaCompress /> : <FaExpand />}
            </button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center">
            <FaExclamationTriangle className="mr-2" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Video Feed Section */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gray-800 text-white p-4">
              <h2 className="text-xl font-semibold flex items-center">
                <FaVideo className="mr-2" />
                Camera Feed
              </h2>
            </div>
            
            <div className="relative aspect-video bg-gray-100">
              {isCameraActive ? (
                <img
                  ref={videoRef}
                  src={`${apiUrl}/video_feed`} // <- replaced
                  alt="Camera feed"
                  className="w-full h-full object-cover"
                  onError={() => setError('Video feed not available')}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <FaVideo size={48} className="mb-4 opacity-50" />
                  <p className="text-lg font-medium">Camera is offline</p>
                  <p className="text-sm">Click "Start Camera" to begin gesture control</p>
                </div>
              )}
              
              {/* Gesture Overlay */}
              {isCameraActive && (
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-75 text-white px-3 py-2 rounded-lg">
                  <div className="text-sm font-medium">
                    {currentGesture.replace('_', ' ')}
                  </div>
                  <div className="text-xs opacity-75">
                    {landmarks.length} landmarks detected
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            {/* Gesture Control */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <FaHandPaper className="mr-2 text-blue-600" />
                Gesture Control
              </h2>
              
              <div className="space-y-4">
                <div className="flex space-x-3">
                  <button
                    onClick={handleStartCamera}
                    disabled={isCameraActive || isLoading || !isBackendConnected}
                    className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${
                      isCameraActive || !isBackendConnected
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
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
                    className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${
                      !isCameraActive
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                  >
                    <FaStop className="mr-2" />
                    Stop Camera
                  </button>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-800 mb-2">Current Gesture</h3>
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {currentGesture.replace('_', ' ')}
                  </div>
                  <p className="text-sm text-gray-600">
                    {getGestureDescription(currentGesture)}
                  </p>
                </div>
              </div>
            </div>

            {/* Voice Control */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <FaMicrophone className="mr-2 text-purple-600" />
                Voice Control
              </h2>
              
              <div className="space-y-4">
                <div className="flex space-x-3">
                  <button
                    onClick={handleStartVoice}
                    disabled={isVoiceActive || isLoading || !isBackendConnected}
                    className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${
                      isVoiceActive || !isBackendConnected
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-purple-500 text-white hover:bg-purple-600'
                    }`}
                  >
                    <FaPlay className="mr-2" />
                    Start Voice
                  </button>
                  
                  <button
                    onClick={handleStopVoice}
                    disabled={!isVoiceActive || isLoading}
                    className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${
                      !isVoiceActive
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                  >
                    <FaStop className="mr-2" />
                    Stop Voice
                  </button>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 min-h-[60px]">
                  <p className="text-sm text-gray-600 mb-1">Voice Status: {voiceStatus}</p>
                  <div className="text-gray-800 font-medium">{voiceCommand}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      <SettingsPanel />
    </div>
  );
};

export default VirtualMouse;

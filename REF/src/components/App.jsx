
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate } from "react-router-dom";

import { Header } from "./components/Header";
import { Filters } from "./components/Filters";
import { PropertiesList } from "./components/PropertiesList";
import { PropertyDetails } from "./components/PropertyDetails";

function PropertyDetailsWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <PropertyDetails propertyId={id} onBack={() => navigate("/")} />;
}

function AppContent() {
  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              {/* <Filters />
              <PropertiesList onPropertyClick={()=>{}}/> */}
              <WebAPIDemo />
            </>
          }
        />
        {/* <Route path="/property/:id" element={<PropertyDetailsWrapper />} /> */}
      </Routes>
    </>
  );
}



const WebAPIDemo = () => {
  const [clipboardText, setClipboardText] = useState('');
  const [batteryInfo, setBatteryInfo] = useState(null);
  const [notificationPermission, setNotificationPermission] = useState('');
  const [speechText, setSpeechText] = useState('Hello from Web Speech API!');
  const [gamepadData, setGamepadData] = useState(null);
  const [deviceOrientation, setDeviceOrientation] = useState({});
  const [fullscreen, setFullscreen] = useState(false);

  // Navigator info states
  const [navigatorInfo, setNavigatorInfo] = useState({
    userAgent: '',
    languages: [],
    onLine: true,
    hardwareConcurrency: 0,
    maxTouchPoints: 0,
    cookieEnabled: false,
  });
  const [shareResult, setShareResult] = useState('');

  // Clipboard API
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('Copied from React!');
      alert('Copied to clipboard');
    } catch (err) {
      alert('Clipboard write failed: ' + err.message);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setClipboardText(text);
    } catch (err) {
      alert('Clipboard read failed: ' + err.message);
    }
  };

  // Fullscreen API
  const toggleFullscreen = () => {
    const elem = document.documentElement;
    if (!document.fullscreenElement) {
      elem.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  // Vibration API
  const handleVibrate = () => {
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200]);
    } else {
      alert('Vibration API not supported');
    }
  };

  // Device Orientation & Motion
  useEffect(() => {
    const handleOrientation = (e) => {
      setDeviceOrientation({
        alpha: e.alpha?.toFixed(2),
        beta: e.beta?.toFixed(2),
        gamma: e.gamma?.toFixed(2),
      });
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  // Gamepad API
  useEffect(() => {
    const pollGamepad = () => {
      const gamepads = navigator.getGamepads();
      if (gamepads[0]) {
        const { buttons, axes } = gamepads[0];
        setGamepadData({ buttons: buttons.map(b => b.pressed), axes });
      } else {
        setGamepadData(null);
      }
      requestAnimationFrame(pollGamepad);
    };
    pollGamepad();
  }, []);

  // Web Speech API
  const handleSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(speechText);
    speechSynthesis.speak(utterance);
  };

  // Battery API
  useEffect(() => {
    if (navigator.getBattery) {
      navigator.getBattery().then((battery) => {
        const updateBattery = () => {
          setBatteryInfo({
            level: battery.level,
            charging: battery.charging,
          });
        };
        updateBattery();
        battery.addEventListener('levelchange', updateBattery);
        battery.addEventListener('chargingchange', updateBattery);
      });
    }
  }, []);

  // Notifications API
  const requestNotification = () => {
    Notification.requestPermission().then((permission) => {
      setNotificationPermission(permission);
      if (permission === 'granted') {
        new Notification('Hello from React Notification!');
      }
    });
  };

  // Navigator info (populate on mount)
  useEffect(() => {
    setNavigatorInfo({
      userAgent: navigator.userAgent,
      languages: navigator.languages || [navigator.language],
      onLine: navigator.onLine,
      hardwareConcurrency: navigator.hardwareConcurrency || 0,
      maxTouchPoints: navigator.maxTouchPoints || 0,
      cookieEnabled: navigator.cookieEnabled,
    });

    // Listen to online/offline changes
    const updateOnlineStatus = () => {
      setNavigatorInfo(info => ({ ...info, onLine: navigator.onLine }));
    };
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  // Navigator.share API
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Web API Demo',
          text: 'Check out this demo of Web APIs!',
          url: window.location.href,
        });
        setShareResult('Share successful!');
      } catch (error) {
        setShareResult('Share failed: ' + error.message);
      }
    } else {
      setShareResult('Share API not supported');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: 700, margin: 'auto' }}>
      <h1>🌐 Web API Demo in React</h1>

      {/* Clipboard API */}
      <section>
        <h2>📋 Clipboard API</h2>
        <button onClick={handleCopy}>Copy Text</button>{' '}
        <button onClick={handlePaste}>Paste Text</button>
        <p><b>Pasted:</b> {clipboardText}</p>
      </section>

      {/* Fullscreen API */}
      <section>
        <h2>🖥️ Fullscreen API</h2>
        <button onClick={toggleFullscreen}>
          {fullscreen ? 'Exit Fullscreen' : 'Go Fullscreen'}
        </button>
      </section>

      {/* Vibration API */}
      <section>
        <h2>📳 Vibration API</h2>
        <button onClick={handleVibrate}>Vibrate</button>
      </section>

      {/* Device Orientation */}
      <section>
        <h2>🧭 Device Orientation API</h2>
        <p>Alpha: {deviceOrientation.alpha || '-'}</p>
        <p>Beta: {deviceOrientation.beta || '-'}</p>
        <p>Gamma: {deviceOrientation.gamma || '-'}</p>
      </section>

      {/* Gamepad API */}
      <section>
        <h2>🎮 Gamepad API</h2>
        {gamepadData ? (
          <>
            <p><b>Buttons:</b> {JSON.stringify(gamepadData.buttons)}</p>
            <p><b>Axes:</b> {JSON.stringify(gamepadData.axes)}</p>
          </>
        ) : (
          <p>No gamepad connected</p>
        )}
      </section>

      {/* Web Speech API */}
      <section>
        <h2>🗣️ Web Speech API (Text-to-Speech)</h2>
        <input
          type="text"
          value={speechText}
          onChange={(e) => setSpeechText(e.target.value)}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <button onClick={handleSpeak}>Speak</button>
      </section>

      {/* Battery API */}
      <section>
        <h2>🔋 Battery API</h2>
        {batteryInfo ? (
          <>
            <p>Battery Level: {(batteryInfo.level * 100).toFixed(0)}%</p>
            <p>Charging: {batteryInfo.charging ? 'Yes' : 'No'}</p>
          </>
        ) : (
          <p>Battery info not available</p>
        )}
      </section>

      {/* Notifications API */}
      <section>
        <h2>🔔 Notifications API</h2>
        <button onClick={requestNotification}>Request Notification</button>
        <p>Permission: {notificationPermission || '-'}</p>
      </section>

      {/* Navigator Info */}
      <section>
        <h2>🧭 Navigator Info & Features</h2>
        <p><b>User Agent:</b> {navigatorInfo.userAgent}</p>
        <p><b>Languages:</b> {navigatorInfo.languages.join(', ')}</p>
        <p><b>Online Status:</b> {navigatorInfo.onLine ? 'Online' : 'Offline'}</p>
        <p><b>CPU Cores:</b> {navigatorInfo.hardwareConcurrency}</p>
        <p><b>Max Touch Points:</b> {navigatorInfo.maxTouchPoints}</p>
        <p><b>Cookies Enabled:</b> {navigatorInfo.cookieEnabled ? 'Yes' : 'No'}</p>

        <button onClick={handleShare}>Share This Page</button>
        {shareResult && <p>{shareResult}</p>}
      </section>
    </div>
  );
};



export  {WebAPIDemo};
export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppContent />
      </Router>
    </Provider>
  );
}
import React, { useEffect, useState } from 'react';
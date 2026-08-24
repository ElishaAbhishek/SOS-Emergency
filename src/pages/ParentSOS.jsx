import React, { useState } from 'react';
import './ParentSOS.css';

export default function ParentSOS() {
  const [statusText, setStatusText] = useState('Tap the emergency button below to instantly alert family via WhatsApp with your live location.');

  const handleSOSClick = () => {
    const phoneNumber = "91XXXXXXXXXX"; // Ikkada family member WhatsApp number pettali (country code tho)

    // Check if browser supports Geolocation
    if (navigator.geolocation) {
      setStatusText('Fetching your exact location...');
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const mapsUrl = `https://www.google.com/maps?q=${lat},${lon}`;
          
          // Message with Live Google Maps Location link
          const message = encodeURIComponent(`🚨 EMERGENCY! My parent needs urgent help. Here is their live location: ${mapsUrl}`);
          const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
          
          window.open(whatsappUrl, '_blank');
          setStatusText('Emergency alert sent with live location!');
        },
        (error) => {
          console.error("Location error:", error);
          // Fallback if location permission is denied
          const message = encodeURIComponent("🚨 EMERGENCY! My parent needs urgent help. Please check the NRI Dashboard and contact them immediately.");
          const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
          window.open(whatsappUrl, '_blank');
          setStatusText('Emergency alert sent (Location access denied).');
        }
      );
    } else {
      // Fallback if browser doesn't support geolocation
      const message = encodeURIComponent("🚨 EMERGENCY! My parent needs urgent help. Please check the NRI Dashboard immediately.");
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <div className="sos-container">
      <h2 className="sos-title">Parent Emergency Assistance</h2>
      <p className="sos-subtitle">{statusText}</p>
      
      <div className="button-wrapper">
        <button className="sos-button" onClick={handleSOSClick}>
          SOS EMERGENCY
        </button>
      </div>

      <div className="info-box">
        <p>📍 **Live Tracking Enabled:** Clicking this button now automatically attaches your real-time GPS map location to the WhatsApp emergency message.</p>
      </div>
    </div>
  );
}
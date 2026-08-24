import React, { useState } from 'react';
import './NRIDashboard.css';

export default function NRIDashboard() {
  const [parentStatus, setParentStatus] = useState({
    isSafe: true,
    lastChecked: 'Today, 1:15 PM',
    batteryLevel: '85%',
    location: 'Home (Vijayawada)'
  });

  const [alerts, setAlerts] = useState([
    { id: 1, time: 'Yesterday, 8:00 AM', message: 'Morning Medicine Taken' },
    { id: 2, time: '2 days ago', message: 'Profile details updated successfully' }
  ]);

  return (
    <div className="nri-dashboard">
      <h2>NRI Dashboard - Parent Status</h2>

      <div className={`status-card ${parentStatus.isSafe ? 'safe' : 'alert'}`}>
        <h3>Current Status: {parentStatus.isSafe ? '🟢 Safe & Secure' : '🔴 EMERGENCY ACTIVE'}</h3>
        <p><strong>Location:</strong> {parentStatus.location}</p>
        <p><strong>Phone Battery:</strong> {parentStatus.batteryLevel}</p>
        <p><strong>Last Activity Check:</strong> {parentStatus.lastChecked}</p>
      </div>

      <div className="quick-actions">
        <button className="action-btn" onClick={() => alert('Calling parent directly...')}>
          📞 Call Parent
        </button>
        <button className="action-btn" onClick={() => alert('Sending check-in ping...')}>
          🔔 Send Check-in Ping
        </button>
      </div>

      <div className="alert-history">
        <h4>Recent Activity & Alerts</h4>
        <ul>
          {alerts.map(alert => (
            <li key={alert.id}>
              <span className="alert-time">{alert.time}</span> - {alert.message}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
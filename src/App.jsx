import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ParentSOS from './pages/ParentSOS';
import ParentProfile from './pages/ParentProfile';
import NRIDashboard from './pages/NRIDashboard'; // Import here

function App() {
  return (
    <Router>
      <div>
        <nav style={{ padding: '15px', background: '#333', color: 'white', display: 'flex', justifyContent: 'center', gap: '25px' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>SOS Home</Link>
          <Link to="/profile" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Parent Profile</Link>
          <Link to="/nri-dashboard" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>NRI Dashboard</Link>
        </nav>

        <Routes>
          <Route path="/" element={<ParentSOS />} />
          <Route path="/profile" element={<ParentProfile />} />
          <Route path="/nri-dashboard" element={<NRIDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
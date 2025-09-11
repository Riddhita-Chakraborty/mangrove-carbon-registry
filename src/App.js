import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UploadForm from './pages/UploadForm';
import AdminDashboard from './pages/AdminDashboard';
import LandingPage from "./components/LandingPage";
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        {/* Simplified Navbar */}
        <nav className="navbar">
          <h1>Mangrove Carbon Registry</h1>
          <div className="nav-links">
            <Link to="/upload">Upload</Link>
            <Link to="/admin">Admin Dashboard</Link>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/upload" element={<UploadForm />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

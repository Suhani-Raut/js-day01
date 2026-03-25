import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import LiveMap from './pages/LiveMap';
import News from './pages/News';
import Detection from './pages/Detection';
import Forecast from './pages/Forecast';
import Sources from './pages/Sources';
import Chatbot from './components/Chatbot';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';

function App() {
  const [role, setRole] = useState(localStorage.getItem('role') || null);

  return (
    <Router>
      {role ? (
        // Website dashboard: only render if logged in
        <div className="min-h-screen bg-slate-950 text-black font-sans selection:bg-brand-500/30 relative">
          {/* Background shapes */}
          <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-900/20 blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-indigo-900/20 blur-[100px]" />
          </div>

          <Navbar />

          <main className="relative z-10 w-full pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/map" element={<LiveMap />} />
              <Route path="/news" element={<News />} />
              <Route path="/detection" element={<Detection />} />
              <Route path="/forecast" element={<Forecast />} />
              <Route path="/sources" element={<Sources />} />

              <Route path="/admin" element={role === "admin" ? <AdminDashboard /> : <Navigate to="/login" />} />
              <Route path="/user" element={role === "user" ? <UserDashboard /> : <Navigate to="/login" />} />
            </Routes>
          </main>

          <Chatbot />
        </div>
      ) : (
        // Login / Signup page: shown before logging in
        <Routes>
          <Route path="/login" element={<Login setRole={setRole} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
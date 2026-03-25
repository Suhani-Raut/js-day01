import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import bgVideo from "../assets/bg.mp4";

export default function Login({ setRole }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Load users from localStorage or use default admin/user
  const users = JSON.parse(localStorage.getItem("users")) || [
    { username: "alice", password: "1234", role: "user" },
    { username: "bob", password: "admin", role: "admin" }
  ];

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role) navigate(role === "admin" ? "/admin" : "/user");
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem("role", user.role);
      localStorage.setItem("username", user.username);
      setRole(user.role);
      navigate(user.role === "admin" ? "/admin" : "/user");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center font-sans">
      <video
        autoPlay loop muted playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 bg-white/30 backdrop-blur-lg border border-white/20 shadow-2xl p-10 rounded-3xl w-96"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-black">Login</h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A2AC82] text-black"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A2AC82] text-black"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          {error && <p className="text-red-500">{error}</p>}
          <button
            type="submit"
            className="mt-3 p-3 rounded-xl bg-[#5B6D49] text-black font-bold hover:scale-105 transition"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-black">
          Don't have an account? <Link to="/signup" className="text-[#A2AC82] font-bold">Sign Up</Link>
        </p>
      </motion.div>
    </div>
  );
}
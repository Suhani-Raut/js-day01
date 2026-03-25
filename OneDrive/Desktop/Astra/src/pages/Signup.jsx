import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import bgVideo from "../assets/bg.mp4";

export default function Signup({ setRole }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setLocalRole] = useState("user");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.username === username)) {
      setError("Username already exists");
      return;
    }

    const newUser = { username, password, role };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Auto login after signup
    localStorage.setItem("role", role);
    localStorage.setItem("username", username);
    setRole(role);
    navigate(role === "admin" ? "/admin" : "/user");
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
        <h2 className="text-3xl font-bold mb-6 text-center text-black">Sign Up</h2>
        <form onSubmit={handleSignup} className="flex flex-col gap-4">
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
          <button
            type="submit"
            className="mt-3 p-3 rounded-xl bg-[#5B6D49] text-black font-bold hover:scale-105 transition"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-black">
          Already have an account? <Link to="/login" className="text-[#A2AC82] font-bold">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Function to validate email format
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email regex
    return regex.test(email);
  };

  const handleLogin = () => {
    // Validate email format
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // Retrieve users from localStorage
    const mockUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Find user by email and password
    const user = mockUsers.find((u) => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", user.username); // Store username for display
      localStorage.setItem("currentEmail", user.email); // Store email for future use
      localStorage.setItem("user", JSON.stringify(user)); 
      onLogin(); // Notify parent component (App) that the user is logged in
      navigate("/dashboard"); // Redirect to dashboard after login
      alert("Login successful");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl mb-4">Login</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mb-2 p-2 border rounded w-64"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mb-2 p-2 border rounded w-64"
      />
      <button
        onClick={handleLogin}
        className="bg-blue-500 text-white p-2 rounded w-64"
      >
        Login
      </button>
    </div>
  );
};

export default Login;
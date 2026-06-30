import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [emailVerification, setEmailVerification] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Function to validate email format
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email regex
    return regex.test(email);
  };

  const handleRegister = () => {
    // Validate email format
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // Validate email verification
    if (email !== emailVerification) {
      setError("Emails do not match");
      return;
    }

    // Validate password length
    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    // Check if username or email already exists
    const mockUsers = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = mockUsers.some((u) => u.username === username || u.email === email);

    if (userExists) {
      setError("Username or email already exists");
    } else {
      const newUser = { username, email, password };
      mockUsers.push(newUser);
      localStorage.setItem("users", JSON.stringify(mockUsers));
      alert("User registered successfully");
      navigate("/login"); // Redirect to login page after registration
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl mb-4">Register</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="mb-2 p-2 border rounded w-64"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mb-2 p-2 border rounded w-64"
      />
      <input
        type="email"
        placeholder="Verify Email"
        value={emailVerification}
        onChange={(e) => setEmailVerification(e.target.value)}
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
        onClick={handleRegister}
        className="bg-green-500 text-white p-2 rounded w-64"
      >
        Register
      </button>
    </div>
  );
};

export default Register;
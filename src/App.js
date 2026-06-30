import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Movie from "./pages/Movie";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Error404 from "./pages/Error404";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	// Check if the user is logged in on component mount
	useEffect(() => {
		const loggedIn = localStorage.getItem("isLoggedIn") === "true";
		setIsLoggedIn(loggedIn);
	  }, []);
	
	  // Handle login
	  const handleLogin = () => {
		setIsLoggedIn(true);
	  };
	
	  // Handle logout
	  const handleLogout = () => {
		localStorage.removeItem("isLoggedIn");
		localStorage.removeItem("currentUser");
		localStorage.removeItem("currentEmail");
		setIsLoggedIn(false);
	  };

	return (
		<BrowserRouter>
			<Header isLoggedIn={isLoggedIn} onLogout={handleLogout}/>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/shop" element={<Shop />} />
				<Route path="/movie/:id" element={<Movie />} />
				<Route path="/wishlist" element={<Wishlist />} />
				<Route path="/cart" element={<Cart />} />
				<Route
					path="/login"
					element={<Login onLogin={handleLogin} />}
				/>
				<Route path="/register" element={<Register />} />
				<Route path="/dashboard" element={<Dashboard />} />
				<Route path="/orders" element={<Orders />} />
				<Route path="/profile" element={<Profile />} />
				<Route path="*" element={<Error404 />} />
			</Routes>
			<Footer />
		</BrowserRouter>

	);
}

export default App;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLocalStorage } from '@uidotdev/usehooks';

function Header({ isLoggedIn, onLogout }) {
  const [cart, setCart] = useLocalStorage('cart', []);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-green-400 py-6 shadow-md">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo and Brand Name */}
          <Link to="/">
          <div className="flex items-center gap-5">
            <svg
              className="h-10"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 576 512"
            >
              <path d="M0 128C0 92.7 28.7 64 64 64l256 0c35.3 0 64 28.7 64 64l0 256c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zM559.1 99.8c10.4 5.6 16.9 16.4 16.9 28.2l0 256c0 11.8-6.5 22.6-16.9 28.2s-23 5-32.9-1.6l-96-64L416 337.1l0-17.1 0-128 0-17.1 14.2-9.5 96-64c9.8-6.5 22.4-7.2 32.9-1.6z" />
            </svg>
            <span className="text-2xl font-bold">MovieShop</span>
          </div>
          </Link>

          {/* Hamburger Menu Icon */}
          <div>
            <button onClick={toggleMenu} className="text-gray-700 hover:text-blue-600 transition-colors">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Side Panel */}
          <div
            className={`fixed top-0 right-0 h-full w-64 bg-slate-200 shadow-lg transform ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            } transition-transform duration-300 ease-in-out z-50`}
          >
            <div className="p-6">
              {/* Close Button */}
              <button
                onClick={toggleMenu}
                className="absolute top-4 right-4 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Menu Items */}
              <nav className="flex flex-col gap-6">
                <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors" onClick={toggleMenu}>
                  Home
                </Link>
                <Link to="/shop" className="text-gray-700 hover:text-blue-600 transition-colors" onClick={toggleMenu}>
                  Shop
                </Link>
                <Link to="/cart" className="text-gray-700 hover:text-blue-600 transition-colors" onClick={toggleMenu}>
                  Cart ({cart.filter((item) => item?.id).length})
                </Link>
                <Link to="/wishlist" className="text-gray-700 hover:text-blue-600 transition-colors" onClick={toggleMenu}>
                  Wishlist
                </Link>
                {!isLoggedIn ? (
                  <>
                    <Link to="/login" className="text-gray-700 hover:text-blue-600 transition-colors" onClick={toggleMenu}>
                      Login
                    </Link>
                    <Link to="/register" className="text-gray-700 hover:text-blue-600 transition-colors" onClick={toggleMenu}>
                      Register
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors" onClick={toggleMenu}>
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        onLogout();
                        toggleMenu();
                      }}
                      className="text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      Logout
                    </button>
                  </>
                )}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
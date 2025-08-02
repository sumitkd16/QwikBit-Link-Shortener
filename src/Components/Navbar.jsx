// src/components/Navbar.jsx
import React from 'react';
import {useStoreContext} from "../contextApi/ContextApi.jsx";
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { token, logout } = useStoreContext(); // Assuming you have a logout function in your context
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); // Clear the user's authentication state
        navigate('/'); // Redirect to the home page
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50">
            {/* Gradient Dark Background */}
            <div
                className="absolute inset-0 bg-gradient-to-b from-gray-950 via-black to-black pointer-events-none"
                style={{
                    background: `linear-gradient(135deg, #0f172a 0%, #0a0f1d 25%, #0a0c15 50%, #0a0f1d 75%, #0f172a 100%)`,
                }}
            ></div>

            {/* Navbar Content */}
            <div className="relative max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo: Qwikbit with Q & B in Teal Gradient */}
                <div className="flex items-center space-x-1">
          <span className="text-2xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">Q</span>
            <span className="text-gray-200">wik</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-200">B</span>
            <span className="text-gray-200">it</span>
          </span>
                </div>

                {/* Nav Links - All Aligned Horizontally */}
                <div className="flex items-center space-x-8">
                    <a
                        href="/"
                        className="text-gray-300 hover:text-teal-300 transition-colors duration-300 font-medium text-sm tracking-wide px-3 py-2"
                    >
                        Home
                    </a>

                    <a
                        href="/dashboard"
                        className="text-gray-300 hover:text-teal-300 transition-colors duration-300 font-medium text-sm tracking-wide px-3 py-2"
                    >
                        Dashboard
                    </a>

                    {token ? (
                        <button
                            onClick={handleLogout}
                            className="px-5 py-2.5 bg-gradient-to-r from-teal-600/90 to-cyan-600/90 text-gray-100 rounded-full font-semibold text-sm
                           hover:from-teal-500 hover:to-cyan-500 transform hover:scale-105 transition-all duration-300
                           shadow-lg shadow-teal-900/20 border border-teal-800/40 whitespace-nowrap"
                        >
                            Logout
                        </button>
                    ) : (
                        <a
                            href="/register"
                            className="px-5 py-2.5 bg-gradient-to-r from-teal-600/90 to-cyan-600/90 text-gray-100 rounded-full font-semibold text-sm
                           hover:from-teal-500 hover:to-cyan-500 transform hover:scale-105 transition-all duration-300
                           shadow-lg shadow-teal-900/20 border border-teal-800/40 whitespace-nowrap"
                        >
                            Login / Sign Up
                        </a>
                    )}
                </div>
            </div>

            {/* Optional: Soft Underglow Line */}
            <div
                className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-800/40 to-transparent"
            ></div>
        </nav>
    );
};

export default Navbar;
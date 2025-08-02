// src/components/Loader.jsx
import React from 'react';
import { RotatingLines } from 'react-loader-spinner';

function Loader() {
    return (
        <div className="flex justify-center items-center w-full min-h-[400px] py-8">
            <div className="flex flex-col items-center gap-3">
                {/* Gradient Spinner */}
                <RotatingLines
                    visible={true}
                    height="65"
                    width="65"
                    strokeWidth="3"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                    wrapperStyle={{}}
                    strokeColor="url(#teal-cyan-gradient)" // Use SVG gradient
                />

                {/* Optional: Subtle loading text */}
                <p className="text-gray-500 text-sm font-medium">Loading your dashboard...</p>
            </div>

            {/* SVG Gradient Definition */}
            <svg width="0" height="0" className="hidden">
                <defs>
                    <linearGradient id="teal-cyan-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#14b8a6" /> {/* teal-500 */}
                        <stop offset="50%" stopColor="#06b6d4" /> {/* cyan-400 */}
                        <stop offset="100%" stopColor="#0891b2" /> {/* cyan-600 */}
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
}

export default Loader;
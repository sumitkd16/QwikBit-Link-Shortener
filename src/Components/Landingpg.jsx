// src/components/LandingPg.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStoreContext } from '../contextApi/ContextApi'; // Adjust path if needed
import land1 from '../assets/land1.png';
import land2 from '../assets/land2.png';
import land3 from '../assets/land3.png';
import land4 from '../assets/land4.png';
import img from '../assets/img.png';

const Landingpg = () => {
    const navigate = useNavigate();
    const { token } = useStoreContext(); // Get token from context

    // Smart navigation handler
    const handleCTAClick = (e, path) => {
        e.preventDefault();
        navigate(token ? '/dashboard' : path);
    };

    // --- data helpers ---
    const features = [
        { title: 'Simple URL Shortening', desc: 'Turn long, messy links into clean, shareable qwikbits in one click.', icon: '🔗' },
        { title: 'Powerful Analytics', desc: 'Track clicks, geography, devices, and sources in real time.', icon: '📊' },
        { title: 'Enhanced Security', desc: 'Protect your audience with spam detection and link validation.', icon: '🛡️' },
        { title: 'Fast & Reliable', desc: 'Built for speed and uptime — your links load instantly, everywhere.', icon: '⚡' },
    ];

    return (
        <div className="bg-[#0a0c15] text-gray-200 min-h-screen">
            {/* HERO — starts after fixed navbar */}
            <section className="relative min-h-screen flex items-center pt-navbar px-6 overflow-hidden">
                {/* animated orbs */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                {/* content wrapper */}
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto w-full gap-12">
                    {/* LEFT — text content */}
                    <div className="flex-1 space-y-6 text-center lg:text-left">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
            Shorten Track Share
          </span>
                            <br />
                            <span className="text-gray-100">All in One Click</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0">
                            QwikBit turns unwieldy URLs into sleek, secure links and gives you
                            real-time insights on a lightning-fast, privacy-first platform.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                            <a
                                href="/register"
                                onClick={(e) => handleCTAClick(e, '/register')}
                                className="px-8 py-3.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-full
              hover:from-teal-500 hover:to-cyan-500 transform hover:scale-105 transition-all duration-300
              shadow-2xl shadow-teal-900/30 cursor-pointer"
                            >
                                Create Short Link
                            </a>
                            <a
                                href="#features"
                                className="px-8 py-3.5 border border-teal-600/60 text-teal-300 font-semibold rounded-full
              hover:bg-teal-600/10 transition-all duration-300"
                            >
                                Learn More
                            </a>
                        </div>
                    </div>

                    {/* RIGHT — hero image */}
                    <div className="flex-1 relative">
                        <img
                            src={img}
                            alt="Landing illustration"
                            className="w-full max-w-2xl mx-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
                        />

                        {/*<img*/}
                        {/*    src={img}*/}
                        {/*    alt="Landing illustration"*/}
                        {/*    className="w-full max-w-2xl mx-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"*/}
                        {/*/>*/}

                    </div>
                </div>
            </section>

            {/* FEATURE CARDS */}
            <section id="features" className="py-24 px-6">
                <div className="max-w-9xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
                        Powerful Features for&nbsp;
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">Modern Teams</span>
                    </h2>
                    <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
                        Everything you need to manage, track, and share your links with confidence.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((f, i) => (
                            <div
                                key={i}
                                className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center
                           hover:border-teal-700/50 hover:shadow-2xl hover:shadow-teal-900/10
                           transition-all duration-300"
                            >
                                <div className="text-4xl mb-3">{f.icon}</div>
                                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>










            {/* ===== Dashboard Showcase ===== */}
            <section className="py-20 px-6 bg-gradient-to-b from-gray-950 to-black">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-100 mb-6">
                        See Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-200">Dashboard</span> in Action
                    </h2>
                    <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                        Clean, intuitive, and packed with insights — take control of every link.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                    {[
                        {
                            title: 'Link Management',
                            desc: 'Organize, edit, and delete your links with ease. Add custom aliases and tags.',
                            img: land1, // Use imported image
                        },
                        {
                            title: 'Real-Time Analytics',
                            desc: 'Watch clicks roll in — see who’s engaging, where they’re from, and how they found you.',
                            img: land2, // Use imported image
                        },
                        {
                            title: 'Custom Branding',
                            desc: 'Use your domain, logo, and colors to make every link feel like part of your brand.',
                            img: land3, // Use imported image
                        },
                        {
                            title: 'Team Collaboration',
                            desc: 'Invite team members, assign roles, and manage links together — securely.',
                            img: land4, // Use imported image
                        },
                    ].map((card, idx) => (
                        <div
                            key={idx}
                            className="group bg-gray-900/70 border border-gray-800 rounded-xl overflow-hidden hover:border-teal-700/50
                         transition-all duration-300 hover:shadow-2xl hover:shadow-teal-900/10"
                        >
                            <img
                                src={card.img}
                                alt={card.title}
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-100 mb-3">{card.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>















            {/* PRE-FOOTER CTA */}
            <section className="py-24 px-6 bg-gradient-to-b from-gray-950 to-[#0a0c15]">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h2 className="text-4xl md:text-5xl font-bold">
                        Ready to level-up your links?
                    </h2>
                    <p className="text-gray-300 text-lg">
                        Join thousands of creators & teams already shortening with QwikBit.
                    </p>
                    <a
                        href="/register"
                        onClick={(e) => handleCTAClick(e, '/register')}
                        className="inline-block px-10 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-full
                       hover:from-teal-500 hover:to-cyan-500 transition-all duration-300
                       shadow-2xl shadow-teal-900/30 cursor-pointer"
                    >
                        Get Started Free
                    </a>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="border-t border-gray-800 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
                    {/* logo */}
                    <span className="text-2xl font-bold tracking-tighter">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">Q</span>
            <span className="text-gray-100">wik</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">B</span>
            <span className="text-gray-100">it</span>
          </span>
                    {/* links */}
                    <nav className="flex space-x-6 mt-6 md:mt-0">
                        <a href="/" className="text-gray-400 hover:text-teal-300 transition">Home</a>
                        <a href="#features" className="text-gray-400 hover:text-teal-300 transition">Features</a>
                        <a
                            href="/login"
                            onClick={(e) => handleCTAClick(e, '/login')}
                            className="text-gray-400 hover:text-teal-300 transition cursor-pointer"
                        >
                            {token ? 'Go to Dashboard' : 'Login'}
                        </a>
                    </nav>
                    {/* socials */}
                    <div className="flex space-x-5 mt-6 md:mt-0">
                        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-teal-300 text-xl transition">🐦</a>
                        <a href="https://github.com/sumitkd16" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-teal-300 text-xl transition">💼</a>
                        <a href="https://www.linkedin.com/in/sumitkumardutta16/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-teal-300 text-xl transition">🔗</a>
                    </div>
                </div>
                <div className="text-center text-gray-500 text-sm mt-8">
                    &copy; {new Date().getFullYear()} qwikbit. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Landingpg;
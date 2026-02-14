import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

import logo from '../assets/logo.png';

const navLinks = ['Beta Mode', 'Features', 'Pricing', 'Affiliate Program'];

function NavTooltip({ children, text }) {
    return (
        <div className="group relative flex items-center justify-center">
            {children}
            <div className="absolute -bottom-8 scale-0 transition-all rounded bg-black/80 backdrop-blur-md px-2 py-1 text-[10px] text-white font-medium border border-white/10 group-hover:scale-100 whitespace-nowrap z-[100]">
                {text}
            </div>
        </div>
    );
}

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-5xl"
        >
            <div className="relative flex items-center justify-between px-4 py-2.5 rounded-full bg-white/[0.07] border border-white/[0.09] backdrop-blur-xl shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 shrink-0">
                    <img src={logo} alt="AIO Router Logo" className="w-8 h-8 rounded-lg object-contain" />
                    <span className="font-bold text-[16px] tracking-wider bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]">ROUTER</span>
                </a>

                {/* Desktop Links */}
                <ul className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
                    {navLinks.map((link) => (
                        <li key={link}>
                            <NavTooltip text="only for whitelist users">
                                <a
                                    href={`#${link.toLowerCase()}`}
                                    className="block px-4 py-1.5 text-[13px] text-gray-300 hover:text-white transition-colors duration-200 rounded-full hover:bg-white/[0.06] font-medium"
                                    style={{ fontFamily: 'Inter Tight, sans-serif' }}
                                >
                                    {link}
                                </a>
                            </NavTooltip>
                        </li>
                    ))}
                </ul>

                {/* Desktop Auth Buttons */}
                <div className="hidden md:flex items-center gap-2 shrink-0">
                    <NavTooltip text="only for whitelist users">
                        <a
                            href="#"
                            className="px-4 py-1.5 text-[13px] text-gray-300 hover:text-white transition-colors duration-200 font-medium"
                            style={{ fontFamily: 'Inter Tight, sans-serif' }}
                        >
                            Sign Up
                        </a>
                    </NavTooltip>
                    <NavTooltip text="only for whitelist users">
                        <a
                            href="#"
                            className="px-4 py-1.5 text-[13px] bg-white text-black rounded-full font-semibold hover:bg-gray-100 transition-all duration-200 shadow-md shadow-white/10"
                            style={{ fontFamily: 'Inter Tight, sans-serif' }}
                        >
                            Sign In
                        </a>
                    </NavTooltip>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden w-8 h-8 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-2 mx-2 rounded-2xl bg-white/[0.07] border border-white/[0.09] backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.5)] overflow-hidden"
                    >
                        <div className="p-4 flex flex-col gap-1">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05, duration: 0.25 }}
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-4 py-2.5 text-[14px] text-gray-300 hover:text-white hover:bg-white/[0.06] rounded-xl transition-colors font-medium"
                                    style={{ fontFamily: 'Inter Tight, sans-serif' }}
                                >
                                    <div className="flex justify-between items-center w-full">
                                        <span>{link}</span>
                                        <span className="text-[10px] text-gray-500 italic">whitelist only</span>
                                    </div>
                                </motion.a>
                            ))}
                            <div className="mt-3 pt-3 border-t border-white/[0.08] flex flex-col gap-2">
                                <a
                                    href="#"
                                    className="block text-center px-4 py-2.5 text-[14px] text-gray-300 hover:text-white transition-colors font-medium rounded-xl hover:bg-white/[0.06]"
                                    style={{ fontFamily: 'Inter Tight, sans-serif' }}
                                >
                                    Sign Up (whitelist only)
                                </a>
                                <a
                                    href="#"
                                    className="block text-center px-4 py-2.5 text-[14px] bg-white text-black rounded-xl font-semibold hover:bg-gray-100 transition-all"
                                    style={{ fontFamily: 'Inter Tight, sans-serif' }}
                                >
                                    Sign In (whitelist only)
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden pt-20">
            {/* Background Gradients */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[128px] animate-pulse delay-1000" />
            </div>

            <div className="max-w-7xl mx-auto text-center z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md mb-8"
                    >
                        <Sparkles size={16} className="text-purple-400" />
                        <span className="text-sm font-medium text-purple-200">New Collection 2026</span>
                    </motion.div>

                    <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-tight">
                        <span className="text-white">Redefine Your</span>
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 animate-gradient-x">
                            Shopping Style
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                        Experience the future of e-commerce. Curated collections,
                        premium brands, and a seamless shopping journey designed for you.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link to="/shop">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-8 py-4 bg-white text-gray-900 font-bold rounded-full overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-shadow"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <span className="relative z-10 flex items-center gap-2">
                                    Start Shopping <ArrowRight size={20} />
                                </span>
                            </motion.button>
                        </Link>

                        <button
                            onClick={() => document.getElementById('trending').scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 rounded-full font-semibold text-white border border-white/10 hover:bg-white/5 transition-colors backdrop-blur-sm"
                        >
                            View Collection
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/3 left-10 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-transparent rounded-2xl rotate-12 backdrop-blur-sm border border-white/5 hidden lg:block"
            />
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 right-10 w-32 h-32 bg-gradient-to-tl from-pink-500/20 to-transparent rounded-full backdrop-blur-sm border border-white/5 hidden lg:block"
            />
        </section>
    );
};

export default HeroSection;

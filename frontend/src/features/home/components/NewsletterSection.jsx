import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const NewsletterSection = () => {
    return (
        <section className="py-24 px-4">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-[2.5rem] overflow-hidden p-8 md:p-16 text-center bg-gradient-to-br from-purple-900/50 to-gray-900 border border-purple-500/20"
                >
                    {/* Background Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-purple-500/10 blur-[100px] pointer-events-none" />

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Stay Ahead of the <span className="text-pink-400">Trends</span>
                        </h2>
                        <p className="text-gray-300 max-w-xl mx-auto mb-10 text-lg">
                            Subscribe to our newsletter for exclusive drops, early access to sales, and premium styling tips.
                        </p>

                        <form onSubmit={(e) => e.preventDefault()} className="max-w-md mx-auto relative">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="w-full bg-gray-900/80 border border-gray-700 rounded-full py-4 pl-6 pr-36 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-gray-500"
                            />
                            <button
                                type="submit"
                                className="absolute right-1.5 top-1.5 bottom-1.5 bg-white text-gray-900 rounded-full px-6 font-bold hover:bg-gray-100 transition-colors flex items-center gap-2"
                            >
                                <span className="hidden sm:inline">Subscribe</span>
                                <Send size={18} className="sm:hidden" />
                            </button>
                        </form>

                        <p className="mt-6 text-sm text-gray-500">
                            We respect your privacy. Unsubscribe at any time.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default NewsletterSection;

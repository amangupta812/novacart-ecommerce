import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Truck, Clock, Headphones } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 max-w-screen-xl mx-auto">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-3xl mx-auto mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About NovaCart</h1>
                <p className="text-xl text-gray-400 leading-relaxed">
                    We are on a mission to redefine the e-commerce experience. NovaCart brings you premium products, seamless shopping, and unparalleled customer service.
                </p>
            </motion.div>

            {/* Values Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                {[
                    { icon: Shield, title: "Secure Payments", desc: "Your transactions are 100% safe." },
                    { icon: Truck, title: "Fast Shipping", desc: "Get your products quickly and reliably." },
                    { icon: Clock, title: "24/7 Support", desc: "We're here to help anytime." },
                    { icon: Headphones, title: "Premium Quality", desc: "Only the best products for you." }
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-800/40 backdrop-blur-sm border border-gray-700 p-8 rounded-2xl text-center group hover:bg-gray-800/60 transition"
                    >
                        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/30 transition">
                            <item.icon size={32} className="text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className="text-gray-400">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* Story Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-800/30 border border-gray-700 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center"
            >
                <div className="md:w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Our Team"
                        className="rounded-2xl object-cover h-80 w-full"
                    />
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-3xl font-bold text-white mb-6">Our Journey</h2>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                        Started in 2024, NovaCart was born out of a simple idea: shopping should be effortless and enjoyable. We've grown from a small startup to a comprehensive platform, constantly innovating to serve you better.
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                        Our team is dedicated to curating the best products, ensuring high quality, and providing a platform that respects your time and security. Welcome to the future of retail.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default About;

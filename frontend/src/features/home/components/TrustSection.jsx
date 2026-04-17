import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Users } from 'lucide-react';

const TrustSection = () => {
    const features = [
        {
            icon: Truck,
            title: "Free Global Shipping",
            desc: "On all orders over $150. Tracked & insured delivery."
        },
        {
            icon: ShieldCheck,
            title: "Secure Payments",
            desc: "Encrypted transactions with 100% money-back guarantee."
        },
        {
            icon: Users,
            title: "10k+ Happy Customers",
            desc: "Join our community of premium shoppers worldwide."
        }
    ];

    return (
        <section className="py-24 px-4 bg-gray-900/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            whileHover={{ y: -5 }}
                            className="p-8 rounded-3xl bg-gray-800/40 border border-gray-700/50 hover:bg-gray-800/60 transition-colors group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-gray-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/10">
                                <feature.icon size={28} className="text-purple-400 group-hover:text-pink-400 transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustSection;

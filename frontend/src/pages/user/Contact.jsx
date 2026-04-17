import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setSubmitStatus(null), 3000);
        }, 1500);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 max-w-screen-xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-3xl mx-auto mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact Us</h1>
                <p className="text-xl text-gray-400">
                    We'd love to hear from you. Please fill out the form below or reach out to us using the contact details provided.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-8 md:col-span-1"
                >
                    <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex items-start gap-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                            <MapPin className="text-primary" size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1">Our Office</h3>
                            <p className="text-gray-400">123 Innovation Drive<br />Tech City, TC 90210</p>
                        </div>
                    </div>

                    <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex items-start gap-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                            <Phone className="text-primary" size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1">Phone</h3>
                            <p className="text-gray-400">+1 (555) 123-4567<br />Mon-Fri 9am-6pm EST</p>
                        </div>
                    </div>

                    <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex items-start gap-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                            <Mail className="text-primary" size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                            <p className="text-gray-400">support@novacart.com<br />sales@novacart.com</p>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="md:col-span-2 bg-gray-800/30 border border-gray-700 p-8 rounded-3xl"
                >
                    <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none transition"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none transition"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none transition resize-none"
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {isSubmitting ? 'Sending...' : <><Send size={20} /> Send Message</>}
                        </button>
                        {submitStatus === 'success' && (
                            <p className="text-green-400 text-center mt-4">Message sent successfully! We'll be in touch soon.</p>
                        )}
                        {submitStatus === 'error' && (
                            <p className="text-red-400 text-center mt-4">Failed to send message. Please try again.</p>
                        )}
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;

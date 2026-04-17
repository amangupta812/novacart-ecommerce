import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-dark border-t border-light/10 pt-16 pb-8">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center space-x-3 mb-4">
                            <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">
                                Nova<span className="text-primary">Cart</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm mb-4">
                            Premium e-commerce experience with modern design and seamless shopping.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link to="/shop" className="hover:text-primary transition-colors">Shop</Link></li>
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                            <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Categories</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link to="/shop?category=electronics" className="hover:text-primary transition-colors">Electronics</Link></li>
                            <li><Link to="/shop?category=fashion" className="hover:text-primary transition-colors">Fashion</Link></li>
                            <li><Link to="/shop?category=home" className="hover:text-primary transition-colors">Home & Living</Link></li>
                            <li><Link to="/shop?category=accessories" className="hover:text-primary transition-colors">Accessories</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="flex items-center space-x-3">
                                <MapPin size={18} className="text-primary" />
                                <span>123 Innovation Dr, Tech City, TC 90210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-primary" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-primary" />
                                <span>support@novacart.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-light/10 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} NovaCart. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { cart, clearCart } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        clearCart();
        navigate('/');
    };

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="fixed w-full z-50 top-0 start-0 border-b border-light/10 bg-dark/80 backdrop-blur-md">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">
                        Nova<span className="text-primary">Cart</span>
                    </span>
                </Link>

                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse items-center">
                    <Link to="/cart" className="relative p-2 text-gray-400 hover:text-white transition-colors">
                        <ShoppingCart size={24} />
                        <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-secondary rounded-full">
                            {cartCount}
                        </span>
                    </Link>

                    {user ? (
                        <div className="hidden md:flex items-center gap-4 ml-4">
                            {user.role === 'admin' && (
                                <Link to="/admin" className="text-white hover:text-primary font-medium transition-colors">Dashboard</Link>
                            )}
                            <Link to="/profile" className="text-gray-300 hover:text-white text-sm transition-colors">
                                Hi, {user.name.split(' ')[0]}
                            </Link>
                            <Link to="/orders" className="text-gray-300 hover:text-white text-sm transition-colors">Orders</Link>
                            <button onClick={handleLogout} className="text-gray-400 hover:text-white text-sm transition-colors">Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" className="hidden md:block ml-4 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 focus:ring-4 focus:outline-none focus:ring-primary/30 transition-all">
                            Login
                        </Link>
                    )}

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600 ml-2"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                <div className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? 'block' : 'hidden'}`}>
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-700 rounded-lg bg-gray-800/50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent">
                        <li>
                            <Link to="/" className="block py-2 px-3 text-white bg-primary md:bg-transparent md:text-primary md:p-0" aria-current="page">Home</Link>
                        </li>
                        <li>
                            <Link to="/shop" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-primary md:p-0 transition-colors">Shop</Link>
                        </li>
                        <li>
                            <Link to="/about" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-primary md:p-0 transition-colors">About</Link>
                        </li>
                        <li>
                            <Link to="/contact" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-primary md:p-0 transition-colors">Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

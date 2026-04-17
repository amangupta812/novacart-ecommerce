import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import categoryService from '../../categories/categoryService';

// Default images mapped by slug keywords roughly
const defaultImages = {
    clothes: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    fashion: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    shoes: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    apparel: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    electronics: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    tech: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    sports: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    accessories: "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    lifestyle: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    fallback: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
};

const getColSpan = (index) => {
    // Layout pattern: large, small, small, large
    const pos = index % 4;
    return pos === 0 || pos === 3 ? "md:col-span-2" : "md:col-span-1";
};

const CategorySection = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await categoryService.getAllCategories();
                // Filter out empty or duplicate if needed, but we trust the backend
                setCategories(data);
            } catch (error) {
                console.error("Failed to load categories for homepage", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (loading) {
        return (
            <div className="py-24 px-4 flex justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        );
    }

    if (categories.length === 0) return null;

    // Show up to 6 categories on the homepage
    const displayCategories = categories.slice(0, 6);

    return (
        <section className="py-24 px-4">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-white text-center mb-16"
                >
                    Shop by <span className="text-purple-400">Category</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {displayCategories.map((cat, idx) => {
                        let imageUrl = cat.image;
                        if (!imageUrl) {
                            const slugKey = cat.slug?.toLowerCase() || cat.name?.toLowerCase() || '';
                            const matchedKey = Object.keys(defaultImages).find(key => slugKey.includes(key));
                            imageUrl = matchedKey ? defaultImages[matchedKey] : defaultImages.fallback;
                        }

                        // We optionally use slug, otherwise fallback to name
                        const urlParam = cat.slug || cat.name;

                        return (
                            <motion.div
                                key={cat._id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                whileHover={{ scale: 0.98 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className={`relative rounded-3xl overflow-hidden group cursor-pointer ${getColSpan(idx)}`}
                            >
                                <Link to={`/shop?category=${encodeURIComponent(urlParam)}`} className="block w-full h-full">
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                                    <img
                                        src={imageUrl}
                                        alt={cat.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute bottom-0 left-0 p-8 z-20">
                                        <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
                                        <div className="h-1 w-12 bg-purple-500 rounded-full group-hover:w-24 transition-all duration-300" />
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default CategorySection;

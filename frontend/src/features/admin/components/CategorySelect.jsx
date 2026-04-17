import React, { useEffect, useState } from 'react';
import categoryService from '../../categories/categoryService';

const CategorySelect = ({ value, onChange, error }) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await categoryService.getAllCategories();
                setCategories(data);
            } catch (err) {
                console.error("Failed to load categories", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    if (loading) return <div className="h-10 bg-gray-700 rounded-lg animate-pulse" />;

    return (
        <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`w-full bg-gray-900 border ${error ? 'border-red-500' : 'border-gray-700'} rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary outline-none transition-all`}
            >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                        {cat.parentCategory ? `-- ${cat.name}` : cat.name}
                    </option>
                ))}
            </select>
            {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
        </div>
    );
};

export default CategorySelect;

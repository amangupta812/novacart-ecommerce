import React from 'react';
import { Trash2 } from 'lucide-react';

const ProductList = ({ products, handleDeleteProduct }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => {
                // Backward compatibility
                const image = product.images?.[0]?.url || product.image || 'https://via.placeholder.com/300';
                const price = product.finalPrice || product.price || product.basePrice || 0;
                const stock = product.stockQuantity !== undefined ? product.stockQuantity : product.stock;

                return (
                    <div key={product._id} className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden group">
                        <div className="h-48 overflow-hidden relative">
                            <img src={image} alt={product.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                            <button
                                onClick={() => handleDeleteProduct(product._id)}
                                className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <div className="p-4">
                            <h3 className="text-white font-bold truncate mb-1">{product.title}</h3>
                            <div className="flex justify-between items-center">
                                <span className="text-primary font-bold">${Number(price).toFixed(2)}</span>
                                <span className={`text-xs ${stock < 10 ? 'text-red-400' : 'text-gray-500'}`}>
                                    {stock} in stock
                                </span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ProductList;

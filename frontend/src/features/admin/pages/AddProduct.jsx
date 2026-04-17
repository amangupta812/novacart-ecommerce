import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import productService from '../../../features/products/productService';
import CategorySelect from '../components/CategorySelect';

// 🔹 Zod Schema for Validation
const productSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    brand: z.string().optional(),
    shortDescription: z.string().max(200, "Short description too long").optional(),
    fullDescription: z.string().optional(),
    basePrice: z.number().min(0, "Price cannot be negative"),
    discountPercentage: z.number().min(0).max(100).default(0),
    taxPercentage: z.number().min(0).max(100).default(0),
    sku: z.string().min(3, "SKU is required"),
    stockQuantity: z.number().min(0, "Stock cannot be negative"),
    category: z.string().min(1, "Category is required"),
    images: z.array(z.object({
        url: z.string().url("Invalid image URL"),
        isPrimary: z.boolean().default(false)
    })).min(1, "At least one image is required"),
    status: z.enum(["draft", "published", "archived"]).default("draft"),
    isFeatured: z.boolean().default(false),
});

const AddProduct = () => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register, control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
        resolver: zodResolver(productSchema),
        defaultValues: {
            title: '',
            brand: 'Generic',
            basePrice: 0,
            discountPercentage: 0,
            taxPercentage: 0,
            stockQuantity: 0,
            sku: '',
            status: 'draft',
            isFeatured: false,
            images: [{ url: '', isPrimary: true }]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "images"
    });

    // Calculate final price for preview
    const basePrice = watch('basePrice');
    const discount = watch('discountPercentage');
    const tax = watch('taxPercentage');
    const finalPrice = (basePrice - (basePrice * discount / 100)) * (1 + tax / 100);

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            await productService.createProduct(data);
            navigate('/admin/products');
        } catch (error) {
            console.error("Failed to create product", error);
            alert("Failed to create product: " + (error.response?.data?.message || error.message));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto pb-20">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/admin/products')} className="p-2 hover:bg-gray-800 rounded-full transition">
                        <ArrowLeft size={24} className="text-gray-400" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-white">Add New Product</h1>
                        <p className="text-gray-400">Create a new product for your store</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button type="button" onClick={() => navigate('/admin/products')} className="px-6 py-2.5 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 transition">
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit(onSubmit)}
                        disabled={isSubmitting}
                        className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold flex items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Saving...' : <><Save size={18} /> Save Product</>}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Basic Info */}
                    <section className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold text-white mb-6">Basic Information</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Product Title</label>
                                <input {...register('title')} type="text" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. Premium Leather Jacket" />
                                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Brand</label>
                                    <input {...register('brand')} type="text" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" />
                                </div>
                                <CategorySelect
                                    value={watch('category')}
                                    onChange={(val) => setValue('category', val, { shouldValidate: true })}
                                    error={errors.category}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Short Description</label>
                                <textarea {...register('shortDescription')} rows="2" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="Brief summary for cards..." />
                                {errors.shortDescription && <p className="text-red-500 text-xs mt-1">{errors.shortDescription.message}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Full Description</label>
                                <textarea {...register('fullDescription')} rows="6" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="Detailed product features..." />
                            </div>
                        </div>
                    </section>

                    {/* Media */}
                    <section className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold text-white mb-6">Product Media</h2>
                        <div className="space-y-4">
                            {fields.map((field, index) => (
                                <div key={field.id} className="flex gap-4 items-start">
                                    <div className="flex-1">
                                        <div className="flex gap-2">
                                            <div className="relative flex-1">
                                                <ImageIcon size={18} className="absolute left-3 top-3.5 text-gray-500" />
                                                <input
                                                    {...register(`images.${index}.url`)}
                                                    type="text"
                                                    placeholder="https://..."
                                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 pl-10 text-white focus:ring-2 focus:ring-primary outline-none"
                                                />
                                            </div>
                                            <button type="button" onClick={() => remove(index)} className="p-3 text-red-500 hover:bg-red-500/10 rounded-lg transition">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                        {errors.images?.[index]?.url && <p className="text-red-500 text-xs mt-1">{errors.images[index].url.message}</p>}
                                    </div>
                                    <div className="w-20 pt-3 flex justify-center">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                value={index}
                                                {...register("primaryImageIndex")}
                                                onChange={() => {
                                                    fields.forEach((_, i) => setValue(`images.${i}.isPrimary`, i === index));
                                                }}
                                                checked={watch(`images.${index}.isPrimary`)}
                                                className="accent-primary"
                                            />
                                            <span className="text-xs text-gray-400">Primary</span>
                                        </label>
                                    </div>
                                </div>
                            ))}
                            <button type="button" onClick={() => append({ url: '', isPrimary: false })} className="text-primary hover:text-primary/80 font-medium text-sm flex items-center gap-1">
                                <Plus size={16} /> Add Another Image
                            </button>
                            {errors.images && <p className="text-red-500 text-xs">{errors.images.message}</p>}
                        </div>
                    </section>

                    {/* Inventory */}
                    <section className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold text-white mb-6">Inventory</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">SKU</label>
                                <input {...register('sku')} type="text" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" />
                                {errors.sku && <p className="text-red-500 text-xs mt-1">{errors.sku.message}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Stock Quantity</label>
                                <input {...register('stockQuantity', { valueAsNumber: true })} type="number" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" />
                                {errors.stockQuantity && <p className="text-red-500 text-xs mt-1">{errors.stockQuantity.message}</p>}
                            </div>
                        </div>
                    </section>
                </div>

                {/* Right Column - Pricing & Status */}
                <div className="space-y-6">
                    {/* Pricing */}
                    <section className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold text-white mb-6">Pricing</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Base Price ($)</label>
                                <input {...register('basePrice', { valueAsNumber: true })} type="number" step="0.01" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Discount (%)</label>
                                    <input {...register('discountPercentage', { valueAsNumber: true })} type="number" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Tax (%)</label>
                                    <input {...register('taxPercentage', { valueAsNumber: true })} type="number" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-700">
                                <div className="flex justify-between items-center text-gray-400">
                                    <span>Final Price:</span>
                                    <span className="text-2xl font-bold text-green-400">${finalPrice.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Status */}
                    <section className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold text-white mb-6">Status</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Product Status</label>
                                <select {...register('status')} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none">
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                    <option value="archived">Archived</option>
                                </select>
                            </div>
                            <div className="flex items-center gap-3">
                                <input {...register('isFeatured')} type="checkbox" className="w-5 h-5 accent-primary rounded cursor-pointer" />
                                <label className="text-white cursor-pointer select-none">Mark as Featured Product</label>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;

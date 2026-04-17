const mongoose = require("mongoose");
const slugify = require("slugify");

const productSchema = new mongoose.Schema(
    {
        // 1. Basic Info
        title: {
            type: String,
            required: [true, "Product title is required"],
            trim: true,
        },
        slug: {
            type: String,
            unique: true,
            index: true,
        },
        brand: {
            type: String,
            default: "Generic",
        },
        shortDescription: {
            type: String,
            maxlength: [200, "Short description cannot exceed 200 characters"],
        },
        fullDescription: {
            type: String, // Rich text content
        },

        // 2. Pricing
        basePrice: {
            type: Number,
            required: [true, "Base price is required"],
            min: 0,
        },
        discountPercentage: {
            type: Number,
            default: 0,
            min: 0,
            max: 100,
        },
        taxPercentage: {
            type: Number,
            default: 0,
            min: 0,
            max: 100,
        },
        finalPrice: {
            type: Number, // Calculated: Base - Discount + Tax
        },
        currency: {
            type: String,
            default: "USD",
            enum: ["USD", "INR", "EUR"],
        },

        // 3. Inventory
        sku: {
            type: String,
            unique: true,
            required: [true, "SKU is required"],
        },
        stockQuantity: {
            type: Number,
            required: [true, "Stock quantity is required"],
            min: 0,
        },
        lowStockThreshold: {
            type: Number,
            default: 5,
        },
        trackInventory: {
            type: Boolean,
            default: true,
        },
        allowBackorder: {
            type: Boolean,
            default: false,
        },

        // 4. Media
        images: [
            {
                url: { type: String, required: true },
                isPrimary: { type: Boolean, default: false },
            },
        ],

        // 5. Category
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: [true, "Product category is required"],
        },
        subcategory: {
            type: String, // Keeping loose for now, can be ObjectId later
        },

        // 6. Status & Rating
        status: {
            type: String,
            enum: ["draft", "published", "archived"],
            default: "draft",
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
        rating: {
            type: Number,
            default: 0,
        },
        numReviews: {
            type: Number,
            default: 0,
        },

        // 7. SEO
        metaTitle: String,
        metaDescription: String,

        // 8. System
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    { timestamps: true }
);

// 🔹 Pre-save Middleware (async for Mongoose v9 compatibility)
productSchema.pre("save", async function () {
    // 1. Generate Slug
    if (this.isModified("title") && !this.slug) {
        this.slug = slugify(this.title, { lower: true, strict: true });
    }

    // 2. Calculate Final Price
    if (this.isModified("basePrice") || this.isModified("discountPercentage") || this.isModified("taxPercentage")) {
        const discountAmount = (this.basePrice * this.discountPercentage) / 100;
        const priceAfterDiscount = this.basePrice - discountAmount;
        const taxAmount = (priceAfterDiscount * this.taxPercentage) / 100;
        this.finalPrice = Math.round((priceAfterDiscount + taxAmount) * 100) / 100; // Round to 2 decimals
    }

    // 3. Set Primary Image if not set
    if (this.images && this.images.length > 0) {
        const hasPrimary = this.images.some(img => img.isPrimary);
        if (!hasPrimary) {
            this.images[0].isPrimary = true;
        }
    }
});

// Backward compatibility (Virtuals)
productSchema.virtual("price").get(function () {
    return this.finalPrice || this.basePrice;
});

productSchema.virtual("description").get(function () {
    return this.shortDescription || this.fullDescription;
});

// Ensure virtuals are included in JSON
productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);

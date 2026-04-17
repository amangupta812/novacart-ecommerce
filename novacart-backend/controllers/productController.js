const Product = require("../models/Product");

// 🔹 Create Product (Admin)
exports.createProduct = async (req, res) => {
    try {
        // Prepare data from request body
        // Ensure images is an array
        let images = req.body.images;
        if (typeof images === 'string') {
            images = [{ url: images, isPrimary: true }];
        }

        const productData = {
            ...req.body,
            images: images || [],
            createdBy: req.user.id,
        };

        const product = await Product.create(productData);
        res.status(201).json(product);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "Product with this title or slug already exists" });
        }
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Get All Products (with Filtering & Pagination)
exports.getProducts = async (req, res) => {
    try {
        const { keyword, category, minPrice, maxPrice, brand, sort } = req.query;

        // Build Query
        let query = {};

        // Search by Title or Description
        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: "i" } },
                { shortDescription: { $regex: keyword, $options: "i" } },
                { fullDescription: { $regex: keyword, $options: "i" } },
            ];
        }

        // Filter by Category
        if (category) {
            query.category = category;
        }

        // Filter by Brand
        if (brand) {
            query.brand = brand;
        }

        // Filter by Price Range
        if (minPrice || maxPrice) {
            query.finalPrice = {};
            if (minPrice) query.finalPrice.$gte = Number(minPrice);
            if (maxPrice) query.finalPrice.$lte = Number(maxPrice);
        }

        // Filter by Status (Only show published for public APIs - assume admin might want all)
        // For now, let's just return all, frontend can filter or we add a separate admin endpoint
        // query.status = 'published'; 

        // Sorting
        let sortOption = { createdAt: -1 }; // Default: Newest first
        if (sort === "price_asc") sortOption = { finalPrice: 1 };
        if (sort === "price_desc") sortOption = { finalPrice: -1 };
        if (sort === "rating") sortOption = { rating: -1 };

        const products = await Product.find(query)
            .populate("category", "name slug")
            .sort(sortOption);

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Get Single Product
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate("category", "name slug parentCategory")
            .populate("createdBy", "name");

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Update Product (Admin)
exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Update fields
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { ...req.body }, // Logic for slug/price recalc handles in pre-save? 
            // NOTE: findByIdAndUpdate DOES NOT trigger save middleware by default.
            // But we need it for slug and price calculation.
            // So better to merge and save.
        );

        // To trigger middleware, we should manually update and save
        Object.assign(product, req.body);
        await product.save();

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Delete Product (Admin)
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

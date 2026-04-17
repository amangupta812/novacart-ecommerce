const Category = require("../models/Category");

// 🔹 Create Category (Admin)
exports.createCategory = async (req, res) => {
    try {
        const { name, description, parentCategory, image, displayOrder } = req.body;

        const category = await Category.create({
            name,
            description,
            parentCategory: parentCategory || null,
            image,
            displayOrder,
            createdBy: req.user.id,
        });

        res.status(201).json(category);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "Category already exists" });
        }
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Get All Categories
exports.getCategories = async (req, res) => {
    try {
        const categories = await Category.find()
            .populate("parentCategory", "name slug")
            .sort({ displayOrder: 1, name: 1 });

        // Build hierarchy tree if needed, for now returning flat list with populated parent
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Get Single Category
exports.getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id).populate("parentCategory", "name slug");
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.json(category);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Update Category (Admin)
exports.updateCategory = async (req, res) => {
    try {
        const { name, description, parentCategory, image, isActive, displayOrder } = req.body;

        // Prevent circular dependency (category cannot be its own parent)
        if (parentCategory && parentCategory === req.params.id) {
            return res.status(400).json({ message: "Category cannot be its own parent" });
        }

        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        category.name = name || category.name;
        category.description = description || category.description;
        category.parentCategory = parentCategory !== undefined ? parentCategory : category.parentCategory;
        category.image = image || category.image;
        category.isActive = isActive !== undefined ? isActive : category.isActive;
        category.displayOrder = displayOrder !== undefined ? displayOrder : category.displayOrder;

        const updatedCategory = await category.save();
        res.json(updatedCategory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Delete Category (Admin)
exports.deleteCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        // Check if category has subcategories (optional safety check)
        const hasChildren = await Category.findOne({ parentCategory: req.params.id });
        if (hasChildren) {
            return res.status(400).json({ message: "Cannot delete category with subcategories" });
        }

        await category.deleteOne();
        res.json({ message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const connectDB = require("./config/db");

dotenv.config();

const seedAdmin = async () => {
    try {
        await connectDB();

        const adminEmail = process.env.ADMIN_EMAIL;
        const userExists = await User.findOne({ email: adminEmail });

        if (userExists) {
            console.log("Admin user already exists");
            process.exit();
        }

        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

        await User.create({
            name: "Admin User",
            email: adminEmail,
            password: hashedPassword,
            role: "admin",
        });

        console.log("Admin user created successfully");
        console.log(`Email: ${adminEmail}`);
        console.log(`Password: ${process.env.ADMIN_PASSWORD}`);
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedAdmin();

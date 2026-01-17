const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error("❌ MONGODB_URI is missing in .env.local");
    process.exit(1);
}

const UserSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        role: { type: String, enum: ["user", "admin"], default: "user" },
        isPremium: { type: Boolean, default: false },
        isBlocked: { type: Boolean, default: false }
    },
    { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

async function seed() {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(MONGODB_URI);
        console.log("✅ Connected");

        const existingAdmin = await User.findOne({ email: 'admin@example.com' });

        if (existingAdmin) {
            console.log("⚠️  Admin account already exists.");
            // Optional: Update password
            const hashedPassword = await bcrypt.hash("admin123", 10);
            existingAdmin.password = hashedPassword;
            existingAdmin.role = 'admin'; // Ensure role
            await existingAdmin.save();
            console.log("🔄 Updated existing admin credentials to 'admin123'");
        } else {
            console.log("Creating new admin...");
            const hashedPassword = await bcrypt.hash("admin123", 10);
            await User.create({
                name: "Super Admin",
                email: "admin@example.com",
                password: hashedPassword,
                role: "admin",
                isPremium: true
            });
            console.log("✅ Admin created: admin@example.com / admin123");
        }

        process.exit(0);
    } catch (error) {
        console.error("❌ Seed Error:", error);
        process.exit(1);
    }
}

seed();

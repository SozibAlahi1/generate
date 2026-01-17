import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    // Check if an admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      // Reset password to ensure they can login
      const hashedPassword = await bcrypt.hash("admin123", 10);
      existingAdmin.password = hashedPassword;
      existingAdmin.role = 'admin';
      await existingAdmin.save();

      return NextResponse.json({
        message: "Admin account exists. Password reset to 'admin123'.",
        credentials: {
          email: "admin@example.com",
          password: "admin123"
        }
      });
    }

    // Create default admin
    const hashedPassword = await bcrypt.hash("admin123", 10);

    const newAdmin = await User.create({
      name: "Super Admin",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
      isPremium: true
    });

    return NextResponse.json({
      message: "Admin account created successfully!",
      credentials: {
        email: "admin@example.com",
        password: "admin123"
      }
    });

  } catch (error: any) {
    return NextResponse.json({ message: "Error creating admin", error: error.message }, { status: 500 });
  }
}

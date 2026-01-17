import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    // Find the first user or specific email if we knew it
    const user = await User.findOne({});

    if (!user) {
      return NextResponse.json({ message: "No users found. Please register an account first." }, { status: 404 });
    }

    user.role = 'admin';
    await user.save();

    return NextResponse.json({ message: `Success! User ${user.email} is now an Admin. Please logout and login again to see the Admin Panel.` });

  } catch (error) {
    return NextResponse.json({ message: "Error", error }, { status: 500 });
  }
}

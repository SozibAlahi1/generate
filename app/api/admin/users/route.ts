import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function PATCH(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        console.log("Admin Action Session:", JSON.stringify(session, null, 2));

        // @ts-ignore
        if (session?.user?.role !== 'admin') {
            console.log("Unauthorized: Role is", session?.user?.role);
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { userId, action } = await req.json();
        await connectDB();

        const user = await User.findById(userId);
        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

        if (action === 'block') user.isBlocked = true;
        if (action === 'unblock') user.isBlocked = false;
        if (action === 'promote') user.role = 'admin';
        if (action === 'demote') user.role = 'user';
        if (action === 'premium') user.isPremium = true;
        if (action === 'revoke_premium') user.isPremium = false;

        await user.save();
        return NextResponse.json({ success: true });

    } catch (error) {
        return NextResponse.json({ error: "Action failed" }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        // @ts-ignore
        if (session?.user?.role !== 'admin') {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('id');

        await connectDB();
        await User.findByIdAndDelete(userId);

        return NextResponse.json({ success: true });

    } catch (error) {
        return NextResponse.json({ error: "Delete failed" }, { status: 500 });
    }
}

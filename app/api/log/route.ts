import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import ActivityLog from "@/models/ActivityLog";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        const body = await req.json();

        await connectDB();

        await ActivityLog.create({
            // @ts-ignore
            userId: session?.user?.id || null, // Logs as anonymous if not logged in
            action: body.action || "convert",
            fileName: body.fileName,
            fileSize: body.fileSize,
            format: body.format,
        });

        return NextResponse.json({ success: true });

    } catch (error) {
        return NextResponse.json({ error: "Failed to log" }, { status: 500 });
    }
}

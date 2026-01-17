import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import SystemConfig from "@/models/SystemConfig";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await connectDB();
        let config = await SystemConfig.findOne().lean();

        if (!config) {
            config = await SystemConfig.create({});
            config = config.toObject(); // If created, make it object
        }

        // @ts-ignore
        const mergedConfig = {
            ...config,
            // @ts-ignore
            freeLimit: config.freeLimit ?? 5,
            // @ts-ignore
            premiumLimit: config.premiumLimit ?? 1000,
            // @ts-ignore
            maintenanceMode: config.maintenanceMode ?? false,
            // @ts-ignore
            announcement: config.announcement || ""
        };

        return NextResponse.json(mergedConfig);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch config" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        // @ts-ignore
        if (session?.user?.role !== 'admin') {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        await connectDB();

        const updatedConfig = await SystemConfig.findOneAndUpdate(
            {},
            { $set: body },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );

        return NextResponse.json({ success: true, config: updatedConfig });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to update config" }, { status: 500 });
    }
}

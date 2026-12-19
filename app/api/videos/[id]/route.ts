import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { auth } from "@clerk/nextjs/server";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;

        await prisma.video.delete({
            where: { id },
        });

        return NextResponse.json({ message: "Video deleted successfully" }, { status: 200 });
    } catch (error) {
        console.log("Delete video failed", error);
        return NextResponse.json({ error: "Failed to delete video" }, { status: 500 });
    }
}

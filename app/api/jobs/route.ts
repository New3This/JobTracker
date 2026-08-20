import { getCurrentUser } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { NextResponse, NextRequest } from "next/server";

export async function POST(req : NextRequest) {
    const {status, position, salary, company, desc, tag, url} = await req.json();
    const user = getCurrentUser(req);

    if (!user) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 }
        );
    }
    try {
        const job = await prisma.job.create({
            data: {
                status: status,
                position: position,
                salary: salary || null,
                company: company,
                description: desc || null,
                tag: tag || null,
                url: url || null,
                userId: Number(user.id),
            }
        });

        return NextResponse.json(job);
    }

    catch (err) {
        console.log(user);
        return NextResponse.json(
            { error: "Failed to create job" },
            { status: 500 }
        );
    }

}


export async function GET(req: NextRequest) {
    const loggedUser = await getCurrentUser(req);

    // give array response so no job.filter error (caused by getting non-array obj from un-logged users)
    if (!loggedUser) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 }
        );
    }

    const job = await prisma.job.findMany({
        where: {
            userId: loggedUser.id
        }
    });

    return NextResponse.json(job);
}


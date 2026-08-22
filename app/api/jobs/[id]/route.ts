import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(_request: Request, { params } : { params : Promise<{id: string}>}) {
    const {id} = await params;
    const jobId = parseInt(id);

    const deletedJob = await prisma.job.delete ({
        where: {id : jobId}
    })

    return NextResponse.json(deletedJob, {status:200});
}

export async function PATCH(request: Request, { params } : { params : Promise<{ id: string }> }) {
    const { id } = await params;

    const jobId = parseInt(id);

    const { status, position, salary, company, desc, location, tag, url } = await request.json();

    const updated = await prisma.job.update({
        where: { id: jobId },
        data: {
            status,
            position,
            salary: salary || undefined,
            company,
            description: desc || undefined,
            location: location || undefined,
            tag: tag || undefined,
            url: url || undefined,
        },
    });
    
    return NextResponse.json(updated, { status: 200 });
}

import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { createToken } from "@/app/lib/jwt";

export async function POST(request: Request) {
    const {username, email, password} = await request.json();

    const existingUser = await prisma.user.findFirst({
        where: {
            OR: [
                {
                    username
                },
                {
                    email
                }
            ]
        }
    });

    if (existingUser) {
        return NextResponse.json({error: "User already exists"}, {status:400})
    }
    else {
        const hashPass = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                username,
                email, 
                password: hashPass
            }
        })

        const token = createToken(user.id, user.username, user.email);
        const response = NextResponse.json({message: "Logged in with token created"});

        response.cookies.set({ // attaches cookie to response
            name: "token",
            value: token,
            httpOnly: true,
            maxAge:60*60*24*7, // 7d expiry
            path: "/"
        })

        return response;
    }
}
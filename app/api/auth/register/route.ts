import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { createToken } from "@/app/lib/jwt";

export async function POST(request: Request) {
    const {username, email, password} = await request.json();
    const errorArray: string[] = [];

    if (!username?.trim()) {
        errorArray.push("username is required");
    }

    if (!email?.trim()) {
        errorArray.push("email is required");
    }

    if (!password) {
        errorArray.push("password is required");
    }

    if (password) {
        if (password.length < 5) {
            errorArray.push("password must be at least 5 characters");
        }

        if (!/[A-Z]/.test(password)) {
            errorArray.push("password must contain an uppercase letter");
        }

        if (!/[a-z]/.test(password)) {
            errorArray.push("password must contain a lowercase letter");
        }

        if (!/[0-9]/.test(password)) {
            errorArray.push("password must contain a number");
        }
    }

    if (errorArray.length > 0) {
        return NextResponse.json({errorArray}, {status:400});
    }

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
        return NextResponse.json({errorArray: ["username or email already exists"]}, {status:400})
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
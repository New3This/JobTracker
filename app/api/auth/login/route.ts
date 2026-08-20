import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";
import { createToken } from "@/app/lib/jwt";

import bcrypt from "bcrypt";

export async function POST(request: Request) {
    const {email, password} = await request.json();

    const existingUser = await prisma.user.findUnique ({
        where: {
            email
        }
    });

    if (!existingUser) {
        return NextResponse.json({error: "User does not exist"}, {status:401})
    }
    else {
        const validPassword = await bcrypt.compare(password, existingUser.password);

        if (!validPassword) {
            return NextResponse.json({error: "Password is not valid"}, {status:401})
        }
        
        const token = createToken(existingUser.id, existingUser.username, existingUser.email);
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
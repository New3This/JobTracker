import {NextResponse} from "next/server";

export async function POST(req: Request) {
    const response = NextResponse.json({ message: "Logged out successfully" });

    response.cookies.set({
        name: "token",
        value: "",
        maxAge: 0,
        path:"/"
    });

    return response;
}
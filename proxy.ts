import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "./app/lib/jwt";

export function proxy(req: NextRequest) {
const token = req.cookies.get("token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        verifyToken(token);
        return NextResponse.next();
    }
    
    catch (err) {
        return NextResponse.json({ error: "Token is invalid" }, { status: 401 });
    }
}


export const config = {
    matcher: ["/api/jobs/:path*",],
};

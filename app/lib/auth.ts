import { NextRequest } from "next/server";
import { verifyToken } from "./jwt";
import { cookies } from "next/headers";

export function getCurrentUser(request: NextRequest) {
    const cookie = request.cookies.get("token");

    if (!cookie) {
        return null
    }
    try {
        const payload = verifyToken(cookie.value);
        return payload;           
    }
    catch (err) {
        return null;
    }

}

export async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
        return null;
    }

    try {
        const payload = verifyToken(token);
        return payload;
    } 
    catch (err) {
        return null;
    }
}
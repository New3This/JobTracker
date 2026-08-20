
import jwt from "jsonwebtoken";

type TokenType = {
    id: number; 
    username: string;
    email: string;
}

export function createToken(id: number, username: string, email: string) {
    
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT no exist");
    }
    return jwt.sign (
        {
            id, 
            username,
            email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "5d"
        }
    );
}
export function verifyToken(token: string): TokenType {
    return (jwt.verify(token, process.env.JWT_SECRET!)) as TokenType;
}

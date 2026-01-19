import Jwt from "jsonwebtoken";
import type { UserProps } from "../types.ts";

export const generateToken = (user: UserProps) => {
    const payload = {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
        }
    };
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET must be defined");
    }
    return Jwt.sign(payload, process.env.JWT_SECRET as string, {
        expiresIn: "10y",
    })
}
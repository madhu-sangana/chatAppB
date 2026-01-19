import bcrypt from "bcryptjs";
import User from "../models/User.ts";
import { generateToken } from "../utils/token.ts";
import type { Request, Response } from "express";

export const registerUser = async (req: Request, res: Response): Promise<void> => {
    const { email, password, name, avatar } = req.body;
    try {
        console.log("Registration request received:", { email, name, hasPassword: !!password, avatar });

        //check if already exists
        let user = await User.findOne({ email });
        if (user) {
            console.log("User already exists:", email);
            res.status(400).json({ success: false, msg: "user already exists" });
            return;
        }

        //create new user
        user = new User({
            email,
            password,
            name,
            avatar: avatar || "",
        })

        //hash the password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        //save user
        await user.save();
        console.log("User created successfully:", email);

        //gen token
        const token = generateToken(user);
        res.json({
            success: true,
            token,
        })
    }
    catch (error: any) {
        console.log("Registration error:", error);
        console.log("Error details:", error.message);
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            res.status(400).json({ success: false, msg: messages.join(', ') });
        } else {
            res.status(500).json({ success: false, msg: "server Error" });
        }
    }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;
    try {
        //find user by email
        const user = await User.findOne({ email });
        if (!user) {
            res.status(400).json({ success: false, msg: "invalid credentials" });
            return;
        }
        //compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(400).json({ success: false, msg: "invalid credentials" });
            return;
        }

        //gen token
        const token = generateToken(user);
        res.json({
            success: true,
            token,
        })
    }
    catch (error) {
        console.log("error:", error);
        res.status(500).json({ success: false, msg: "server Error" })
    }
};

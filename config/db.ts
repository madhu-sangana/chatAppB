import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config()
const connectDB = async (): Promise<void> => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI must be defined");
        }
        console.log(process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI as string)
    }
    catch (error) {
        console.log("mongoDB connection error:", error);
        throw error;
    }
};
export default connectDB;
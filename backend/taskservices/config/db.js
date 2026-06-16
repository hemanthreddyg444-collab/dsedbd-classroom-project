import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

let db;

export async function connectDB() {
    if (!db) {
        try {
            db = await mongoose.connect(process.env.DBURL);
            console.log("Connected to MongoDB successfully");
        } catch (error) {
            console.error("MongoDB connection error:", error.message);
        }
    }
};
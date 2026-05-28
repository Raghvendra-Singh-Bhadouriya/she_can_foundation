import dotenv from "dotenv"
import mongoose from "mongoose";
dotenv.config();
const URI = process.env.MONGODB_URI

const ConnectDB = async () => {
    try {
        mongoose.connect(URI);
        console.log("✅ MongoDB Connect");
    } catch (error) {
        console.log("❌ MongoDB connection error:", error.message);
    }
}

export default ConnectDB;
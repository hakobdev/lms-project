import mongoose from "mongoose";
import { DB_URL } from "../constants/constants";
import AppError from "../utils/appError";

const connectDB = async () => {
  try {
    await mongoose.connect(DB_URL);
    console.log("✅ MongoDB connected");
  } catch (error: any) {
    console.log("MongoDB connection failed:", error.message);
    throw new AppError(error.message, 500);
  }
};

export default connectDB;

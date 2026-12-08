import mongoose from "mongoose";
import {env} from "#config/index";

export const connectDB = async (): Promise<void> => {
    await mongoose.connect(env.MONGODB_URL);
}
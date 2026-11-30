import mongoose from "mongoose";
import envConfig from "../config/env.config.js";
const dbConnection = async () => {
    await mongoose.connect(envConfig.database.uri, { serverSelectionTimeoutMS: 5000 });
    console.log(`MongoDB connected: ${mongoose.connection.name}`);
};
export default dbConnection;

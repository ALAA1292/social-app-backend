import express from "express";
import envConfig from "./config/env.config.js";
import dbConnection from "./DB/db.connection.js";
import { redisConnection } from "./Common/Clients/redis.client.js";
import authController from "./Modules/Auth/auth.controller.js";
import userController from "./Modules/User/user.controller.js";
import globalErrorHandling from "./middleware/global-error-handler.middleware.js";
const app = express();
app.use(express.json());
app.get("/", (_req, res) => res.json({ message: "Social app API is running" }));
app.use("/auth", authController);
app.use("/user", userController);
app.use((_req, res) => res.status(404).json({ message: "Route not found" }));
app.use(globalErrorHandling);
const start = async () => {
    try {
        await dbConnection();
        await redisConnection();
        app.listen(envConfig.port, () => console.log(`Server is running on http://localhost:${envConfig.port}`));
    }
    catch (error) {
        console.error("Application startup failed:", error);
        process.exit(1);
    }
};
void start();
export default app;

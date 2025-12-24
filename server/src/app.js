import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";
import testRoutes from "./routes/test.routes.js";

const app = express();

// Global middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/test", testRoutes);

// Error middleware (ALWAYS LAST)
app.use(errorHandler);

export default app;
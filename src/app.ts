import express from "express";
import helmet from "helmet";
import cors from "cors";
import healthRoutes from "./api/routes/health";
import { errorHandler } from "./api/middlewares/errorHandler";
import { rateLimiter } from "./api/middlewares/rateLimiter";

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors());
app.use(rateLimiter);

// Body Parser
app.use(express.json());

// Routes
app.use("/health", healthRoutes);

// Error Handler
app.use(errorHandler);

export default app;

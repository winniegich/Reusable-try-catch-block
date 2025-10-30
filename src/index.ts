// src/index.ts
import express from "express";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { PrismaClient } from "@prisma/client";

const client = new PrismaClient();
export default client;

const app = express();

app.use(express.json());

// Routes
app.use("/users", userRoutes);

// Global error handler (always last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// src/routes/userRoutes.ts
import express from "express";
import { getUserById } from "../controllers/userController.js";
import { tryCatch } from "../utils/tryCatch.js";

const router = express.Router();

router.get("/:id", tryCatch(getUserById));

export default router;

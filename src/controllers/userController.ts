// src/controllers/userController.ts
import { type Request, type Response } from "express";
import client from "../prisma/client.js"; // your prisma client (explicit .js for ESM resolution)

export const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await client.user.findUnique({
    where: { id: Number(id) },
  });

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.json(user);
};

import express from "express";
import bcrypt from "bcrypt";
import { getDB } from "../db/index.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  try {
    const db = getDB();

    const existingUser = await db.collection("users").findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "Username is already taken" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      username,
      password: hashedPassword,
      createdAt: new Date(),
    };

    await db.collection("users").insertOne(newUser);

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("[ERROR] Registration failed:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/login", (req, res) => {
  res.send("User logged in stub");
});

export default router;

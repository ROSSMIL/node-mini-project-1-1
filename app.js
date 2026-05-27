import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./db/index.js";
import authRouter from "./routes/auth.js";
import postsRouter from "./routes/posts.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/auth", authRouter);
app.use("/posts", postsRouter);

app.get("/", (req, res) => {
  res.send("Hello, Express with MongoDB and Routers!");
});

const PORT = process.env.PORT || 3333;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `[SUCCESS] Server is running smoothly on http://localhost:${PORT}`,
      );
    });
  })
  .catch((error) => {
    console.error(
      "[CRITICAL] Server failed to start due to database errors:",
      error,
    );
    process.exit(1);
  });

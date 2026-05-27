import express from "express";

const router = express.Router();

router.post("/", (req, res) => {
  res.send("Post created stub");
});

router.get("/", (req, res) => {
  res.send("List of posts stub");
});

export default router;

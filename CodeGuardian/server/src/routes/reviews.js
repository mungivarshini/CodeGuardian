import { Router } from "express";
import mongoose from "mongoose";
import auth from "../middleware/auth.js";
import Review from "../models/Review.js";
import { analyzeCode } from "../utils/analyzer.js";

const router = Router();
router.use(auth);

router.post("/", async (req, res, next) => {
  try {
    const { title, code, language = "javascript" } = req.body;
    if (language !== "javascript") return res.status(400).json({ message: "This version supports JavaScript only." });
    const result = await analyzeCode(code);
    const review = await Review.create({
      user: req.userId, title: title?.trim() || "Untitled review",
      code, language, ...result
    });
    res.status(201).json({ review });
  } catch (error) { next(error); }
});

router.get("/", async (req, res, next) => {
  try {
    const reviews = await Review.find({ user: req.userId })
      .select("-code -issues").sort({ createdAt: -1 }).limit(100);
    res.json({ reviews });
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid review ID." });
    const review = await Review.findOne({ _id: req.params.id, user: req.userId });
    if (!review) return res.status(404).json({ message: "Review not found." });
    res.json({ review });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid review ID." });
    const review = await Review.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!review) return res.status(404).json({ message: "Review not found." });
    res.json({ message: "Review deleted." });
  } catch (error) { next(error); }
});

export default router;

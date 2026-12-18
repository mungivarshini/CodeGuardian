import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  ruleId: String,
  message: String,
  severity: { type: String, enum: ["error", "warning", "info"] },
  line: Number,
  column: Number,
  suggestion: String
}, { _id: false });

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, trim: true, maxlength: 100, default: "Untitled review" },
  language: { type: String, enum: ["javascript"], default: "javascript" },
  code: { type: String, required: true, maxlength: 50000 },
  score: { type: Number, min: 0, max: 100 },
  metrics: {
    lines: Number, characters: Number, functions: Number, duplicateLines: Number
  },
  summary: { errors: Number, warnings: Number, info: Number },
  issues: [issueSchema]
}, { timestamps: true });

export default mongoose.model("Review", reviewSchema);

import mongoose, { Schema, model } from "mongoose";

const questionSchema = new Schema(
  {
    quiz: { type: Schema.Types.ObjectId, required: true, ref: "Quiz", index: true },
    text: { type: String, required: true, trim: true },
    options: { type: [String], required: true },
    correctIndex: { type: Number, required: true, min:0, max:3, select: false },
    explanation: { type: String, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const QuestionModel = model("Question", questionSchema);

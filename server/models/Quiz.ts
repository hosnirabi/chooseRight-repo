import mongoose, { Schema, model } from "mongoose";

const quizSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    topic: { type: String, trim: true },
    timeLimitMin: { type: Number, required: true, min: 1 },
    joinCode: { type: String, required: true, unique: true, uppercase: true },
    published: { type: Boolean, default: false },
    teacher: { type: Schema.Types.ObjectId, required: true, ref: "User" },
  },
  { timestamps: true },
);

quizSchema.index({title:"text" , description:"text"})

export const QuizModel = model("Quiz", quizSchema);

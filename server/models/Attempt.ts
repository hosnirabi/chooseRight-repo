import mongoose, { Schema, model } from "mongoose";

const attemptSchema = new Schema(
  {
    quiz: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Quiz",
    },
    student: { type: Schema.Types.ObjectId, required: true, ref: "User" },
    answers: [
      {
        question: {
          type: Schema.Types.ObjectId,
          required: true,
          ref: "Question",
        },
        chosenIndex: {
          type: Number,
          required: true,
          min: 0,
          max: 3,
        },
      },
    ],
    score: { type: Number, min: 0 },
    startedAt: { type: Date, required: true, default: Date.now },
    submittedAt: { type: Date },
  },
  { timestamps: true },
);

attemptSchema.index( {quiz: 1, student: 1}, {unique: true} );

export const AttemptModel = model("Attempt", attemptSchema);

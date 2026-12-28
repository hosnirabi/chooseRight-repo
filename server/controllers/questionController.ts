import type { Request, Response } from "express";
import z from "zod";
import {
  createQuestionSchema,
  updateQuestionSchema,
} from "../schemas/question.schema.ts";
import { QuestionModel } from "../models/Question.ts";
import mongoose from "mongoose";
import { QuizModel } from "../models/Quiz.ts";
import { AttemptModel } from "../models/Attempt.ts";

// adds a question to a quiz. only the quiz's owner, and only before students played it
export async function addQuestion(req: Request, res: Response) {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      error: "החידון לא נמצא",
    });
  }

  const quiz = await QuizModel.findById(id);

  if (!quiz) {
    return res.status(404).json({
      error: "החידון לא נמצא",
    });
  }

  if (quiz.teacher.toString() !== req.user!.id) {
    return res.status(403).json({
      error: "אין לך הרשאה לערוך חידון זה",
    });
  }

  if (await AttemptModel.exists({ quiz: quiz._id })) {
    return res.status(409).json({
      error: "לא ניתן לערוך חידון שכבר נענה",
    });
  }

  const input = createQuestionSchema.safeParse(req.body);

  if (!input.success) {
    return res.status(400).json({
      error: z.prettifyError(input.error),
    });
  }

  const question = await QuestionModel.create({
    ...input.data,
    quiz: quiz._id,
  });

  return res.status(201).json({
    question,
  });
}

// returns the questions of a quiz with the correct answers. only for the quiz's owner
export async function listQuestions(req: Request, res: Response) {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      error: "החידון לא נמצא",
    });
  }

  const quiz = await QuizModel.findById(id);

  if (!quiz) {
    return res.status(404).json({
      error: "החידון לא נמצא",
    });
  }

  if (quiz.teacher.toString() !== req.user!.id) {
    return res.status(403).json({
      error: "אין לך הרשאה לצפות בשאלות של חידון זה",
    });
  }

  const questions = await QuestionModel.find({ quiz: quiz._id })
    .sort({ order: 1 })
    .select("+correctIndex");

  return res.status(200).json({
    questions,
  });
}

// updates a question. only the quiz's owner, and only before students played it
export async function updateQuestion(req: Request, res: Response) {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      error: "השאלה לא נמצאה",
    });
  }

  const question = await QuestionModel.findById(id).select("+correctIndex");

  if (!question) {
    return res.status(404).json({
      error: "השאלה לא נמצאה",
    });
  }

  const quiz = await QuizModel.findById(question.quiz);

  if (!quiz) {
    return res.status(404).json({
      error: "החידון לא נמצא",
    });
  }

  if (quiz.teacher.toString() !== req.user!.id) {
    return res.status(403).json({
      error: "אין לך הרשאה לערוך שאלה זו",
    });
  }

  if (await AttemptModel.exists({ quiz: quiz._id })) {
    return res.status(409).json({
      error: "לא ניתן לערוך חידון שכבר נענה",
    });
  }

  const input = updateQuestionSchema.safeParse(req.body);

  if (!input.success) {
    return res.status(400).json({
      error: z.prettifyError(input.error),
    });
  }

  question.set(input.data);

  await question.save();

  return res.status(200).json({
    question,
  });
}

// deletes a question. only the quiz's owner, and only before students played it
export async function deleteQuestion(req: Request, res: Response) {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      error: "השאלה לא נמצאה",
    });
  }

  const question = await QuestionModel.findById(id);

  if (!question) {
    return res.status(404).json({
      error: "השאלה לא נמצאה",
    });
  }

  const quiz = await QuizModel.findById(question.quiz);

  if (!quiz) {
    return res.status(404).json({
      error: "החידון לא נמצא",
    });
  }

  if (quiz.teacher.toString() !== req.user!.id) {
    return res.status(403).json({
      error: "אין לך הרשאה למחוק שאלה זו",
    });
  }

  if (await AttemptModel.exists({ quiz: quiz._id })) {
    return res.status(409).json({
      error: "לא ניתן לערוך חידון שכבר נענה",
    });
  }

  await question.deleteOne()

  return res.status(200).json({ message: "השאלה נמחקה" });
}


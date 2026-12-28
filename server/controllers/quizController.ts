import type { Request, Response } from "express";
import z from "zod";
import {
  createQuizSchema,
  listQuizzesQuerySchema,
  updateQuizSchema,
} from "../schemas/quiz.schema.ts";
import { QuizModel } from "../models/Quiz.ts";
import { generateJoinCode } from "../utils/generateJoinCode.ts";
import mongoose from "mongoose";
import { QuestionModel } from "../models/Question.ts";
import { AttemptModel } from "../models/Attempt.ts";

//used to create a quiz
export async function createQuiz(req: Request, res: Response) {
  const input = createQuizSchema.safeParse(req.body);

  if (!input.success) {
    return res.status(400).json({
      error: z.prettifyError(input.error),
    });
  }

  const quiz = await QuizModel.create({
    ...input.data,
    joinCode: generateJoinCode(),
    teacher: req.user!.id,
  });

  return res.status(201).json({
    quiz,
  });
}

// returns one page of published quizzes
// filtered by search words (q) and topic

export async function listQuizzes(req: Request, res: Response) {
  const input = listQuizzesQuerySchema.safeParse(req.query);

  if (!input.success) {
    return res.status(400).json({
      error: z.prettifyError(input.error),
    });
  }

  let filter: Record<string, unknown> = { published: true };

  if (input.data.q) {
    filter.$text = { $search: input.data.q };
  }

  if (input.data.topic) {
    filter.topic = input.data.topic;
  }

  const total = await QuizModel.countDocuments(filter);

  const quizzes = await QuizModel.find(filter)
    .sort({ createdAt: -1 })
    .skip((input.data.page - 1) * input.data.limit)
    .limit(input.data.limit)
    .select("-joinCode");

  return res.status(200).json({
    quizzes,
    page: input.data.page,
    limit: input.data.limit,
    total,
    totalPages: Math.ceil(total / input.data.limit),
  });
}

//find teacher and quiz by the quiz id
export async function getQuiz(req: Request, res: Response) {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      error: "החידון לא נמצא",
    });
  }

  const quiz = await QuizModel.findById(id)
    .select("-joinCode")
    .populate("teacher", "fullName");

  if (!quiz) {
    return res.status(404).json({
      error: "החידון לא נמצא",
    });
  }

  return res.status(200).json({
    quiz,
  });
}

//update the quiz with the same id it get with the request it can only be updated by its owner
export async function updateQuiz(req: Request, res: Response) {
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

  const input = updateQuizSchema.safeParse(req.body);

  if (!input.success) {
    return res.status(400).json({
      error: z.prettifyError(input.error),
    });
  }

  quiz.set(input.data);
  await quiz.save();

  return res.status(200).json({
    quiz,
  });
}

//delete the quiz with the same id it get with the request it can only be deleted by its owner
export async function deleteQuiz(req: Request, res: Response) {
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
      error: "אין לך הרשאה למחוק חידון זה",
    });
  }

  await AttemptModel.deleteMany({ quiz: quiz._id });
  await QuestionModel.deleteMany({ quiz: quiz._id });

  await quiz.deleteOne();

  return res.status(200).json({ message: "החידון נמחק" });
}

// publishes a quiz so students can see and play it. only the owner, and only if it has questions
export async function publishQuiz(req: Request, res: Response) {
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
      error: "אין לך הרשאה לפרסם חידון זה",
    });
  }

  if (!(await QuestionModel.exists({ quiz: quiz._id }))) {
    return res.status(400).json({
      error: "לא ניתן לפרסם חידון בלי שאלות",
    });
  }

  quiz.published = true

  await quiz.save()

  return res.status(200).json({ quiz });
}

// returns all the logged-in teacher's quizzes, published or not, with their join codes
export async function listMyQuizzes(req: Request, res: Response){
  const quizzes = await QuizModel.find({ teacher: req.user!.id }).sort({ createdAt: -1 })
  return res.status(200).json({ quizzes });
}


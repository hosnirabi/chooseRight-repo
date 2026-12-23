import type { Request, Response } from "express";
import z from "zod";
import { createQuizSchema, listQuizzesQuerySchema } from "../schemas/quiz.schema.ts";
import { QuizModel } from "../models/Quiz.ts";
import { generateJoinCode } from "../utils/generateJoinCode.ts";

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

  let filter: Record<string, unknown> = { published: true }

  if(input.data.q){
    filter.$text = { $search: input.data.q }
  }

  if (input.data.topic) {
    filter.topic = input.data.topic
  }

  const total = await QuizModel.countDocuments(filter);

  const quizzes = await QuizModel.find(filter).sort({ createdAt: -1 }).skip((input.data.page - 1) * input.data.limit).limit(input.data.limit)

  return res.status(200).json(
    {quizzes , page: input.data.page , limit: input.data.limit , total , totalPages: Math.ceil(total / input.data.limit)}
  );
}
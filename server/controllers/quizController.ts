import type { Request, Response } from "express";
import z from "zod";
import { createQuizSchema } from "../schemas/quiz.schema.ts";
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

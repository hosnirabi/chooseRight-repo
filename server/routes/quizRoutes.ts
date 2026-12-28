import { Router } from "express";
import {
  createQuiz,
  deleteQuiz,
  getQuiz,
  listQuizzes,
  updateQuiz,
} from "../controllers/quizController.ts";
import { requireAuth } from "../middleware/requireAuth.ts";
import { requireRole } from "../middleware/requireRole.ts";
import { addQuestion, listQuestions } from "../controllers/questionController.ts";

export const quizRouter = Router();

quizRouter.post("/", requireAuth, requireRole("teacher"), createQuiz);

quizRouter.get("/", listQuizzes);

quizRouter.get("/:id", getQuiz);

quizRouter.patch("/:id", requireAuth, requireRole("teacher"), updateQuiz);

quizRouter.delete("/:id", requireAuth, requireRole("teacher"), deleteQuiz);

quizRouter.post("/:id/questions", requireAuth, requireRole("teacher"), addQuestion);

quizRouter.get("/:id/questions", requireAuth, requireRole("teacher"), listQuestions);
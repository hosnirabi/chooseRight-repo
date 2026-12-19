import { Router } from "express";
import { createQuiz } from "../controllers/quizController.ts";
import { requireAuth } from "../middleware/requireAuth.ts";
import { requireRole } from "../middleware/requireRole.ts";

export const quizRouter = Router();

quizRouter.post("/", requireAuth , requireRole("teacher") , createQuiz);

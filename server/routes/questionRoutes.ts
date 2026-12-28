import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.ts";
import { requireRole } from "../middleware/requireRole.ts";
import { deleteQuestion, updateQuestion } from "../controllers/questionController.ts";

export const questionRouter = Router();

questionRouter.patch("/:id",requireAuth, requireRole("teacher"), updateQuestion);

questionRouter.delete("/:id",requireAuth, requireRole("teacher"), deleteQuestion);



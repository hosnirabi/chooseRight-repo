import { Router } from "express";
import { register } from "../controllers/authController.ts";

export const authRouter = Router();

authRouter.post("/register", register);

import { Router } from "express";
import { login, register, me, logout } from "../controllers/authController.ts";
import { requireAuth } from "../middleware/requireAuth.ts";

export const authRouter = Router();

authRouter.post("/register", register);

authRouter.post("/login", login);

authRouter.get("/me",requireAuth , me);

authRouter.post("/logout",requireAuth, logout);

import express from "express";
import { authRouter } from "./routes/authRoutes.ts";
import cookieParser from "cookie-parser";
import { quizRouter } from "./routes/quizRoutes.ts";
import { questionRouter } from "./routes/questionRoutes.ts";

export const app = express();
app.use(cookieParser())

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRouter);

app.use("/api/quizzes", quizRouter);

app.use("/api/questions", questionRouter);
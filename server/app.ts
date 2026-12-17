import express from "express";
import { authRouter } from "./routes/authRoutes.ts";
import cookieParser from "cookie-parser";

export const app = express();
app.use(cookieParser())

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRouter);
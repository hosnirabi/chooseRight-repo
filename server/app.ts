import express from "express";
import { authRouter } from "./routes/authRoutes.ts";

export const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRouter);
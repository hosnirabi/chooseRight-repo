import {
  type Request,
  type Response,
  type NextFunction,
  type RequestHandler,
} from "express";
import { UserModel } from "../models/User.ts";
import { config } from "../config.ts";
import jwt from "jsonwebtoken";

export const requireAuth: RequestHandler = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    res.status(401).json({ error: "יש להתחבר" });
    return;
  }

  let payload;

  try {
    payload = jwt.verify(token, config.JWT_SECRET) as {
      id: string;
      role: "teacher" | "student";
    };
  } catch (error) {
    return res.status(401).json({ error: "החיבור שלך הסתיים, יש להתחבר מחדש" });
  }

  req.user = { id: payload.id, role: payload.role };
  next();
};

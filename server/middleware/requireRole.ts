import {
  type Request,
  type Response,
  type NextFunction,
  type RequestHandler,
} from "express";
import { UserModel } from "../models/User.ts";
import { config } from "../config.ts";
import jwt from "jsonwebtoken";

export const requireRole = (role: "teacher" | "student"): RequestHandler => {
  return (req, res, next) => {
    if (req.user?.role !== role) {
        return res.status(403).json({ error: "אין לך הרשאה לפעולה זו"});
    }
    next();
  };
};

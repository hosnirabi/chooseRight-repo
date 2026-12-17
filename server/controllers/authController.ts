import { loginSchema, registerSchema } from "../schemas/auth.schema.ts";
import { UserModel } from "../models/User.ts";
import type { Request, Response } from "express";
import z from "zod";
import bcrypt from "bcrypt";
import { config } from "../config.ts";
import jwt from "jsonwebtoken";

export async function register(req: Request, res: Response) {
  const input = registerSchema.safeParse(req.body);

  if (!input.success) {
    return res.status(400).json({
      error: z.prettifyError(input.error),
    });
  }

  if (await UserModel.findOne({ email: input.data.email })) {
    return res.status(409).json({
      error: "האימייל כבר רשום",
    });
  }

  const newPassword = await bcrypt.hash(input.data.password, 10);

  const user = await UserModel.create({
    fullName: input.data.fullName,
    email: input.data.email,
    passwordHash: newPassword,
    role: input.data.role,
  });

  return res.status(201).json({
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
}

export async function login(req: Request, res: Response) {
  const input = loginSchema.safeParse(req.body);
  const JWT_SECRET = config.JWT_SECRET;

  if (!input.success) {
    return res.status(400).json({
      error: z.prettifyError(input.error),
    });
  }

  let user: any = await UserModel.findOne({ email: input.data.email }).select(
    "+passwordHash",
  );

  if (user) {
    if (
      (await bcrypt.compare(input.data.password, user.passwordHash)) === false
    ) {
      return res.status(401).json({
        error: "אימייל או סיסמה שגויים",
      });
    }
  }

  if (!user) {
    return res.status(401).json({
      error: "אימייל או סיסמה שגויים",
    });
  }

  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
    expiresIn: "14d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: config.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 14 * 24 * 60 * 60 * 1000,
  });

  return res.status(200).json({
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
}

export async function me(req: Request, res: Response) {
  const user = await UserModel.findById(req.user!.id);

  if(!user){
      return res.status(404).json({
        error: "המשתמש לא נמצא",
      });
  }
  
    return res.status(200).json({
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
}

export async function logout(req: Request, res: Response) {
  res.clearCookie("token",{
    httpOnly: true,
    secure: config.NODE_ENV === "production",
    sameSite: "lax",
  });

  return res.status(200).json({
    message: "התנתקת בהצלחה" 
  });
}

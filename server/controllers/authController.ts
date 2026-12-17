import { registerSchema } from "../schemas/auth.schema.ts";
import { UserModel } from "../models/User.ts";
import type { Request, Response } from "express";
import z from "zod";
import bcrypt from "bcrypt";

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

  return res.status(201).json({ user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } });
}

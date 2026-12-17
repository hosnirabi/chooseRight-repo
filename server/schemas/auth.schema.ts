import z from "zod";

export const roleSchema = z.enum(["teacher", "student"]);

export type Role = z.infer<typeof roleSchema>;

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, "השם המלא חייב להכיל לפחות 2 אותיות"),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email("יש להזין אימייל תקין")),
    password: z.string().min(8, "הסיסמה חייבת להכיל לפחות 8 תווים ולכל היותר 72 תווים").max(72, "הסיסמה חייבת להכיל לפחות 8 תווים ולכל היותר 72 תווים"),
    role: roleSchema,
  })

export type RegisterData = z.infer<typeof registerSchema>;

export const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email("יש להזין אימייל תקין")),
    password: z.string().min(1, "יש להזין סיסמה"),
  })

export type LoginData = z.infer<typeof loginSchema>;
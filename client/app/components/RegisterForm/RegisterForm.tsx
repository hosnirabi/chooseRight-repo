"use client";
import React from "react";
import z from "zod";
import style from "./RegisterForm.module.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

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
    confirmPassword: z.string(),
    role: roleSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "הסיסמאות אינן תואמות",
    path: ["confirmPassword"],
  });

export type RegisterData = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterData>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "student",
    },
    resolver: zodResolver(registerSchema),
  });

  function submit(data: RegisterData) {
    console.log(data);
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className={`flex flex-col items-center justify-evenly ${style.mainDiv}`}
    >
      <div
        className={`flex flex-col items-center justify-start ${style.nameForm}`}
      >
        <label htmlFor="fullName">שם מלא</label>
        <input
          id="fullName"
          type="text"
          placeholder="שם מלא"
          {...register("fullName")}
        />
        {errors.fullName && (
          <p className="text-red-900">{errors.fullName.message}</p>
        )}
      </div>

      <div
        className={`flex flex-col items-center justify-start ${style.emailForm}`}
      >
        <label htmlFor="email">אימייל</label>
        <input
          id="email"
          type="email"
          placeholder="אימייל"
          {...register("email")}
        />
        {errors.email && <p className="text-red-900">{errors.email.message}</p>}
      </div>

      <div
        className={`flex flex-col items-center justify-start ${style.passwordForm}`}
      >
        <label htmlFor="password">סיסמה</label>
        <input
          id="password"
          type="password"
          placeholder="סיסמה"
          {...register("password")}
        />
        {errors.password && (
          <p className="text-red-900">{errors.password.message}</p>
        )}
      </div>

      <div
        className={`flex flex-col items-center justify-start ${style.confirmPasswordForm}`}
      >
        <label htmlFor="confirmPassword">אימות סיסמה</label>
        <input
          id="confirmPassword"
          type="password"
          placeholder="אימות סיסמה"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p className="text-red-900">{errors.confirmPassword.message}</p>
        )}
      </div>

      <div
        className={`flex flex-col items-start justify-start  ${style.roleForm}`}
      >
        <label htmlFor="role">תפקיד</label>
        <select id="role" {...register("role")}>
          {/* <option value="" disabled>
            בחרו תפקיד
          </option> */}
          <option value="student">תלמיד</option>
          <option value="teacher">מורה</option>
        </select>

        {errors.role && <p className="text-red-900">{errors.role.message}</p>}
      </div>

      <button type="submit">הרשמה</button>
    </form>
  );
}

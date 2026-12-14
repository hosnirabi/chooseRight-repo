"use client";
import React from "react";
import z from "zod";
import style from "./LoginForm.module.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";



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

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  function submit(data: LoginData) {
    console.log(data);
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className={`flex flex-col items-center justify-evenly ${style.mainDiv}`}
    >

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

      <p>
        אין לך חשבון? <Link href="/register">להרשמה</Link>
      </p>

      <button type="submit">התחברות</button>
    </form>
  );
}
import z, { number } from "zod";

export const createQuizSchema = z
  .object({
    title:z.string().trim().min(2,"הכותרת חייבת להכיל בין 2 ל-100 תווים").max(100, "הכותרת חייבת להכיל בין 2 ל-100 תווים"),
    description:z.string().trim().max(500,"התיאור יכול להכיל עד 500 תווים").optional(),
    topic:z.string().trim().max(50,"הנושא יכול להכיל עד 50 תווים").optional(),
    timeLimitMin:z.number().int().min(1,"זמן החידון חייב להיות מספר שלם בין 1 ל-180 דקות").max(180,"זמן החידון חייב להיות מספר שלם בין 1 ל-180 דקות"),
  })

export type CreateQuizData = z.infer<typeof createQuizSchema>;

export const updateQuizSchema = createQuizSchema.partial();

export type UpdateQuizData = z.infer<typeof updateQuizSchema>;


export const listQuizzesQuerySchema = z
  .object({
    q:z.string().optional(),
    topic:z.string().optional(),
    page:z.coerce.number().int().min(1).default(1),
    limit:z.coerce.number().int().min(1).max(50).default(12),
  })

export type ListQuizzesQueryData = z.infer<typeof listQuizzesQuerySchema>;
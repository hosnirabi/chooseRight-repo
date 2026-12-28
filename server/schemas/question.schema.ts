import z from "zod";

export const createQuestionSchema = z
  .object({
    text:z.string().trim().min(1,"השאלה חייבת להכיל בין 1 ל-300 תווים").max(300, "השאלה חייבת להכיל בין 1 ל-300 תווים"),
    options:z.array(z.string().trim().min(1,"כל תשובה חייבת להכיל בין 1 ל-150 תווים").max(150,"כל תשובה חייבת להכיל בין 1 ל-150 תווים")).length(4, "חייבות להיות בדיוק 4 תשובות"),
    correctIndex:z.number().int().min(0, "יש לבחור תשובה נכונה").max(3, "יש לבחור תשובה נכונה"),
    explanation:z.string().trim().max(500,"ההסבר יכול להכיל עד 500 תווים").optional(),
    order:z.number().int().min(0).optional(),
  })

export type CreateQuestionData = z.infer<typeof createQuestionSchema>;

export const updateQuestionSchema = createQuestionSchema.partial();

export type UpdateQuestionData = z.infer<typeof updateQuestionSchema>;

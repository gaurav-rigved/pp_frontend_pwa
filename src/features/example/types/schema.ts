import { z } from "zod";

export const TodoSchema = z.object({
  id: z.number("Invalid ID"),
  title: z.string("Invalid title"),
  completed: z.boolean().default(false),
});

export type Todo = z.infer<typeof TodoSchema>;

export const CreateTodoInputSchema = z.object({
  title: z.string("Invalid title").min(1,'Title is required'),
});
export type CreateTodoInput = z.infer<typeof CreateTodoInputSchema>;

export const ApiResponseSchema = <T extends z.ZodTypeAny>(data: T) =>
  z.object({
    data,
    message: z.string().optional(),
  });

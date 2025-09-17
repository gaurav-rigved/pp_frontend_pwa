import api from "@/utils/api";
import { z } from "zod";
import {
  TodoSchema,
  type Todo,
  CreateTodoInputSchema,
  type CreateTodoInput,
} from "../types/schema";

const TodosArraySchema = z.array(TodoSchema);

export const exampleService = {
  async listTodos(): Promise<Todo[]> {
    const res = await api.get("https://jsonplaceholder.typicode.com/todos");
    return TodosArraySchema.parse(res);
  },
  async createTodo(input: CreateTodoInput): Promise<Todo> {
    const parsed = CreateTodoInputSchema.parse(input);
    const res = await api.post(
      "https://jsonplaceholder.typicode.com/todos",
      parsed
    );
    return TodoSchema.parse(res);
  },
};

export default exampleService;
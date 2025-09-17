import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import exampleService from "@/features/example/services/example.service";
import type { CreateTodoInput, Todo } from "../types/schema";

const keys = {
  root: ["example"] as const,
  todos: () => [...keys.root, "todos"] as const,
};

export const useTodos = () =>
  useQuery<Todo[]>({
    queryKey: keys.todos(),
    queryFn: () => exampleService.listTodos(),
  });

export const useCreateTodo = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateTodoInput) => exampleService.createTodo(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: keys.todos() });
    },
  });
};

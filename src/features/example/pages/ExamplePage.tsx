import { useState } from "react";
import type { FormEvent } from "react";
import { useCreateTodo, useTodos } from "@/features/example/hooks/useExample";
import TodoForm from "@/features/example/components/TodoForm";
import TodoList from "@/features/example/components/TodoList";
import TokenControls from "@/features/example/components/TokenControls";

export default function ExamplePage() {
  const { data: todos, isLoading, error } = useTodos();
  const createTodo = useCreateTodo();
  const [title, setTitle] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createTodo.mutate({ title }, { onSuccess: () => setTitle("") });
  };

  return (
    <div
      className="mx-auto max-w-2xl space-y-4 p-6"
      style={{ backgroundColor: "var(--ef-bg)", color: "var(--ef-text)" }}
    >
      <h2 className="text-2xl font-bold" style={{ color: "var(--ef-primary)" }}>
        Example: Todos with Query + Mutation
      </h2>

      <TokenControls />

      <div className="rounded-md border p-4" style={{ borderColor: "var(--ef-accent)", backgroundColor: "var(--ef-card)" }}>
        <TodoForm
          value={title}
          onChange={setTitle}
          onSubmit={onSubmit}
          submitting={createTodo.isPending}
        />
      </div>

      {isLoading && <p>Loading...</p>}
      {error && (
        <p className="rounded-md p-2" style={{ backgroundColor: "#fde2e2", color: "#991b1b" }}>
          {String((error as Error).message)}
        </p>
      )}

      <div className="rounded-md border p-4" style={{ borderColor: "var(--ef-accent)", backgroundColor: "var(--ef-card)" }}>
        <TodoList todos={(todos ?? []).slice(0, 5)} />
      </div>
    </div>
  );
}

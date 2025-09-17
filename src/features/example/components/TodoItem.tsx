import type { Todo } from "@/features/example/types/schema";

type Props = {
  todo: Todo;
};

export default function TodoItem({ todo }: Props) {
  return (
    <li
      className="flex items-start gap-2 rounded-md border p-3 bg-ef-card border-ef-accent text-ef-text"
    >
      <input type="checkbox" checked={todo.completed} readOnly className="mt-1" />
      <span className="flex-1 leading-6">{todo.title}</span>
    </li>
  );
}

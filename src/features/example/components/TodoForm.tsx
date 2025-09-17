import type { FormEventHandler } from "react";

type Props = {
  value: string;
  onChange: (val: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  submitting?: boolean;
};

export default function TodoForm({ value, onChange, onSubmit, submitting }: Props) {
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="New todo title"
        className="flex-1 rounded-md border px-3 py-2 outline-none bg-ef-light"   
      />
      <button
        type="submit"
        disabled={submitting}
        className="rounded-md px-3 py-2 font-medium bg-ef-secondary text-ef-light"
      >
        {submitting ? "Adding..." : "Add"}
      </button>
    </form>
  );
}

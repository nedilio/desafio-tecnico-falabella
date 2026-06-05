import type { FormEvent } from "react";
import type { CreateTaskInput } from "../../types/tasks";

export interface TaskCreateFormProps {
  loading?: boolean;
  onSubmit(input: CreateTaskInput): Promise<void> | void;
}

function TaskCreateForm({ loading = false, onSubmit }: TaskCreateFormProps) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();

    if (!title) {
      alert("Title is required");
      return;
    }

    await onSubmit({
      title,
      description: description || undefined,
    });

    form.reset();
  };

  return (
    <section
      className="mb-6 grid gap-3 rounded-xl border border-slate-200 bg-white/70 p-4"
      aria-label="Create task"
    >
      <h2 className="text-lg font-semibold text-slate-900">Nueva Tarea</h2>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700" htmlFor="title">
            Título:
          </label>
          <input
            className="rounded-lg border border-slate-200 px-3 py-2.5 outline-none transition focus:border-slate-400"
            type="text"
            id="title"
            name="title"
            required
            placeholder="Que hay que hacer?"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="description"
          >
            Descripción:
          </label>
          <textarea
            className="min-h-24 resize-y rounded-lg border border-slate-200 px-3 py-2.5 outline-none transition focus:border-slate-400"
            id="description"
            name="description"
            placeholder="Detalles adicionales (opcional)"
          ></textarea>
        </div>
        <button
          className="min-h-10 justify-self-start rounded-lg border border-slate-200 px-3 font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={loading}
        >
          Añadir Tarea +
        </button>
      </form>
    </section>
  );
}

export default TaskCreateForm;

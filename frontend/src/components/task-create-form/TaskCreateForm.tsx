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
      className="rounded-2xl border border-app-border/15 bg-app-panel p-6 shadow-lg"
      aria-label="Create task"
    >
      <p className="mb-4 text-sm font-bold uppercase tracking-wide text-app-text-muted/60">
        Nueva tarea
      </p>
      <form className="grid gap-5" onSubmit={handleSubmit}>
        <div className="grid">
          <input
            className="min-h-16 w-full rounded-xl border border-app-border/30 bg-app-bg px-4 text-base text-app-text-soft outline-none transition placeholder:text-app-text-muted/48 focus:border-app-primary focus:ring-2 focus:ring-app-primary/20"
            type="text"
            id="title"
            name="title"
            required
            placeholder="¿Qué hay que hacer?"
          />
        </div>
        <div className="grid">
          <textarea
            className="min-h-48 w-full resize-y rounded-xl border border-app-border/30 bg-app-bg px-4 py-4 text-base text-app-text-soft outline-none transition placeholder:text-app-text-muted/48 focus:border-app-primary focus:ring-2 focus:ring-app-primary/20"
            id="description"
            name="description"
            placeholder="Añade una descripción..."
          ></textarea>
        </div>
        <button
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border-0 bg-app-primary px-4 text-base font-semibold text-app-text-soft transition hover:bg-app-primary-strong disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          <span>Añadir Tarea</span>
          <span className="text-2xl leading-none font-normal" aria-hidden="true">
            +
          </span>
        </button>
      </form>
    </section>
  );
}

export default TaskCreateForm;

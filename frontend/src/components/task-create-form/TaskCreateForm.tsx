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
      className="rounded-[26px] border border-app-border/18 bg-gradient-to-b from-app-panel/98 to-app-panel-deep/98 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_40px_rgba(6,10,22,0.3)]"
      aria-label="Create task"
    >
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.08em] text-app-text-muted/60">
        Nueva tarea
      </p>
      <form className="grid gap-5" onSubmit={handleSubmit}>
        <div className="grid">
          <input
            className="min-h-[68px] w-full rounded-[18px] border border-app-border/34 bg-app-bg/96 px-5 text-base text-app-text-soft outline-none transition placeholder:text-app-text-muted/48 focus:border-app-primary-soft focus:shadow-[0_0_0_4px_rgba(102,117,255,0.16),0_0_0_1px_rgba(104,118,255,0.18),inset_0_0_0_1px_rgba(104,118,255,0.22)]"
            type="text"
            id="title"
            name="title"
            required
            placeholder="¿Qué hay que hacer?"
          />
        </div>
        <div className="grid">
          <textarea
            className="min-h-[204px] w-full resize-y rounded-[18px] border border-app-border/34 bg-app-bg/96 px-5 py-[18px] text-base text-app-text-soft outline-none transition placeholder:text-app-text-muted/48 focus:border-app-primary-soft focus:shadow-[0_0_0_4px_rgba(102,117,255,0.16)]"
            id="description"
            name="description"
            placeholder="Añade una descripción..."
          ></textarea>
        </div>
        <button
          className="inline-flex min-h-16 items-center justify-center gap-3.5 rounded-[18px] border-0 bg-gradient-to-r from-app-primary-strong to-app-primary-soft px-4 text-lg font-bold tracking-[-0.02em] text-app-text-soft shadow-[0_18px_35px_rgba(70,84,210,0.32),inset_0_1px_0_rgba(255,255,255,0.1)] transition hover:translate-y-[-1px] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          <span>Añadir Tarea</span>
          <span className="text-3xl leading-none font-normal" aria-hidden="true">
            +
          </span>
        </button>
      </form>
    </section>
  );
}

export default TaskCreateForm;

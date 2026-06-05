import type { Task } from "../../types/tasks";

export interface TaskListProps {
  tasks: Task[];
  loading?: boolean;
  onToggleTask(id: string, checked: boolean): void | Promise<void>;
  onDeleteTask(id: string): void | Promise<void>;
}

function TaskList({
  tasks,
  loading = false,
  onToggleTask,
  onDeleteTask,
}: TaskListProps) {
  if (loading && tasks.length === 0) {
    return (
      <p className="m-0 px-2 pt-8 pb-2 text-base text-app-text-muted/72">
        Cargando tareas...
      </p>
    );
  }

  const pendingTasks = tasks.filter((task) => !task.isCompleted).length;

  return (
    <section
      className="rounded-2xl border border-app-border/15 bg-app-panel p-5 shadow-lg"
      aria-label="Task list"
    >
      <div className="mb-4 ml-auto inline-flex items-center gap-3 rounded-xl bg-app-card px-3 py-2 text-sm font-medium text-app-text-soft">
        <span>{pendingTasks} pendientes</span>
        <span className="h-4 w-px bg-white/25" />
        <span>{tasks.length} tareas</span>
      </div>

      {tasks.length > 0 ? (
        <ul className="grid max-h-96 gap-3 overflow-auto pr-1">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-app-border/15 bg-app-card px-5 py-4"
            >
              <label className="flex min-w-0 flex-1 items-start gap-4">
                <input
                  className="mt-1 h-5 w-5 cursor-pointer rounded border-app-border/50 accent-app-success disabled:cursor-not-allowed disabled:opacity-60"
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={(event) =>
                    onToggleTask(task.id, event.target.checked)
                  }
                  disabled={loading}
                />
                <span className="grid min-w-0 gap-1">
                  <span
                    className={`text-base font-semibold text-app-text ${
                      task.isCompleted
                        ? "text-app-text-muted/42 line-through"
                        : ""
                    }`}
                  >
                    {task.title}
                  </span>
                  {task.description ? (
                    <span
                      className={`text-sm text-app-text-muted/76 ${
                        task.isCompleted
                          ? "text-app-text-muted/42 line-through"
                          : ""
                      }`}
                    >
                      {task.description}
                    </span>
                  ) : null}
                </span>
              </label>

              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                disabled={loading}
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-app-danger text-rose-50 transition hover:bg-app-danger-strong disabled:cursor-not-allowed disabled:opacity-60"
                aria-label={`Eliminar ${task.title}`}
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M4 7H20M9 7V5C9 4.44772 9.44772 4 10 4H14C14.5523 4 15 4.44772 15 5V7M8 10V17M12 10V17M16 10V17M7 20H17C17.5523 20 18 19.5523 18 19V7H6V19C6 19.5523 6.44772 20 7 20Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="m-0 px-2 pt-8 pb-2 text-base text-app-text-muted/72">
          No se encontraron tareas.
        </p>
      )}
    </section>
  );
}

export default TaskList;

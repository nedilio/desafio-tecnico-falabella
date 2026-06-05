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
      className="rounded-[26px] border border-app-border/18 bg-gradient-to-b from-app-panel/98 to-app-panel-deep/98 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_40px_rgba(6,10,22,0.3)]"
      aria-label="Task list"
    >
      <div className="mb-4 ml-auto inline-flex items-center gap-3 rounded-2xl border border-app-primary-soft/22 bg-app-primary-strong/20 px-3.5 py-2.5 text-sm font-semibold text-app-text-soft">
        <span>{pendingTasks} pendientes</span>
        <span className="h-[18px] w-px bg-white/26" />
        <span>{tasks.length} tareas</span>
      </div>

      {tasks.length > 0 ? (
        <ul className="grid max-h-[470px] gap-3.5 overflow-auto pr-1">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start justify-between gap-4 rounded-[22px] border border-app-border/22 bg-gradient-to-b from-app-card/94 to-app-card-deep/94 px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
            >
              <label className="flex min-w-0 flex-1 items-start gap-4">
                <input
                  className="relative mt-1 h-6 w-6 cursor-pointer appearance-none rounded-full border-2 border-app-border/54 bg-transparent transition checked:border-app-success checked:bg-gradient-to-b checked:from-app-success checked:to-emerald-500 checked:shadow-[0_10px_22px_rgba(95,196,116,0.22)] checked:before:absolute checked:before:top-[3px] checked:before:left-[7px] checked:before:h-[11px] checked:before:w-[6px] checked:before:rotate-45 checked:before:border-r-2 checked:before:border-b-2 checked:before:border-app-success-deep checked:before:content-[''] disabled:cursor-not-allowed disabled:opacity-60"
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={(event) =>
                    onToggleTask(task.id, event.target.checked)
                  }
                  disabled={loading}
                />
                <span className="grid min-w-0 gap-1">
                  <span
                    className={`text-[1.1rem] font-semibold tracking-[-0.02em] text-[#f6f7fd] ${
                      task.isCompleted
                        ? "text-app-text-muted/42 line-through"
                        : ""
                    }`}
                  >
                    {task.title}
                  </span>
                  {task.description ? (
                    <span
                      className={`text-[0.98rem] text-app-text-muted/76 ${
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
                className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-[18px] border border-app-danger/18 bg-gradient-to-b from-app-danger to-app-danger-strong text-rose-50 shadow-[0_12px_24px_rgba(149,61,53,0.2)] transition hover:translate-y-[-1px] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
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

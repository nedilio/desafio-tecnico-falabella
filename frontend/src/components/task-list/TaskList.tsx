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
    return <p className="text-sm text-slate-600">Loading tasks...</p>;
  }

  return (
    <section className="grid gap-4" aria-label="Task list">
      <div className="text-sm font-medium text-slate-600">
        Tareas: {tasks.length}
      </div>

      {tasks.length > 0 ? (
        <ul className="grid gap-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white/80 p-4"
            >
              <label className="flex min-w-0 flex-1 items-start gap-3">
                <input
                  className="mt-1 h-4 w-4 rounded border-slate-300"
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={(event) =>
                    onToggleTask(task.id, event.target.checked)
                  }
                  disabled={loading}
                />
                <span className="grid gap-1">
                  <span
                    className={`font-medium text-slate-900 ${
                      task.isCompleted ? "line-through text-slate-400" : ""
                    }`}
                  >
                    {task.title}
                  </span>
                  {task.description ? (
                    <span
                      className={`text-sm text-slate-600 ${task.isCompleted ? "line-through text-slate-400" : ""}`}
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
                className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-600">No tasks found.</p>
      )}
    </section>
  );
}

export default TaskList;

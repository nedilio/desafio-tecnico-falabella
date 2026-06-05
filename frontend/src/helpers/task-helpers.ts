import type { GetTasksFilters, Task } from "../types/tasks";

export const normalizeFilters = (
  search: string,
  isCompleted: boolean | undefined,
): GetTasksFilters => ({
  search: search.trim() || undefined,
  isCompleted,
});

export const matchesFilters = (
  task: Task,
  filters: GetTasksFilters,
): boolean => {
  if (
    filters.isCompleted !== undefined &&
    task.isCompleted !== filters.isCompleted
  ) {
    return false;
  }

  if (!filters.search) {
    return true;
  }

  const query = filters.search.toLowerCase();
  const searchTarget = [task.title, task.description ?? ""]
    .join(" ")
    .toLowerCase();

  return searchTarget.includes(query);
};

export const upsertTask = (tasks: Task[], nextTask: Task): Task[] => {
  const existingIndex = tasks.findIndex((task) => task.id === nextTask.id);

  if (existingIndex === -1) {
    return [nextTask, ...tasks];
  }

  const nextTasks = [...tasks];
  nextTasks[existingIndex] = nextTask;
  return nextTasks;
};

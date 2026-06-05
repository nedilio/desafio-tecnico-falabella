import { useEffect, useMemo, useRef, useState } from "react";
import {
  createTask as createTaskRequest,
  deleteTask as deleteTaskRequest,
  getTasks,
  updateTask as updateTaskRequest,
} from "../service/tasks-service";
import type {
  CreateTaskInput,
  GetTasksFilters,
  Task,
  UpdateTaskInput,
} from "../types/tasks";

const SEARCH_DEBOUNCE_MS = 300;

const normalizeFilters = (
  search: string,
  isCompleted: boolean | undefined,
): GetTasksFilters => ({
  search: search.trim() || undefined,
  isCompleted,
});

const matchesFilters = (task: Task, filters: GetTasksFilters): boolean => {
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

const upsertTask = (tasks: Task[], nextTask: Task): Task[] => {
  const existingIndex = tasks.findIndex((task) => task.id === nextTask.id);

  if (existingIndex === -1) {
    return [nextTask, ...tasks];
  }

  const nextTasks = [...tasks];
  nextTasks[existingIndex] = nextTask;
  return nextTasks;
};

const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isCompleted, setIsCompleted] = useState<boolean | undefined>(
    undefined,
  );
  const [isFetching, setIsFetching] = useState(false);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const latestFetchIdRef = useRef(0);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [search]);

  const activeFilters = useMemo(
    () => normalizeFilters(debouncedSearch, isCompleted),
    [debouncedSearch, isCompleted],
  );

  const fetchTasks = async (filters: GetTasksFilters) => {
    const fetchId = latestFetchIdRef.current + 1;
    latestFetchIdRef.current = fetchId;
    setIsFetching(true);
    setError(null);

    try {
      const nextTasks = await getTasks(filters);

      if (latestFetchIdRef.current !== fetchId) {
        return;
      }

      setTasks(nextTasks);
    } catch (caughtError) {
      if (latestFetchIdRef.current !== fetchId) {
        return;
      }

      setError(
        caughtError instanceof Error
          ? caughtError
          : new Error("Failed to fetch tasks"),
      );
    } finally {
      if (latestFetchIdRef.current === fetchId) {
        setIsFetching(false);
      }
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void fetchTasks(activeFilters);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [activeFilters]);

  const refetch = async () => {
    await fetchTasks(normalizeFilters(search, isCompleted));
  };

  const createTask = async (input: CreateTaskInput): Promise<Task> => {
    setIsMutating(true);
    setError(null);

    try {
      const createdTask = await createTaskRequest(input);

      setTasks((currentTasks) =>
        matchesFilters(createdTask, activeFilters)
          ? upsertTask(currentTasks, createdTask)
          : currentTasks.filter((task) => task.id !== createdTask.id),
      );

      return createdTask;
    } catch (caughtError) {
      const nextError =
        caughtError instanceof Error
          ? caughtError
          : new Error("Failed to create task");
      setError(nextError);
      throw nextError;
    } finally {
      setIsMutating(false);
    }
  };

  const updateTask = async (
    id: string,
    input: UpdateTaskInput,
  ): Promise<Task> => {
    setIsMutating(true);
    setError(null);

    try {
      const updatedTask = await updateTaskRequest(id, input);

      setTasks((currentTasks) =>
        matchesFilters(updatedTask, activeFilters)
          ? upsertTask(currentTasks, updatedTask)
          : currentTasks.filter((task) => task.id !== updatedTask.id),
      );

      return updatedTask;
    } catch (caughtError) {
      const nextError =
        caughtError instanceof Error
          ? caughtError
          : new Error("Failed to update task");
      setError(nextError);
      throw nextError;
    } finally {
      setIsMutating(false);
    }
  };

  const deleteTask = async (id: string): Promise<void> => {
    setIsMutating(true);
    setError(null);

    try {
      await deleteTaskRequest(id);
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    } catch (caughtError) {
      const nextError =
        caughtError instanceof Error
          ? caughtError
          : new Error("Failed to delete task");
      setError(nextError);
      throw nextError;
    } finally {
      setIsMutating(false);
    }
  };

  return {
    tasks,
    loading: isFetching,
    mutating: isMutating,
    error,
    search,
    isCompleted,
    setSearch,
    setIsCompleted,
    refetch,
    createTask,
    updateTask,
    deleteTask,
  };
};

export default useTasks;

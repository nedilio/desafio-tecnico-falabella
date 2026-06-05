import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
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
import {
  matchesFilters,
  normalizeFilters,
  upsertTask,
} from "../helpers/task-helpers";
import { SEARCH_DEBOUNCE_MS } from "../constants/constants";

const useTaskFilters = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isCompleted, setIsCompleted] = useState<boolean | undefined>(
    undefined,
  );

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

  return {
    search,
    isCompleted,
    setSearch,
    setIsCompleted,
    activeFilters,
  };
};

interface UseTaskQueryResult {
  tasks: Task[];
  loading: boolean;
  error: Error | null;
  setTasks: Dispatch<SetStateAction<Task[]>>;
  refetch: () => Promise<void>;
}

const useTaskQuery = (
  activeFilters: GetTasksFilters,
  visibleFilters: GetTasksFilters,
): UseTaskQueryResult => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const latestFetchIdRef = useRef(0);

  const fetchTasks = async (filters: GetTasksFilters) => {
    const fetchId = latestFetchIdRef.current + 1;
    latestFetchIdRef.current = fetchId;
    setLoading(true);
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
        setLoading(false);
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
    await fetchTasks(visibleFilters);
  };

  return {
    tasks,
    loading,
    error,
    setTasks,
    refetch,
  };
};

interface UseTaskMutationsParams {
  activeFilters: GetTasksFilters;
  setTasks: Dispatch<SetStateAction<Task[]>>;
}

interface UseTaskMutationsResult {
  mutating: boolean;
  error: Error | null;
  createTask: (input: CreateTaskInput) => Promise<Task>;
  updateTask: (id: string, input: UpdateTaskInput) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
}

const useTaskMutations = ({
  activeFilters,
  setTasks,
}: UseTaskMutationsParams): UseTaskMutationsResult => {
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const createTask = async (input: CreateTaskInput): Promise<Task> => {
    setMutating(true);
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
      setMutating(false);
    }
  };

  const updateTask = async (
    id: string,
    input: UpdateTaskInput,
  ): Promise<Task> => {
    setMutating(true);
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
      setMutating(false);
    }
  };

  const deleteTask = async (id: string): Promise<void> => {
    setMutating(true);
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
      setMutating(false);
    }
  };

  return {
    mutating,
    error,
    createTask,
    updateTask,
    deleteTask,
  };
};

const useTasks = () => {
  const { search, isCompleted, setSearch, setIsCompleted, activeFilters } =
    useTaskFilters();
  const visibleFilters = useMemo(
    () => normalizeFilters(search, isCompleted),
    [search, isCompleted],
  );
  const {
    tasks,
    loading,
    error: queryError,
    setTasks,
    refetch,
  } = useTaskQuery(activeFilters, visibleFilters);
  const {
    mutating,
    error: mutationError,
    createTask,
    updateTask,
    deleteTask,
  } = useTaskMutations({
    activeFilters,
    setTasks,
  });

  return {
    tasks,
    loading,
    mutating,
    error: mutationError ?? queryError,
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

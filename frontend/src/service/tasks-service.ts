import { get, patch, post, remove } from "./api-client";
import type {
  CreateTaskInput,
  GetTasksFilters,
  Task,
  UpdateTaskInput,
} from "../types/tasks";
import { TASKS_PATH } from "../constants/constants";

export const getTasks = (filters?: GetTasksFilters): Promise<Task[]> =>
  get<Task[]>(TASKS_PATH, { query: filters });

export const getTaskById = (id: string): Promise<Task> =>
  get<Task>(`${TASKS_PATH}/${id}`);

export const createTask = (task: CreateTaskInput): Promise<Task> =>
  post<Task>(TASKS_PATH, { body: task });

export const updateTask = (id: string, task: UpdateTaskInput): Promise<Task> =>
  patch<Task>(`${TASKS_PATH}/${id}`, { body: task });

export const deleteTask = (id: string): Promise<void> =>
  remove(`${TASKS_PATH}/${id}`);

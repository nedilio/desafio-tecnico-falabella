export interface Task {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  isCompleted?: boolean;
}

export type UpdateTaskInput = Partial<CreateTaskInput>;

export interface GetTasksFilters {
  search?: string;
  isCompleted?: boolean;
}

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TaskList from "./TaskList";
import type { Task } from "../../types/tasks";

const buildTask = (overrides: Partial<Task> = {}): Task => ({
  id: "task-1",
  title: "Mi primera tarea",
  description: "Descripcion base",
  isCompleted: false,
  createdAt: "2026-06-05T00:00:00.000Z",
  updatedAt: "2026-06-05T00:00:00.000Z",
  ...overrides,
});

describe("TaskList", () => {
  it("shows the loading state when there are no tasks", () => {
    render(
      <TaskList
        tasks={[]}
        loading
        onToggleTask={vi.fn()}
        onDeleteTask={vi.fn()}
      />,
    );

    expect(screen.getByText("Cargando tareas...")).toBeInTheDocument();
  });

  it("renders pending and total counts", () => {
    render(
      <TaskList
        tasks={[
          buildTask({ id: "task-1", isCompleted: false }),
          buildTask({ id: "task-2", isCompleted: true, title: "Hecha" }),
        ]}
        onToggleTask={vi.fn()}
        onDeleteTask={vi.fn()}
      />,
    );

    expect(screen.getByText("1 pendientes")).toBeInTheDocument();
    expect(screen.getByText("2 tareas")).toBeInTheDocument();
  });

  it("calls onToggleTask when a checkbox changes", async () => {
    const user = userEvent.setup();
    const onToggleTask = vi.fn();

    render(
      <TaskList
        tasks={[buildTask()]}
        onToggleTask={onToggleTask}
        onDeleteTask={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("checkbox", { name: /mi primera tarea/i }));

    expect(onToggleTask).toHaveBeenCalledWith("task-1", true);
  });

  it("calls onDeleteTask when delete is pressed", async () => {
    const user = userEvent.setup();
    const onDeleteTask = vi.fn();

    render(
      <TaskList
        tasks={[buildTask()]}
        onToggleTask={vi.fn()}
        onDeleteTask={onDeleteTask}
      />,
    );

    await user.click(
      screen.getByRole("button", { name: /eliminar mi primera tarea/i }),
    );

    expect(onDeleteTask).toHaveBeenCalledWith("task-1");
  });

  it("shows the empty state when there are no tasks and not loading", () => {
    render(
      <TaskList
        tasks={[]}
        onToggleTask={vi.fn()}
        onDeleteTask={vi.fn()}
      />,
    );

    expect(screen.getByText("No se encontraron tareas.")).toBeInTheDocument();
  });
});

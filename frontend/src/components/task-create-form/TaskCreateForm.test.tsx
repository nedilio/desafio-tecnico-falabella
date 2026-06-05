import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TaskCreateForm from "./TaskCreateForm";

describe("TaskCreateForm", () => {
  it("submits trimmed title and optional description", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(<TaskCreateForm onSubmit={onSubmit} />);

    await user.type(screen.getByPlaceholderText("¿Qué hay que hacer?"), "  Nueva tarea  ");
    await user.type(screen.getByPlaceholderText("Añade una descripción..."), "  Detalle  ");
    await user.click(screen.getByRole("button", { name: /añadir tarea/i }));

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        title: "Nueva tarea",
        description: "Detalle",
      }),
    );
  });

  it("alerts and prevents submit when title is empty after trimming", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});

    render(<TaskCreateForm onSubmit={onSubmit} />);

    await user.type(screen.getByPlaceholderText("¿Qué hay que hacer?"), "   ");
    await user.click(screen.getByRole("button", { name: /añadir tarea/i }));

    expect(alertSpy).toHaveBeenCalledWith("Title is required");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("resets the form after a successful submit", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(<TaskCreateForm onSubmit={onSubmit} />);

    const titleInput = screen.getByPlaceholderText(
      "¿Qué hay que hacer?",
    ) as HTMLInputElement;
    const descriptionInput = screen.getByPlaceholderText(
      "Añade una descripción...",
    ) as HTMLTextAreaElement;

    await user.type(titleInput, "Nueva tarea");
    await user.type(descriptionInput, "Detalle");
    await user.click(screen.getByRole("button", { name: /añadir tarea/i }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(titleInput.value).toBe("");
    expect(descriptionInput.value).toBe("");
  });

  it("disables the submit button when loading", () => {
    render(<TaskCreateForm onSubmit={vi.fn()} loading />);

    expect(
      screen.getByRole("button", { name: /añadir tarea/i }),
    ).toBeDisabled();
  });
});

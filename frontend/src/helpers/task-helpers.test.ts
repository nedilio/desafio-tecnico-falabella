import { describe, expect, it } from "vitest";
import {
  matchesFilters,
  normalizeFilters,
  upsertTask,
} from "./task-helpers";
import type { Task } from "../types/tasks";

const buildTask = (overrides: Partial<Task> = {}): Task => ({
  id: "task-1",
  title: "Plan sprint",
  description: "Review backlog",
  isCompleted: false,
  createdAt: "2026-06-05T00:00:00.000Z",
  updatedAt: "2026-06-05T00:00:00.000Z",
  ...overrides,
});

describe("task-helpers", () => {
  describe("normalizeFilters", () => {
    it("trims search and removes empty strings", () => {
      expect(normalizeFilters("  hello  ", undefined)).toEqual({
        search: "hello",
        isCompleted: undefined,
      });
      expect(normalizeFilters("   ", true)).toEqual({
        search: undefined,
        isCompleted: true,
      });
    });
  });

  describe("matchesFilters", () => {
    it("matches by completion status", () => {
      const task = buildTask({ isCompleted: true });

      expect(matchesFilters(task, { isCompleted: true })).toBe(true);
      expect(matchesFilters(task, { isCompleted: false })).toBe(false);
    });

    it("matches title and description without case sensitivity", () => {
      const task = buildTask({
        title: "Diseñar Dashboard",
        description: "Mockup principal",
      });

      expect(matchesFilters(task, { search: "dashboard" })).toBe(true);
      expect(matchesFilters(task, { search: "MOCKUP" })).toBe(true);
      expect(matchesFilters(task, { search: "api" })).toBe(false);
    });
  });

  describe("upsertTask", () => {
    it("prepends a task when it does not exist", () => {
      const existing = buildTask({ id: "task-1" });
      const nextTask = buildTask({ id: "task-2", title: "Nueva tarea" });

      expect(upsertTask([existing], nextTask)).toEqual([nextTask, existing]);
    });

    it("replaces an existing task without duplicating it", () => {
      const current = buildTask({ title: "Old title" });
      const updated = buildTask({ title: "Updated title" });

      expect(upsertTask([current], updated)).toEqual([updated]);
    });
  });
});

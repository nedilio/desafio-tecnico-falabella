import type { ChangeEvent } from "react";

export interface TaskFiltersProps {
  search: string;
  isCompleted: boolean | undefined;
  loading?: boolean;
  onSearchChange(value: string): void;
  onStatusChange(value: boolean | undefined): void;
  onRefresh(): void;
}

const getStatusValue = (value: boolean | undefined): string => {
  if (value === true) {
    return "true";
  }

  if (value === false) {
    return "false";
  }

  return "";
};

const parseStatusValue = (value: string): boolean | undefined => {
  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  return undefined;
};

function TaskFilters({
  search,
  isCompleted,
  loading = false,
  onSearchChange,
  onStatusChange,
  onRefresh,
}: TaskFiltersProps) {
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const handleStatusChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onStatusChange(parseStatusValue(event.target.value));
  };

  return (
    <section
      className="my-6 flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white/70 p-4"
      aria-label="Task filters"
    >
      <div className="flex min-w-45 flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-700" htmlFor="search">
          Search:
        </label>
        <input
          className="min-h-10 rounded-lg border border-slate-200 px-3 outline-none transition focus:border-slate-400"
          type="text"
          id="search"
          name="search"
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      <div className="flex min-w-45 flex-col gap-1.5">
        <label
          className="text-sm font-medium text-slate-700"
          htmlFor="isCompleted"
        >
          Status:
        </label>
        <select
          className="min-h-10 rounded-lg border border-slate-200 px-3 outline-none transition focus:border-slate-400"
          name="isCompleted"
          id="isCompleted"
          value={getStatusValue(isCompleted)}
          onChange={handleStatusChange}
        >
          <option value="">Todas</option>
          <option value="true">Completadas</option>
          <option value="false">Pendientes</option>
        </select>
      </div>

      <button
        className="min-h-10 rounded-lg border border-slate-200 px-3 font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
        type="button"
        onClick={onRefresh}
        disabled={loading}
      >
        Refresh
      </button>
    </section>
  );
}

export default TaskFilters;

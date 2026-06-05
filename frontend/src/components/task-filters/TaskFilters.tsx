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
    <section className="task-filters" aria-label="Task filters">
      <div className="task-filters__field">
        <label htmlFor="search">Search:</label>
        <input
          type="text"
          id="search"
          name="search"
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      <div className="task-filters__field">
        <label htmlFor="isCompleted">Status:</label>
        <select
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
        className="task-filters__refresh"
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

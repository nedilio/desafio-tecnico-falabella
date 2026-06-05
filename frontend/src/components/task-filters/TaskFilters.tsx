import type { ChangeEvent } from "react";

export interface TaskFiltersProps {
  search: string;
  isCompleted: boolean | undefined;
  loading?: boolean;
  onSearchChange(value: string): void;
  onStatusChange(value: boolean | undefined): void;
  onRefresh(): void;
}

const STATUS_OPTIONS = [
  { label: "Todas", value: undefined },
  { label: "Pendientes", value: false },
  { label: "Completadas", value: true },
] as const;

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

  return (
    <section
      className="grid items-center gap-4 md:grid-cols-2 xl:grid-cols-3"
      aria-label="Task filters"
    >
      <div className="relative">
        <input
          className="min-h-14 w-full rounded-xl border border-app-border/30 bg-app-panel px-4 pr-12 text-base text-app-text outline-none transition placeholder:text-app-text-muted/60 focus:border-app-primary focus:ring-2 focus:ring-app-primary/20"
          type="text"
          id="search"
          name="search"
          value={search}
          onChange={handleSearchChange}
          placeholder="Buscar tareas..."
        />
        <span
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-app-text-muted/60"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path
              d="M21 21L15.8 15.8M17 10.5C17 14.0899 14.0899 17 10.5 17C6.91015 17 4 14.0899 4 10.5C4 6.91015 6.91015 4 10.5 4C14.0899 4 17 6.91015 17 10.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <button
        className="inline-flex h-14 w-14 items-center justify-center justify-self-start rounded-xl border border-app-border/20 bg-app-panel text-app-text-muted transition hover:bg-app-card disabled:cursor-not-allowed disabled:opacity-60"
        type="button"
        onClick={onRefresh}
        disabled={loading}
        aria-label="Refrescar tareas"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M20 11C20 7.13401 16.866 4 13 4C10.3623 4 8.06536 5.45707 6.86857 7.61179M4 13C4 16.866 7.13401 20 11 20C13.6377 20 15.9346 18.5429 17.1314 16.3882M4 8V13H9M20 16V11H15"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        className="inline-flex w-full gap-2 rounded-xl bg-app-card p-1 md:col-span-2 xl:col-span-1 xl:w-auto"
        role="tablist"
        aria-label="Task status"
      >
        {STATUS_OPTIONS.map((option) => {
          const isActive = isCompleted === option.value;

          return (
            <button
              key={option.label}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 xl:flex-none ${
                isActive
                  ? "bg-app-primary text-white"
                  : "bg-transparent text-app-text/80"
              }`}
              onClick={() => onStatusChange(option.value)}
              disabled={loading}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default TaskFilters;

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
      className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_62px] xl:grid-cols-[minmax(0,1fr)_62px_auto]"
      aria-label="Task filters"
    >
      <div className="relative">
        <input
          className="min-h-[62px] w-full rounded-[18px] border border-app-border/34 bg-white/24 px-5 pr-14 text-base text-white outline-none transition placeholder:text-app-text-soft/64 focus:border-app-primary-soft focus:shadow-[0_0_0_4px_rgba(102,117,255,0.16)]"
          type="text"
          id="search"
          name="search"
          value={search}
          onChange={handleSearchChange}
          placeholder="Buscar tareas..."
        />
        <span
          className="pointer-events-none absolute top-1/2 right-[18px] -translate-y-1/2 text-app-text-soft/64"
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
        className="inline-flex h-[62px] w-[62px] items-center justify-center rounded-[18px] border border-app-border/24 bg-app-panel-deep/84 text-app-text-soft/78 transition hover:translate-y-[-1px] hover:border-app-border/46 hover:bg-app-card-deep/96 disabled:cursor-not-allowed disabled:opacity-60"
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
        className="inline-flex w-full gap-2 rounded-[20px] border border-app-border/18 bg-gradient-to-b from-app-border/50 to-app-card/50 p-1.5 md:col-span-2 xl:col-span-1 xl:w-auto"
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
              className={`flex-1 rounded-[14px] px-4 py-3.5 text-base font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 xl:flex-none ${
                isActive
                  ? "bg-gradient-to-b from-app-primary to-app-primary-strong text-white shadow-[0_10px_24px_rgba(70,84,210,0.28)]"
                  : "bg-transparent text-app-text/88"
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

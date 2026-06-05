import TaskCreateForm from "./components/task-create-form/TaskCreateForm";
import TaskFilters from "./components/task-filters/TaskFilters";
import TaskList from "./components/task-list/TaskList";
import useTasks from "./hooks/use-tasks";

function App() {
  const {
    tasks,
    loading,
    mutating,
    error,
    search,
    isCompleted,
    setSearch,
    setIsCompleted,
    refetch,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const handleCreateTask = async (input: {
    title: string;
    description?: string;
  }) => {
    try {
      await createTask(input);
    } catch (caughtError) {
      console.error("Error creating task:", caughtError);
    }
  };

  const handleToggleTask = async (id: string, checked: boolean) => {
    try {
      await updateTask(id, { isCompleted: checked });
    } catch (caughtError) {
      console.error("Error updating task:", caughtError);
    }
  };

  const handleDeleteTask = async (id: string) => {
    const shouldDelete = window.confirm("Delete this task?");

    if (!shouldDelete) {
      return;
    }

    try {
      await deleteTask(id);
    } catch (caughtError) {
      console.error("Error deleting task:", caughtError);
    }
  };

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((task) => !task.isCompleted).length;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,color-mix(in_srgb,var(--color-app-primary-soft)_18%,transparent),transparent_28%),radial-gradient(circle_at_bottom_right,color-mix(in_srgb,var(--color-app-primary)_12%,transparent),transparent_24%),linear-gradient(180deg,var(--color-app-bg-top)_0%,var(--color-app-bg)_100%)] px-4 py-8 md:px-8">
      <div className="pointer-events-none absolute -left-30 -top-20 h-[420px] w-[420px] rounded-full bg-app-primary-soft/30 blur-[80px]" />
      <div className="pointer-events-none absolute -right-30 -bottom-35 h-[420px] w-[420px] rounded-full bg-app-primary/20 blur-[80px]" />

      <section className="relative z-10 mx-auto flex max-w-[1460px] flex-col gap-8 rounded-[42px] border border-app-border/12 bg-gradient-to-b from-app-shell/96 to-app-bg/96 px-5 py-6 shadow-[0_30px_80px_rgba(3,7,18,0.55),inset_0_1px_0_rgba(255,255,255,0.04)] md:px-8 md:py-8">
        <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mb-1.5 text-sm uppercase tracking-[0.18em] text-app-kicker/72">
              Organiza tu dia
            </p>
            <h1 className="m-0 text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.05em] text-app-title [text-shadow:0_0_24px_rgba(119,135,255,0.18)]">
              TaskMind
            </h1>
          </div>

          <div className="inline-flex w-fit items-center gap-3.5 rounded-2xl border border-app-primary-soft/32 bg-gradient-to-b from-app-primary-soft to-app-primary-strong px-5 py-3.5 text-base font-semibold text-app-text-soft shadow-[0_14px_30px_rgba(58,71,180,0.28)]">
            <span>{pendingTasks} pendientes</span>
            <span className="h-[18px] w-px bg-white/26" />
            <span>{totalTasks} totales</span>
          </div>
        </header>

        <div className="grid items-start gap-8 md:grid-cols-[320px_minmax(0,1fr)] lg:grid-cols-[360px_minmax(0,1fr)]">
          <TaskCreateForm
            loading={loading || mutating}
            onSubmit={handleCreateTask}
          />

          <section className="grid gap-5">
            <TaskFilters
              search={search}
              isCompleted={isCompleted}
              loading={loading || mutating}
              onSearchChange={setSearch}
              onStatusChange={setIsCompleted}
              onRefresh={() => void refetch()}
            />

            {error ? (
              <p className="m-0 rounded-2xl border border-app-danger/28 bg-app-danger-strong/35 px-4 py-3.5 text-sm text-rose-100">
                {error.message}
              </p>
            ) : null}

            <TaskList
              tasks={tasks}
              loading={loading || mutating}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;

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
    <main className="relative min-h-screen overflow-hidden bg-app-bg px-4 py-8 md:px-8">
      <div className="pointer-events-none absolute -left-24 -top-16 h-96 w-96 rounded-full bg-app-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-app-primary/10 blur-3xl" />

      <section className="relative z-10 mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl border border-app-border/10 bg-app-shell px-5 py-6 shadow-xl md:px-8 md:py-8">
        <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mb-1.5 text-sm uppercase tracking-wide text-app-kicker/72">
              Organiza tu dia
            </p>
            <h1 className="m-0 text-5xl leading-none font-bold tracking-tighter text-app-title md:text-6xl lg:text-7xl">
              TaskMind
            </h1>
          </div>

          <div className="inline-flex w-fit items-center gap-3 rounded-xl bg-app-primary px-4 py-3 text-sm font-semibold text-app-text-soft">
            <span>{pendingTasks} pendientes</span>
            <span className="h-4 w-px bg-white/25" />
            <span>{totalTasks} totales</span>
          </div>
        </header>

        <div className="grid items-start gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <TaskCreateForm
              loading={loading || mutating}
              onSubmit={handleCreateTask}
            />
          </div>

          <section className="grid gap-5 md:col-span-2">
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

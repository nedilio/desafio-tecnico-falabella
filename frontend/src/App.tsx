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

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold underline">Task Manager!</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="col-span-1">
          <TaskCreateForm
            loading={loading || mutating}
            onSubmit={handleCreateTask}
          />
        </div>
        <div className="col-span-2">
          <TaskFilters
            search={search}
            isCompleted={isCompleted}
            loading={loading || mutating}
            onSearchChange={setSearch}
            onStatusChange={setIsCompleted}
            onRefresh={() => void refetch()}
          />

          <TaskList
            tasks={tasks}
            loading={loading || mutating}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      </div>

      {error ? <p>{error.message}</p> : null}
    </div>
  );
}

export default App;

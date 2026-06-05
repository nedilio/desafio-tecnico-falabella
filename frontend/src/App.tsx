import "./App.css";
import TaskFilters from "./components/task-filters/TaskFilters";
import useTasks from "./hooks/use-tasks";

function App() {
  const {
    tasks,
    loading,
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

  const handleCreateTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();

    if (!title) {
      alert("Title is required");
      return;
    }

    try {
      await createTask({
        title,
        description: description || undefined,
      });
      form.reset();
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
    <div>
      <h1 className="text-3xl font-bold underline">Task Manager!</h1>

      <TaskFilters
        search={search}
        isCompleted={isCompleted}
        loading={loading}
        onSearchChange={setSearch}
        onStatusChange={setIsCompleted}
        onRefresh={() => void refetch()}
      />

      <div>
        <h2>Crear Tarea</h2>
        <form onSubmit={handleCreateTask}>
          <div>
            <label htmlFor="title">Título:</label>
            <input type="text" id="title" name="title" />
          </div>
          <div>
            <label htmlFor="description">Descripción:</label>
            <textarea id="description" name="description"></textarea>
          </div>
          <button type="submit" disabled={loading}>
            Crear
          </button>
        </form>
      </div>

      {loading ? <p>Loading tasks...</p> : null}
      {error ? <p>{error.message}</p> : null}

      <div>Tareas: {tasks.length}</div>
      {tasks.length > 0 ? (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <label>
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={(e) => handleToggleTask(task.id, e.target.checked)}
                />
                {task.title}
              </label>
              {task.description ? <p>{task.description}</p> : null}
              <button type="button" onClick={() => handleDeleteTask(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No tasks found.</p>
      )}
    </div>
  );
}

export default App;

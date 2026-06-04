import "./App.css";
import useTasks from "./hooks/use-tasks";

function App() {
  const { tasks, setSearch, setIsCompleted } = useTasks();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setIsCompleted(
      value === "true" ? true : value === "false" ? false : undefined,
    );
  };

  const handleCreateTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;

    if (!title) {
      alert("Title is required");
      return;
    }

    console.log("Crear tarea", { title, description });
    // Aquí puedes llamar al servicio para crear la tarea
  };

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold underline">Task Manager!</h1>
        <div>
          <label htmlFor="search">Search:</label>
          <input
            type="text"
            id="search"
            name="search"
            onChange={handleSearchChange}
          />

          <label htmlFor="isCompleted">Status:</label>
          <select
            name="isCompleted"
            id="isCompleted"
            onChange={handleStatusChange}
          >
            <option value="">Todas</option>
            <option value="true">Completadas</option>
            <option value="false">Pendientes</option>
          </select>
        </div>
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
            <button type="submit">Crear</button>
          </form>
        </div>
        <div>Tareas: {tasks.length}</div>
        {tasks.length > 0 ? (
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>{task.title}</li>
            ))}
          </ul>
        ) : (
          <p>No tasks found.</p>
        )}
      </div>
    </>
  );
}

export default App;

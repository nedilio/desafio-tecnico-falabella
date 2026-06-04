import "./App.css";
import useTasks from "./hooks/use-tasks";

function App() {
  const tasks = useTasks();

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold underline">Task Manager!</h1>
        <label htmlFor="search">Search:</label>
        <input type="text" id="search" name="search" />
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

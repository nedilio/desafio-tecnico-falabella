import { useEffect, useState } from "react";
import { getTasks } from "../service/tasks-service";
import type { Task } from "../types/tasks";

const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [isCompleted, setIsCompleted] = useState<boolean | undefined>(
    undefined,
  );

  useEffect(() => {
    const filters = {
      search: search || undefined,
      isCompleted: isCompleted,
    };

    const fetchTasks = async () => {
      try {
        const tasks = await getTasks(filters);
        setTasks(tasks);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, [search, isCompleted]);

  return { tasks, setSearch, setIsCompleted };
};

export default useTasks;

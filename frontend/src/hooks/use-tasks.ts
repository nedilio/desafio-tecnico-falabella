import { useEffect, useState } from "react";
import { getTasks } from "../service/tasks-service";
import type { Task } from "../types/tasks";

const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const tasks = await getTasks();
        setTasks(tasks);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  return tasks;
};

export default useTasks;

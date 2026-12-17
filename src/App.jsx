import { useState, useEffect } from "react";
import AddTask from "./component/AddTask";
import TodoList from "./component/TodoList";
import apiRequest from "./apiRequest";

const API_URL = "http://localhost:3500/tasks";

const App = () => {
  const [tasks, setTasks] = useState([]);

  const fetchItems = async () => {
    try {
      const response = await apiRequest(
        API_URL,
        undefined,
        "Failed to fetch tasks",
      );

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  // GET - Fetch tasks
  useEffect(() => {
    fetchItems();
  }, []);

  // POST - Add a new task
  const taskSkeleton = async (taskName) => {
    const newTask = {
      id: Date.now(),
      taskTitle: taskName,
      completed: false,
    };

    try {
      await apiRequest(
        API_URL,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newTask),
        },
        "Failed to add task",
      );

      await fetchItems();
    } catch (error) {
      console.log(error);
    }
  };

  // PATCH - Update task
  const handleToggle = async (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );

    const updatedTask = updatedTasks.find((task) => task.id === id);

    try {
      await apiRequest(
        `${API_URL}/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            completed: updatedTask.completed,
          }),
        },
        "Failed to update task",
      );

      await fetchItems();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE - Delete task
  const handleDelete = async (id) => {
    try {
      await apiRequest(
        `${API_URL}/${id}`,
        {
          method: "DELETE",
        },
        "Failed to delete task",
      );

      await fetchItems();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <AddTask taskSkeleton={taskSkeleton} />

      <TodoList
        tasks={tasks}
        handleToggle={handleToggle}
        handleDelete={handleDelete}
      />
    </>
  );
};

export default App;

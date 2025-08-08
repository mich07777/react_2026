import { createContext, useState } from "react";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => setTasks([...tasks, task]);

  const deleteTask = (index) =>
    setTasks(tasks.filter((_, i) => i !== index));

  const updateTask = (index, updatedTask) =>
    setTasks(tasks.map((task, i) => (i === index ? updatedTask : task)));

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask, updateTask }}>
      {children}
    </TaskContext.Provider>
  );
};

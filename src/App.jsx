import { useEffect, useMemo, useState } from "react";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";

const defaultTasks = [
  { id: 1, title: "Купить хлеб", done: false },
  { id: 2, title: "Позвонить другу", done: true },
  { id: 3, title: "Сделать зарядку", done: false },
];

const storageKey = "lab5-tasks";

function useTasks() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        localStorage.removeItem(storageKey);
      }
    }
    return defaultTasks;
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  }, [tasks]);

  return [tasks, setTasks];
}

export default function App() {
  const [tasks, setTasks] = useTasks();
  const [filter, setFilter] = useState("all");

  const addTask = (title) => {
    setTasks((prev) => [...prev, { id: Date.now(), title, done: false }]);
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filtered = useMemo(
    () =>
      tasks.filter((task) => {
        if (filter === "active") return !task.done;
        if (filter === "done") return task.done;
        return true;
      }),
    [tasks, filter]
  );

  return (
    <div className="app">
      <header>
        <h1>Список задач</h1>
      </header>

      <div className="card">
        <AddTaskForm onAdd={addTask} />
      </div>

      <div className="card">
        <Filter value={filter} onChange={setFilter} />
        <TaskList tasks={filtered} onToggle={toggleTask} onDelete={deleteTask} />
      </div>
    </div>
  );
}

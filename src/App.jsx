import React, { useEffect, useMemo, useState } from "react";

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

function AddTaskForm({ onAdd }) {
  const [value, setValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = value.trim();
    if (!text) return;
    onAdd(text);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Новая задача"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}

function Task({ task, onToggle, onDelete }) {
  return (
    <div className={"task" + (task.done ? " task--done" : "")}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label="Сделано"
      />
      <div className="task__title">{task.title}</div>
      <button onClick={() => onDelete(task.id)}>Удалить</button>
    </div>
  );
}

function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) {
    return <p>Нет задач для отображения.</p>;
  }
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <Task key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}

function Filter({ value, onChange }) {
  return (
    <div className="filter">
      <span>Показать:</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="all">Все</option>
        <option value="active">Невыполненные</option>
        <option value="done">Выполненные</option>
      </select>
    </div>
  );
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
        <p>Простой React без сборки.</p>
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


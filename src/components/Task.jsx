function Task({ task, onToggle, onDelete }) {
  return (
    <div className={"task" + (task.done ? " task--done" : "")}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      <div className="task__title">{task.title}</div>
      <button onClick={() => onDelete(task.id)}>Удалить</button>
    </div>
  );
}

export default Task;


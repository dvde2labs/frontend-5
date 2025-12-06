import Task from "./Task";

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

export default TaskList;


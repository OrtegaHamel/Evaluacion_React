function TaskList({ tasks, onDeleteTask }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No hay tareas</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className="task-item">
          <span>{task.text}</span>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDeleteTask(task.id)}
          >
            Eliminar tarea
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;

import { useState } from "react";
import TaskList from "./TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now(),
      text: trimmed,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setInputValue("");
  };

  const handleDeleteTask = (idToDelete) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== idToDelete));
  };

  return (
    <main className="app-container">
      <header>
        <h1>Lista de Tareas</h1>
      </header>

      <form onSubmit={handleAddTask} className="task-form">
        <input
          id="task-input"
          type="text"
          placeholder="Escribe una tarea..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Agregar tarea</button>
      </form>

      <TaskList tasks={tasks} onDeleteTask={handleDeleteTask} />
    </main>
  );
}

export default App;

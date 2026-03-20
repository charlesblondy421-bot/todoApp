import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus, Trash, CheckCircle } from "lucide-react";
import "./App.css";

function App() {
  const iconSize = 16;

  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    isComplete: false,
  });

  const [taskList, setTaskList] = useState([]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    if (!task.title) return;

    const newTask = { ...task, id: uuidv4(), isComplete: false };
    setTaskList((previous) => [...previous, newTask]);

    setFormData({
      title: "",
      desc: "",
      isComplete: false,
    });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
    const updatedList = taskList.map((task) =>
      task.id === id ? { ...task, isComplete: true } : task
    );
    setTaskList(updatedList);
  }

  const todoTasks = taskList.filter((task) => !task.isComplete);
  const completedTasks = taskList.filter((task) => task.isComplete);

  return (
    <div className="container">
      <h1 className="app-title">Task Manager</h1>

      <form className="task-form">
        <input
          type="text"
          name="title"
          placeholder="Enter task"
          onChange={handleChange}
          value={formData.title}
        />

        <input
          type="text"
          name="desc"
          placeholder="Enter task description"
          onChange={handleChange}
          value={formData.desc}
        />

        <button
          type="button"
          className="add-btn"
          onClick={() => add(formData)}
        >
          <Plus size={iconSize} />
          Add Task
        </button>
      </form>

      <div className="section">
        <h2>To Do</h2>
        <ul>
          {todoTasks.map((task) => (
            <li key={task.id}>
              <p className="task-title">{task.title}</p>
              <p className="task-desc">{task.desc}</p>

              <div className="task-actions">
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash size={iconSize} />
                  Delete
                </button>

                <button
                  className="complete-btn"
                  onClick={() => complete(task.id)}
                >
                  <CheckCircle size={iconSize} />
                  Complete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="section completed">
        <h2>Completed</h2>
        <ul>
          {completedTasks.map((task) => (
            <li key={task.id} className="completed-task">
              <p className="task-title">{task.title}</p>
              <p className="task-desc">{task.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
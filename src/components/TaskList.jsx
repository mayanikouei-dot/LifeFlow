import { useEffect, useState } from "react";
import { auth } from "../firebase";
import {
  addTask,
  deleteTask,
  listenToTasks,
  toggleTask,
} from "../services/taskService";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;

    const unsubscribe = listenToTasks(user.uid, setTasks);

    return () => unsubscribe();
  }, [user]);

  async function handleAddTask() {
    if (!newTask.trim() || !user) return;

    await addTask(user.uid, newTask.trim());
    setNewTask("");
  }

  async function handleToggleTask(task) {
    if (!user) return;

    await toggleTask(user.uid, task.id, task.done);
  }

  async function handleDeleteTask(taskId) {
    if (!user) return;

    await deleteTask(user.uid, taskId);
  }

  return (
    <div className="task-list-card">
      <div className="task-header">
        <div>
          <p>Today's Tasks</p>
          <h3>Stay on track</h3>
        </div>
      </div>

      <div className="task-input-row">
        <input
          value={newTask}
          placeholder="Add a new task..."
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAddTask();
          }}
        />

        <button type="button" onClick={handleAddTask}>
          Add
        </button>
      </div>

      <div className="tasks">
        {tasks.length === 0 && (
          <p className="empty-state">No tasks yet. Add your first one ✨</p>
        )}

        {tasks.map((task) => (
          <div key={task.id} className={task.done ? "task done" : "task"}>
            <button type="button" onClick={() => handleToggleTask(task)}>
              {task.done ? "✓" : ""}
            </button>

            <span>{task.text}</span>

            <button
              type="button"
              className="delete-task"
              onClick={() => handleDeleteTask(task.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;
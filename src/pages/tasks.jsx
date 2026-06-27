import { useNavigate } from "react-router-dom";
import TaskList from "../components/TaskList";

function Tasks() {
  const navigate = useNavigate();

  return (
    <section className="dashboard-page">
      <div className="dashboard-shell">
        <button className="back-circle" onClick={() => navigate("/dashboard")}>
          ←
        </button>

        <div className="dashboard-hero">
          <div>
            <p className="auth-kicker">Tasks</p>
            <h2>Your task manager ✅</h2>
            <p className="auth-subtitle">
              Add, complete, and organize your daily priorities.
            </p>
          </div>
        </div>

        <div className="dashboard-card wide-card">
          <TaskList />
        </div>
      </div>
    </section>
  );
}

export default Tasks;
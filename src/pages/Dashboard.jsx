import { useNavigate } from "react-router-dom";

import FlowScore from "../components/FlowScore";
import TaskList from "../components/TaskList";
import HabitTracker from "../components/HabitTracker";
import DailySchedule from "../components/DailySchedule";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <section className="dashboard-page">
      <div className="dashboard-shell">
        <div className="dashboard-topbar">
          <div className="dashboard-left">
            <button className="back-circle" onClick={() => navigate("/")}>
              ←
            </button>

            <div className="dashboard-brand">
              <span>✦</span>
              <p>LifeFlow</p>
            </div>
          </div>

          <button className="nav-btn" onClick={() => navigate("/profile")}>
            Settings
          </button>
        </div>

        <div className="dashboard-hero">
          <div>
            <p className="auth-kicker">Your life command center</p>
            <h2>Good afternoon 👋</h2>
            <p className="auth-subtitle">
              LifeFlow is organizing your tasks, habits, schedule, focus, and next best move.
            </p>
          </div>

          <button className="primary-btn" onClick={() => navigate("/ai")}>
            Ask Flow AI ✦
          </button>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card big-card">
            <p>Today's Flow</p>
            <h3>68%</h3>
            <span>You're moving strong today.</span>
            <div className="progress">
              <div style={{ width: "68%" }}></div>
            </div>
          </div>

          <div className="dashboard-card">
            <p>Priority Tasks</p>
            <h3>4 / 6</h3>
            <span>2 high-priority tasks left</span>
          </div>

          <div className="dashboard-card">
            <FlowScore />
          </div>

          <div className="dashboard-card ai-suggestion">
            <p>Flow AI Suggestion</p>
            <h3>Start with your hardest task.</h3>
            <span>
              You have 45 free minutes. Finish one important assignment before
              adding anything new.
            </span>
          </div>

          <div className="dashboard-card wide-card">
            <DailySchedule />
          </div>

          <div className="dashboard-card wide-card">
            <TaskList />
          </div>

          <div className="dashboard-card wide-card">
            <HabitTracker />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
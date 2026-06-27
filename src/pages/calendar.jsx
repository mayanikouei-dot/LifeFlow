import { useNavigate } from "react-router-dom";
import DailySchedule from "../components/DailySchedule";

function Calendar() {
  const navigate = useNavigate();

  return (
    <section className="dashboard-page">
      <div className="dashboard-shell">
        <button className="back-circle" onClick={() => navigate("/dashboard")}>
          ←
        </button>

        <div className="dashboard-hero">
          <div>
            <p className="auth-kicker">Calendar</p>
            <h2>Your daily schedule 📅</h2>
            <p className="auth-subtitle">
              Plan your day and keep important events in one place.
            </p>
          </div>
        </div>

        <div className="dashboard-card wide-card">
          <DailySchedule />
        </div>
      </div>
    </section>
  );
}

export default Calendar;
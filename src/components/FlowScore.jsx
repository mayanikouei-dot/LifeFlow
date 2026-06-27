function FlowScore() {
  const tasks = JSON.parse(localStorage.getItem("lifeflow_tasks")) || [];
  const habits = JSON.parse(localStorage.getItem("lifeflow_habits")) || [];
  const schedule = JSON.parse(localStorage.getItem("lifeflow_schedule")) || [];

  const completedTasks = tasks.filter((task) => task.done).length;
  const taskScore = tasks.length ? (completedTasks / tasks.length) * 40 : 20;

  const habitScore = habits.length
    ? (habits.reduce((total, habit) => total + habit.done / habit.goal, 0) /
        habits.length) *
      40
    : 20;

  const scheduleScore = schedule.length ? 20 : 0;

  const score = Math.round(taskScore + habitScore + scheduleScore);

  return (
    <div className="flow-score-card">
      <p>Flow Score</p>
      <h3>{score}%</h3>
      <span>
        {score >= 80
          ? "Your day is flowing beautifully."
          : score >= 50
          ? "You’re building momentum."
          : "Start with one small win."}
      </span>

      <div className="flow-ring">
        <div>{score}%</div>
      </div>
    </div>
  );
}

export default FlowScore;
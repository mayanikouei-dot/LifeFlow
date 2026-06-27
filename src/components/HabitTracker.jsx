import { useEffect, useState } from "react";

const DEFAULT_HABITS = [
  { id: 1, icon: "💧", name: "Water", goal: 8, done: 6 },
  { id: 2, icon: "🇫🇷", name: "French", goal: 1, done: 1 },
  { id: 3, icon: "😴", name: "Sleep", goal: 8, done: 7 },
];

function HabitTracker() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("lifeflow_habits");

    if (saved) {
      return JSON.parse(saved);
    }

    return DEFAULT_HABITS;
  });

  useEffect(() => {
    localStorage.setItem("lifeflow_habits", JSON.stringify(habits));
  }, [habits]);

  function addProgress(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id && habit.done < habit.goal
          ? { ...habit, done: habit.done + 1 }
          : habit
      )
    );
  }

  function resetHabit(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, done: 0 } : habit
      )
    );
  }

  return (
    <div className="habit-card">
      <div className="task-header">
        <div>
          <p>Daily Habits</p>
          <h3>Build your streak</h3>
        </div>
      </div>

      <div className="habit-list">
        {habits.map((habit) => {
          const percent = Math.round((habit.done / habit.goal) * 100);

          return (
            <div className="habit-item" key={habit.id}>
              <div className="habit-icon">{habit.icon}</div>

              <div className="habit-info">
                <div className="habit-row">
                  <strong>{habit.name}</strong>
                  <span>
                    {habit.done}/{habit.goal}
                  </span>
                </div>

                <div className="habit-progress">
                  <div style={{ width: `${percent}%` }}></div>
                </div>
              </div>

              <button type="button" onClick={() => addProgress(habit.id)}>
                +
              </button>

              <button type="button" onClick={() => resetHabit(habit.id)}>
                ↺
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HabitTracker;
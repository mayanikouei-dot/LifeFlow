import { useEffect, useState } from "react";

const DEFAULT_EVENTS = [
  { id: 1, time: "8:00 AM", title: "Morning routine" },
  { id: 2, time: "4:30 PM", title: "Homework focus block" },
  { id: 3, time: "6:00 PM", title: "Volleyball practice" },
];

function DailySchedule() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem("lifeflow_schedule");
    return saved ? JSON.parse(saved) : DEFAULT_EVENTS;
  });

  const [time, setTime] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("lifeflow_schedule", JSON.stringify(events));
  }, [events]);

  function addEvent() {
    if (!time.trim() || !title.trim()) return;

    setEvents([
      ...events,
      {
        id: Date.now(),
        time: time.trim(),
        title: title.trim(),
      },
    ]);

    setTime("");
    setTitle("");
  }

  function deleteEvent(id) {
    setEvents(events.filter((event) => event.id !== id));
  }

  return (
    <div className="schedule-card">
      <div className="task-header">
        <div>
          <p>Today’s Schedule</p>
          <h3>Plan your day</h3>
        </div>
      </div>

      <div className="schedule-input-row">
        <input
          value={time}
          placeholder="Time"
          onChange={(e) => setTime(e.target.value)}
        />

        <input
          value={title}
          placeholder="Event"
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addEvent();
          }}
        />

        <button type="button" onClick={addEvent}>
          Add
        </button>
      </div>

      <div className="schedule-list">
        {events.map((event) => (
          <div className="schedule-item" key={event.id}>
            <strong>{event.time}</strong>
            <span>{event.title}</span>
            <button type="button" onClick={() => deleteEvent(event.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailySchedule;
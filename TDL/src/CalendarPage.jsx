import React, { useState } from "react";
import "./CalendarPage.css";

function CalendarPage() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [notes, setNotes] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [input, setInput] = useState("");

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);

  const handlePrev = () => {



    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else setCurrentMonth(currentMonth - 1);
  };

  const handleNext = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else setCurrentMonth(currentMonth + 1);
  };

  const handleDateClick = (day) => {
    const dateKey = `${currentYear}-${currentMonth + 1}-${day}`;
    setSelectedDate(dateKey);
    setInput(notes[dateKey] || "");
  };

  const handleSaveNote = () => {
    

    if (selectedDate) {
      setNotes({ ...notes, [selectedDate]: input });
      setInput("");
      alert("Note saved!");
    }
  };

  // Create blank spaces before 1st day
  const blanks = Array(firstDay).fill(null);
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="calendar-container">
      <h1>📅 Calendar</h1>
      <div className="calendar-header">
        <button onClick={handlePrev}>⬅️</button>
        <h2>{months[currentMonth]} {currentYear}</h2>
        <button onClick={handleNext}>➡️</button>
      </div>

      <div className="calendar-grid">
        {days.map((day, i) => (
          <div key={i} className="day-name">{day}</div>
        ))}

        {blanks.map((_, i) => (
          <div key={`b${i}`} className="empty"></div>
        ))}

        {daysArray.map((day) => {
          const dateKey = `${currentYear}-${currentMonth + 1}-${day}`;
          const hasNote = notes[dateKey];
          return (
            <div
              key={day}
              className={`day ${hasNote ? "has-note" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              <span>{day}</span>
              {hasNote && <div className="dot"></div>}
            </div>
          );
        })}
      </div>

      {selectedDate && (
        <div className="note-section">
          <h3>🗒️ {selectedDate}</h3>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write your note or reminder..."
          />
          <button onClick={handleSaveNote}>Save Note</button>
        </div>
      )}
    </div>
  );
}

export default CalendarPage;

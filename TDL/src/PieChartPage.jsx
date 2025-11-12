/*import React, { useState } from "react";
import "./PieChartPage.css";

function PieChartPage() {
  const [activities, setActivities] = useState([]);
  const [task, setTask] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const addActivity = () => {
    if (!task || !startTime || !endTime) return;
    const start = convertToMinutes(startTime);
    const end = convertToMinutes(endTime);
    if (end <= start) return alert("End time must be after start time!");

    const newActivity = {
      task,
      start,
      end,
      duration: end - start,
      color: getRandomColor(),
    };
    setActivities([...activities, newActivity]);
    setTask("");
    setStartTime("");
    setEndTime("");
  };

  const totalTime = activities.reduce((sum, a) => sum + a.duration, 0);

  const pieStyle = {
    background: `conic-gradient(${generateGradient(activities, totalTime)})`,
  };

  return (
    <div className="chart-container">
      <h1>🕒 Daily Schedule Pie Chart</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Task name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />
        <button onClick={addActivity}>Add</button>
      </div>

      {activities.length > 0 ? (
        <>
          <div className="pie" style={pieStyle}></div>
          <div className="legend">
            {activities.map((a, i) => (
              <div key={i} className="legend-item">
                <span
                  className="color-box"
                  style={{ backgroundColor: a.color }}
                ></span>
                <span>
                  {a.task} ({formatTime(a.start)} - {formatTime(a.end)})
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p style={{ marginTop: "20px" }}>No tasks added yet.</p>
      )}
    </div>
  );
}

// Helper functions
function convertToMinutes(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
}

function formatTime(minutes) {
  const h = Math.floor(minutes / 60)
    .toString()
    .padStart(2, "0");
  const m = (minutes % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
}

function generateGradient(activities, totalTime) {
  let angle = 0;
  return activities
    .map((a) => {
      const ratio = (a.duration / totalTime) * 360;
      const segment = `${a.color} ${angle}deg ${angle + ratio}deg`;
      angle += ratio;
      return segment;
    })
    .join(", ");
}

function getRandomColor() {
  const colors = ["#ff7675", "#74b9ff", "#55efc4", "#ffeaa7", "#a29bfe"];
  return colors[Math.floor(Math.random() * colors.length)];
}

export default PieChartPage;*/


import React, { useState } from "react";
import "./PieChartPage.css";

function PieChartPage() {
  const [charts, setCharts] = useState([]); // multiple pie charts
  const [chartName, setChartName] = useState("");

  const addChart = () => {
    if (!chartName.trim()) return;
    setCharts([...charts, { name: chartName, activities: [] }]);
    setChartName("");
  };

  const addActivity = (index, task, startTime, endTime) => {
    if (!task || !startTime || !endTime) return;
    const start = convertToMinutes(startTime);
    const end = convertToMinutes(endTime);
    if (end <= start) return alert("End time must be after start time!");

    const newActivity = {
      task,
      start,
      end,
      duration: end - start,
      color: getRandomColor(),
    };

    const updatedCharts = [...charts];
    updatedCharts[index].activities.push(newActivity);
    setCharts(updatedCharts);
  };

  return (
    <div className="chart-container">
      <h1>🕒 Customizable Daily Pie Charts</h1>

      {/* --- Create New Chart --- */}
      <div className="input-area">
        <input
          type="text"
          placeholder="Enter chart name"
          value={chartName}
          onChange={(e) => setChartName(e.target.value)}
        />
        <button onClick={addChart}>Add Chart</button>
      </div>

      {/* --- Display Each Chart --- */}
      {charts.length === 0 ? (
        <p>No charts added yet.</p>
      ) : (
        charts.map((chart, i) => (
          <SingleChart
            key={i}
            chart={chart}
            onAddActivity={(task, start, end) => addActivity(i, task, start, end)}
          />
        ))
      )}
    </div>
  );
}

function SingleChart({ chart, onAddActivity }) {
  const [task, setTask] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const totalTime = chart.activities.reduce((sum, a) => sum + a.duration, 0);
  const pieStyle = {
    background:
      chart.activities.length === 0
        ? "#eee"
        : `conic-gradient(${generateGradient(chart.activities, totalTime)})`,
  };

  return (
    <div className="chart-box">
      <h3>{chart.name}</h3>

      {/* Add activity form */}
      <div className="input-area">
        <input
          type="text"
          placeholder="Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />
        <button
          onClick={() => {
            onAddActivity(task, startTime, endTime);
            setTask("");
            setStartTime("");
            setEndTime("");
          }}
        >
          Add
        </button>
      </div>

      {/* Pie Chart Display */}
      <div className="pie" style={pieStyle}></div>

      {/* Legend */}
      <div className="legend">
        {chart.activities.map((a, j) => (
          <div key={j} className="legend-item">
            <span
              className="color-box"
              style={{ backgroundColor: a.color }}
            ></span>
            <span>
              {a.task} ({formatTime(a.start)} - {formatTime(a.end)})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Helper Functions ---------------- */

function convertToMinutes(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
}

function formatTime(minutes) {
  const h = Math.floor(minutes / 60)
    .toString()
    .padStart(2, "0");
  const m = (minutes % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
}

function generateGradient(activities, totalTime) {
  let angle = 0;
  return activities
    .map((a) => {
      const ratio = (a.duration / totalTime) * 360;
      const segment = `${a.color} ${angle}deg ${angle + ratio}deg`;
      angle += ratio;
      return segment;
    })
    .join(", ");
}

function getRandomColor() {
  const colors = ["#ff7675", "#74b9ff", "#55efc4", "#ffeaa7", "#a29bfe"];
  return colors[Math.floor(Math.random() * colors.length)];
}

export default PieChartPage;

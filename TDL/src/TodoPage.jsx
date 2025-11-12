/*import React from "react";

function TodoPage() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>📝 My To-Do List</h1>
      <p>This is where your tasks will appear.</p>
    </div>
  );
}

export default TodoPage;*/
//------------------

/*import React, { useState } from "react";

function TodoPage({ username }) {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>📝 {username}'s To-Do List</h1>
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            padding: "8px",
            width: "250px",
            marginRight: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={addTask}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ marginTop: "20px", listStyle: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <li
            key={index}
            style={{
              background: "#f4f4f4",
              margin: "8px 0",
              padding: "10px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {task}
            <button
              onClick={() => deleteTask(index)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoPage;*/

import React, { useState } from "react";

function TodoPage({ username }) {
  const [tasks, setTasks] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [deleted, setDeleted] = useState([]);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");

  // Add a new task
  const addTask = () => {
    if (input.trim() === "") return;
    const newTask = input.trim();
    setTasks([...tasks, newTask]);
    setHistory([
      ...history,
      { action: "Added", task: newTask, time: new Date() },
    ]);
    setInput("");
  };

  // Complete a task
  const completeTask = (index) => {
    const taskToComplete = tasks[index];
    setCompleted([...completed, { text: taskToComplete, date: new Date() }]);
    setTasks(tasks.filter((_, i) => i !== index));
    setHistory([
      ...history,
      { action: "Completed", task: taskToComplete, time: new Date() },
    ]);
  };

  // Delete a task
  const deleteTask = (index) => {
    const taskToDelete = tasks[index];
    setDeleted([...deleted, { text: taskToDelete, date: new Date() }]);
    setTasks(tasks.filter((_, i) => i !== index));
    setHistory([
      ...history,
      { action: "Deleted", task: taskToDelete, time: new Date() },
    ]);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Poppins, sans-serif" }}>
      <h1>📝 {username}'s To-Do List</h1>

      {/* Input section */}
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            padding: "8px",
            width: "250px",
            marginRight: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={addTask}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      {/* Active Tasks */}
      <div style={{ marginTop: "30px" }}>
        <h2>🕓 Active Tasks</h2>
        {tasks.length === 0 ? (
          <p>No active tasks.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.map((task, index) => (
              <li
                key={index}
                style={{
                  background: "#f4f4f4",
                  margin: "8px 0",
                  padding: "10px",
                  borderRadius: "6px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>{task}</span>
                <div>
                  <button
                    onClick={() => completeTask(index)}
                    style={{
                      background: "green",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      marginRight: "6px",
                    }}
                  >
                    Complete
                  </button>
                  <button
                    onClick={() => deleteTask(index)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Completed Tasks */}
      <div style={{ marginTop: "40px" }}>
        <h2>✅ Completed Tasks</h2>
        {completed.length === 0 ? (
          <p>No completed tasks yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {completed.map((item, index) => (
              <li
                key={index}
                style={{
                  background: "#e6ffe6",
                  margin: "6px 0",
                  padding: "10px",
                  borderRadius: "6px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "14px",
                }}
              >
                <span>{item.text}</span>
                <span style={{ color: "#666", fontSize: "12px" }}>
                  {item.date.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Deleted Tasks */}
      <div style={{ marginTop: "40px" }}>
        <h2>🗑️ Deleted Tasks</h2>
        {deleted.length === 0 ? (
          <p>No deleted tasks yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {deleted.map((item, index) => (
              <li
                key={index}
                style={{
                  background: "#ffe6e6",
                  margin: "6px 0",
                  padding: "10px",
                  borderRadius: "6px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "14px",
                }}
              >
                <span>{item.text}</span>
                <span style={{ color: "#666", fontSize: "12px" }}>
                  {item.date.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* History Log */}
      <div style={{ marginTop: "50px" }}>
        <h2>📜 Task History</h2>
        {history.length === 0 ? (
          <p>No history yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {history.map((h, index) => (
              <li
                key={index}
                style={{
                  background:
                    h.action === "Added"
                      ? "#e7f1ff"
                      : h.action === "Completed"
                      ? "#e6ffe6"
                      : "#ffe6e6",
                  margin: "5px 0",
                  padding: "8px",
                  borderRadius: "6px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "14px",
                }}
              >
                <span>
                  <strong>{h.action}</strong> – {h.task}
                </span>
                <span style={{ color: "#666", fontSize: "12px" }}>
                  {h.time.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TodoPage;



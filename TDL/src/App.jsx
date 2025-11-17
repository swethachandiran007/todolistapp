import React, { useState } from "react";
import Login from "./Login";
import TodoPage from "./TodoPage";
import PieChartPage from "./PieChartPage";
import CalendarPage from "./CalendarPage";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("todo");

  const handleLogin = (username) => {
    setUser(username);
  };
//conditional rendering
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Welcome, {user} 👋</h2>

        <button
          className={page === "todo" ? "active" : ""}
          onClick={() => setPage("todo")}
        >
          📝 To-Do List
        </button>

        <button
          className={page === "pie" ? "active" : ""}
          onClick={() => setPage("pie")}
        >
          📊 Pie Chart
        </button>

        <button
          className={page === "calendar" ? "active" : ""}
          onClick={() => setPage("calendar")}
        >
          📅 Calendar
        </button>

        <button className="logout" onClick={() => setUser(null)}>
          🚪 Logout
        </button>
      </div>

      {/* Main content: conditional rendering */}
    
      <div className="content">
        {page === "todo" && <TodoPage username={user} />}
        {page === "pie" && <PieChartPage />}
        {page === "calendar" && <CalendarPage />}
      </div>
    </div>
  );
}

export default App;

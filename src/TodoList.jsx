import { useState } from "react";

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  function addTask() {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks([...tasks, trimmed]);
    setInput("");
  }

  function clearAll() {
    setTasks([]);
  }

  return (
    <div style={{ textAlign: "center", maxWidth: "400px" }}>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ieraksti jaunu tasku..."
          style={{ padding: "8px 12px", width: "70%", fontSize: "16px" }}
        />
        <button
          onClick={addTask}
          style={{ marginLeft: "8px", padding: "8px 12px" }}
        >
          Add
        </button>
      </div>

      {tasks.length === 0 ? (
        <p>Nav neviena taska.</p>
      ) : (
        <>
          <ul style={{ textAlign: "left" }}>
            {tasks.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>

          <button onClick={clearAll} style={{ marginTop: "15px" }}>
            Clear All
          </button>
        </>
      )}
    </div>
  );
}

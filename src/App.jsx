import Counter from "./Counter.jsx";
import RealTimeText from "./RealTimeText.jsx";
import TodoList from "./TodoList.jsx";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "60px",
        padding: "40px 0",
      }}
    >
      {/* Uzdevums 1 */}
      <div style={{ textAlign: "center" }}>
        <h2>Uzdevums 1 — Counter</h2>
        <Counter />
      </div>

      {/* Uzdevums 2 */}
      <div style={{ textAlign: "center" }}>
        <h2>Uzdevums 2 — Real-time text</h2>
        <RealTimeText />
      </div>

      {/* Uzdevums 3 */}
      <div style={{ textAlign: "center" }}>
        <h2>Uzdevums 3 — To-Do List</h2>
        <TodoList />
      </div>
    </div>
  );
}

import { useState } from "react";

export default function RealTimeText() {
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Real-time text</h1>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          padding: "8px 12px",
          fontSize: "16px",
          minWidth: "250px",
        }}
        placeholder="Ieraksti tekstu..."
      />

      <p style={{ marginTop: "20px", fontSize: "18px" }}>{text}</p>
    </div>
  );
}

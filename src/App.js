import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  console.log("React is running correctly!");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🚀 React is Working perfectly so  you can countinue with this app!</h1>
      <p>Click the button to increase the counter.</p>
      <h2>Count: {count}</h2>
      <button
        style={{
          padding: "12px 20px",
          fontSize: "18px",
          cursor: "pointer",
          borderRadius: "10px",
        }}
        onClick={() => setCount(count + 1)}
      >
        Increase Count
      </button>

      <p style={{ marginTop: "40px", color: "gray" }}>
        Try editing this text → auto reload should work!
      </p>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import "./App.css";
import { Counter } from "./Components/Counter";

function App() {
  const [counter, setCounter] = useState<number>(0);
  return (
    <header className="App-header">
      <h1>State Tutorial</h1>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Counter counterValue={counter} counterSetValue={setCounter} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}></div>
      <p>{`10 days from today is ${new Date().toLocaleDateString()}`}</p>
    </header>
  );
}

export default App;

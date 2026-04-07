import React, { useState } from "react";
import "./App.css";
import { Counter } from "./Components/Counter";
import { Stepper } from "./Components/Stepper";
import { DisplayMessage } from "./Components/DisplayMessage";

function App() {
  const [counter, setCounter] = useState<number>(0);
  const [stepper, setStepper] = useState<number>(1);
  return (
    <header className="App">
      <h1>State Tutorial</h1>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Stepper stepperValue={stepper} stepperSetValue={setStepper} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Counter
          counterValue={counter}
          counterSetValue={setCounter}
          stepperValue={stepper}
        />
      </div>
      <DisplayMessage days={counter * stepper} />
    </header>
  );
}

export default App;

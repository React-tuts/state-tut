import React from "react";
import { CounterProps } from "./Counter.types";

export const Counter = ({
  counterValue,
  counterSetValue,
  stepperValue,
}: CounterProps) => {
  const handleIncrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    counterSetValue((s) => s + 1 * stepperValue);
  };

  const handleDecrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    counterSetValue((s) => s - 1 * stepperValue);
  };

  return (
    <>
      <button onClick={handleDecrement}>-</button>
      <p>{`Count : ${counterValue} `}</p>
      <button onClick={handleIncrement}>+</button>
    </>
  );
};

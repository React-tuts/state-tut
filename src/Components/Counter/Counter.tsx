import React from "react";
import { CounterProps } from "./Counter.types";

export const Counter = ({ counterValue, counterSetValue }: CounterProps) => {
  const handleIncrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    counterSetValue((s) => s + 1);
  };

  const handleDecrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    counterSetValue((s) => s - 1);
  };

  return (
    <>
      <button onClick={handleDecrement}>-</button>
      <p>{`Count : ${counterValue} `}</p>
      <button onClick={handleIncrement}>+</button>
    </>
  );
};

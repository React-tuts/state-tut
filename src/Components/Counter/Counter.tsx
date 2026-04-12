import React from "react";
import { CounterProps } from "./Counter.types";
import { StyledButton } from "../StyledButton";

/**
 * Counter Component - A simple counter with increment and decrement buttons
 * @param counterValue - The current count value
 * @param counterSetValue - Function to update the counter value
 * @param stepperValue - The amount to increment/decrement by
 * @returns JSX - Counter component with buttons and display
 */
export const Counter = ({
  counterValue,
  counterSetValue,
  stepperValue,
}: CounterProps) => {
  // Event handler for increment button - increases counter by stepper value
  const handleIncrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    counterSetValue((s) => s + 1 * stepperValue);
  };

  // Event handler for decrement button - decreases counter by stepper value
  const handleDecrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    counterSetValue((s) => s - 1 * stepperValue);
  };

  return (
    <>
      {/* Increment  */}
      <StyledButton
        handleClick={handleDecrement}
        styles={{ backgroundColor: "#7950f2", color: "#fff" }}
      >
        -
      </StyledButton>
      <p>{`Count : ${counterValue} `}</p>
      <StyledButton
        handleClick={handleIncrement}
        styles={{ backgroundColor: "#7950f2", color: "#fff" }}
      >
        +
      </StyledButton>
    </>
  );
};

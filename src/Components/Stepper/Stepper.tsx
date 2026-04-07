import React from "react";
import { StepperProps } from "./Stepper.types";
/**
 * Stepper component
 * @param StepperProps
 * @returns JSX - A stepper component
 */
export const Stepper = ({ stepperValue, stepperSetValue }: StepperProps) => {
  const hanldeUp = (e: React.MouseEvent<HTMLButtonElement>) => {
    stepperSetValue((currState) => currState + 1);
  };
  const handleDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (stepperValue <= 1) return;
    stepperSetValue((currState) => currState - 1);
  };
  return (
    <>
      <button onClick={handleDown}>-</button>
      <p>{`Stepper : ${stepperValue}`}</p>
      <button onClick={hanldeUp}>+</button>
    </>
  );
};

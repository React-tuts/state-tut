import React from "react";
import { StepperProps } from "./Stepper.types";
import { StyledButton } from "../StyledButton";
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
      <StyledButton
        handleClick={handleDown}
        styles={{ backgroundColor: "#7950f2", color: "#fff" }}
      >
        -
      </StyledButton>
      <p>{`Stepper : ${stepperValue}`}</p>
      <StyledButton
        handleClick={hanldeUp}
        styles={{ backgroundColor: "#7950f2", color: "#fff" }}
      >
        +
      </StyledButton>
    </>
  );
};

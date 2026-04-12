import React from "react";
import { StyledButtonProps } from "./StyledButton.types";

export const StyledButton = ({
  children,
  styles,
  handleClick,
}: StyledButtonProps) => {
  return (
    <button style={styles} onClick={handleClick}>
      {children}
    </button>
  );
};

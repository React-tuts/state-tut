import React from "react";
import { DisplayMessageProps } from "./DisplayMessage.types";

export const DisplayMessage = ({ days }: DisplayMessageProps) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return <p>{`${days} days from today is ${date.toLocaleDateString()}`}</p>;
};

import React from "react";
import { DisplayMessageProps } from "./DisplayMessage.types";
/**
 * DisplayMessage component displays a message showing the date that is a specified number of days from today.
 * @param days - The number of days to add to the current date
 * @returns JSX element containing the formatted date message
 */
export const DisplayMessage = ({ days }: DisplayMessageProps) => {
  // Create a new Date object representing the current date
  const date = new Date();

  // Add the specified number of days to the current date
  date.setDate(date.getDate() + days);
  return <p>{`${days} days from today is ${date.toLocaleDateString()}`}</p>;
};

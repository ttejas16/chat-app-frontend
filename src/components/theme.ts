import React from "react";
import { ThemeContext } from "./ThemeProvider";

export default function useTheme() {
  const context = React.useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");

  return context;
}

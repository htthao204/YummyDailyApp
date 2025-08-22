import React, { createContext, useState, useContext } from "react";

const themes = {
  light: {
    background: "#ffff", // Pastel cream
    lightbg: "#fffdf5",
    text: "#333333", // Dark gray
    primary: "#FFB300", // Vibrant yellow
    secondary: "#FFDAB9", // Pastel peach
    cardBackground: "#fffbed", // White
    white: "white",
    line: "#b0b0b0",
    accent: "#FFD700",
    success: "#4CAF50",
    shadow: "#000",
    error: "#FF4D4D",
    disabled: "#F0F0F0",
    modalOverlay: "rgba(0,0,0,0.5)",
    green: "#09ab09",
    warning: "#FF4D4D",
    search: "#dedcdc",
    input: "#c2c2c2",
    textSecondary: "#4f6fff",
    unread: "#8bd98d",
    pink: "#f5d0de",
  },
  dark: {
    background: "black", // Deep charcoal
    lightbg: "#80807e",
    text: "#F5F5F5", // Light cream
    primary: "#FFC107", // Muted yellow
    white: "white",
    secondary: "#FFAB91", // Pastel coral
    cardBackground: "#424242", // Dark gray
    accent: "#FFD700",
    success: "#4CAF50",
    warning: "#FF4D4D",
    shadow: "#000",
    error: "#FF4D4D",
    disabled: "#3A3A3A",
    modalOverlay: "rgba(0,0,0,0.7)",
    error: "#FF5555",
    search: "#dedcdc",
    textSecondary: "#c3cdfa",
    input: "#f2eddc",
    unread: "#8bd98d",
    pink: "#f5d0de",
  },
};

const ThemeContext = createContext({
  theme: themes.light,
  toggleTheme: () => {},
  isDarkTheme: false,
});

export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState("light");
  const toggleTheme = () => {
    setThemeName((prev) => (prev === "light" ? "dark" : "light"));
  };
  return (
    <ThemeContext.Provider
      value={{
        theme: themes[themeName],
        toggleTheme,
        isDarkTheme: themeName === "dark",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

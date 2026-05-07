import { createContext, useContext, useState } from "react";
import { THEMES } from "../constants/colors";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [themeName, setThemeName] = useState("dark");

    const toggleTheme = () => {
        setThemeName(prev => (prev === "dark" ? "night" : "dark"));
    };

    const COLORS = THEMES[themeName];

    return (
        <ThemeContext.Provider value={{ COLORS, toggleTheme, themeName }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
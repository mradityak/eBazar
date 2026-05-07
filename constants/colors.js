const darkTheme = {
    primary: "#3B82F6",
    background: "#0F172A",
    text: "#F1F5F9",
    border: "#334155",
    white: "#FFFFFF",
    textLight: "#94A3B8",
    surface: "#1E293B",
    card: "#1E293B",
    shadow: "#000000",
    success: "#22C55E",
    error: "#EF4444",
    warning: "#F59E0B",
};

const lightTheme = {
    primary: "#8B5CF6",
    background: "#020617",
    text: "#E2E8F0",
    border: "#1E293B",
    white: "#FFFFFF",
    textLight: "#94A3B8",
    surface: "#0F172A",
    card: "#0F172A",
    shadow: "#000000",
    success: "#22C55E",
    error: "#F43F5E",
    warning: "#FACC15",
};


export const THEMES = {
    dark: darkTheme,
    light: lightTheme,
};

let currentTheme = "dark";

export const COLORS = THEMES[currentTheme];
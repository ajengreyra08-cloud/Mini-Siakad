import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext({
  dark: false,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: any) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("theme").then((res) => {
      if (res === "dark") setDark(true);
    });
  }, []);

  const toggleTheme = async () => {
    const newTheme = !dark;
    setDark(newTheme);
    await AsyncStorage.setItem(
      "theme",
      newTheme ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

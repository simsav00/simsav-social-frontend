import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("evo");

    useEffect(() => {
        const currentTheme = localStorage.getItem("theme");

        if(currentTheme) {
            setTheme(currentTheme);
            document.documentElement.dataset.theme = currentTheme;
        }
    }, []);

    const changeTheme = (newTheme) => {
        document.documentElement.dataset.theme = newTheme;
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    }

    return(
        <ThemeContext.Provider value={{ changeTheme, theme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => useContext(ThemeContext);
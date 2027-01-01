import {useContext, createContext} from 'react'

export const ThemeContext = createContext( { 
    Theme: "light",

    darkMode: () => {},
    lightMode: () => {}
});

export const ThemeProvider = ThemeContext.Provider;



export const useTheme = () => {
    return useContext(ThemeContext);
}

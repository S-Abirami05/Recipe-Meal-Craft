import { useState } from "react";
import React from "react";
import axios from "axios";
import { ThemeContext } from './ThemeContext';
export const ThemeProvider = ({children}) => {
    const [dark, setDark] = useState(true)
    return(
        <ThemeContext.Provider value={{dark, setDark}}>
            {children}
        </ThemeContext.Provider>
    )
}
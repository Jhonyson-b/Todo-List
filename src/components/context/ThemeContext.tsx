import {createContext, useState} from "react";

type ThemeName = 'light' | 'dark';

interface ThemeContextType {
    theme: ThemeName;
    toggleTheme: () => void; //void seria uma função que não retorna nada, ou seja, apenas executa uma ação sem retornar um valor específico.
}

export const ThemeContext = createContext<ThemeContextType>({
    theme: 'dark',
    toggleTheme: () => {}, //Função vazia como valor padrão, pois o valor real será fornecido pelo ThemeProvider
});

interface ThemeProviderProps {
    children: React.ReactNode
}

export const ThemeProvider = ({children}: ThemeProviderProps) => {
    
    const [ theme, setTheme ] = useState<ThemeName>('dark');

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')); //Se o valor anterior for 'dark', muda para 'light', caso contrário, muda para 'dark'
    }

    return (
        <ThemeContext.Provider value={{  theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}
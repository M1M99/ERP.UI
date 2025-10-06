import { createContext, useState } from 'react';

export const context = createContext();
export const AppContext = ({ children }) => {
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('light')
    return (
        <context.Provider value={{ user, setUser,theme,setTheme}}>
            {children}
        </context.Provider>
    );
};
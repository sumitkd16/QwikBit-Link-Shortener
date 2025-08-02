// src/contextApi/ContextApi.jsx
import { createContext, useContext, useState } from 'react';

const ContextApi = createContext();

export const ContextProvider = ({ children }) => {
    // 1️⃣  read token directly (no JSON.parse)
    const getToken = localStorage.getItem('JWT_TOKEN') || null;

    const [token, setToken] = useState(getToken);

    // 2️⃣  helper that also updates localStorage
    const updateToken = (newToken) => {
        if (newToken) {
            localStorage.setItem('JWT_TOKEN', newToken);
        } else {
            localStorage.removeItem('JWT_TOKEN');
        }
        setToken(newToken);
    };

    const logout = () => {
        updateToken(null); // This will remove the token from localStorage and update the state
    };

    return (
        <ContextApi.Provider value={{ token, setToken: updateToken, logout }}>
            {children}
        </ContextApi.Provider>
    );
};

export const useStoreContext = () => {
    const ctx = useContext(ContextApi);
    if (!ctx) throw new Error('useStoreContext must be used inside ContextProvider');
    return ctx;
};
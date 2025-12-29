import React, { createContext, useState, useContext, useEffect } from 'react';
import { getCurrentUser } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const user = getCurrentUser();
        setCurrentUser(user);
        setLoading(false);
        
        // Generate session ID if not exists
        if (!localStorage.getItem('sessionId')) {
            const sessionId = Math.random().toString(36).substring(7);
            localStorage.setItem('sessionId', sessionId);
        }
    }, []);
    
    const value = {
        currentUser,
        setCurrentUser,
        loading,
    };
    
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("med_user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [loading, setLoading] = useState(false);

    const login = async (username, password) => {
        setLoading(true);
        try {
            if (username === "admin" && password === "admin123") {
                const userData = { username, role: "admin", token: "mock-jwt-token" };
                setUser(userData);
                localStorage.setItem("med_user", JSON.stringify(userData));
                return { success: true };
            } else {
                return { success: false, error: "خطأ في اسم المستخدم أو كلمة المرور" };
            }
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("med_user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
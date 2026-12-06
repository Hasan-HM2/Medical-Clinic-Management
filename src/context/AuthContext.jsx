import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

const FALLBACK_USERS = [
  { username: "admin", password: "123", name: "System Admin", role: "admin" },
  { username: "dr_ahmad", password: "123", name: "Dr. Ahmad", role: "doctor" },
  { username: "dr_sara", password: "123", name: "Dr. Sara", role: "doctor" },
  {
    username: "patient1",
    password: "123",
    name: "Omar Khaled",
    role: "patient",
  },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("med_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  const loginDirectly = (account) => {
    const userData = {
      username: account.username,
      name: account.name,
      role: account.role,
      specialty: account.specialty || "",
      token: "mock-jwt-token",
    };
    setUser(userData);
    localStorage.setItem("med_user", JSON.stringify(userData));
    return { success: true, role: account.role };
  };

  const login = async (username, password) => {
    setLoading(true);
    try {
      let pool = FALLBACK_USERS;
      try {
        const storedUsers = JSON.parse(
          localStorage.getItem("med_users") || "null",
        );
        if (Array.isArray(storedUsers) && storedUsers.length > 0) {
          pool = storedUsers;
        }
      } catch {
        pool = FALLBACK_USERS;
      }

      const found = pool.find(
        (u) =>
          u.username.toLowerCase() === username.trim().toLowerCase() &&
          u.password === password,
      );

      if (found) {
        return loginDirectly(found);
      }

      return {
        success: false,
        error:
          "Invalid username or password / اسم المستخدم أو كلمة المرور غير صحيحة",
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("med_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, loginDirectly, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

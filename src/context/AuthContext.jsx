import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

const FALLBACK_USERS = [
  { username: "admin", password: "123", name: "System Admin", role: "admin" },
  {
    username: "dr_ahmad",
    password: "123",
    name: "Dr. Ahmad",
    role: "doctor",
    isAdmin: false,
    specialty: "Cardiology (قلبية)",
  },
  {
    username: "dr_sara",
    password: "123",
    name: "Dr. Sara",
    role: "doctor",
    isAdmin: false,
    specialty: "Dental (أسنان)",
  },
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
      isAdmin: Boolean(account.isAdmin),
      specialty: account.specialty || "",
      phone: account.phone || "",
      bio: account.bio || "",
      experience: account.experience || "",
      consultationFee: account.consultationFee || "",
      workDays: account.workDays,
      workStart: account.workStart || "09:00 AM",
      workEnd: account.workEnd || "06:30 PM",
      token: "mock-jwt-token",
    };
    setUser(userData);
    localStorage.setItem("med_user", JSON.stringify(userData));
    return { success: true, role: account.role };
  };

  const updateCurrentUser = (updatedFields) => {
    setUser((prev) => {
      if (!prev) return null;
      const merged = { ...prev, ...updatedFields };
      localStorage.setItem("med_user", JSON.stringify(merged));
      return merged;
    });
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
      value={{ user, login, loginDirectly, updateCurrentUser, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

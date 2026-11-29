
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("campusUser")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("campusUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("campusUser");
    }
  }, [user]);

  const login = (email, password, role = "student") => {
    if (!email.trim() || !password.trim()) {
      return { success: false, message: "Please enter email and password." };
    }

    const demoUser = {
      id: Date.now(),
      name: email.split("@")[0]
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase()),
      email,
      role
    };

    setUser(demoUser);
    return { success: true, user: demoUser };
  };

  const register = (formData) => {
    if (!formData.name || !formData.email || !formData.password) {
      return { success: false, message: "Please fill in all required fields." };
    }

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      role: formData.role || "student"
    };

    setUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

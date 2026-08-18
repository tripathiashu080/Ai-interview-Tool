"use client";

import { createContext, useContext, useEffect, useState } from "react";

import {
  createUser,
  loginUser,
  getCurrentUser,
  clearCurrentUser,
} from "@/lib/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const currentUser = getCurrentUser();

      if (currentUser) {
        setUser(currentUser);
      }
    } catch (error) {
      console.error("Failed to restore user:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = ({
    name,
    email,
    password,
    department = "",
    role = "",
    experience = "",
  }) => {
    const newUser = createUser({
      name,
      email,
      password,
      department,
      role,
      experience,
    });

    setUser(newUser);

    return newUser;
  };

  const login = ({ email, password }) => {
    const loggedInUser = loginUser({
      email,
      password,
    });

    setUser(loggedInUser);

    return loggedInUser;
  };

  // LOGOUT
  // --------------------------------------------------

  const logout = () => {
    clearCurrentUser();
    setUser(null);
  };

  const value = {
    user,
    loading,

    isAuthenticated: Boolean(user),

    userId: user?.id || null,

    signup,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

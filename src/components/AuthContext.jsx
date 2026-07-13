import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    let loggedInUser = null;
    // If the email is admin@iss.com, log in as admin
    if (email.toLowerCase() === "admin@iss.com") {
      loggedInUser = {
        name: "Admin User",
        email: email,
        role: "admin"
      };
    } else {
      // For any other email, log in as standard customer
      loggedInUser = {
        name: email.split("@")[0],
        email: email,
        role: "user"
      };
    }
    
    setUser(loggedInUser);
    localStorage.setItem("user", JSON.stringify(loggedInUser));
    return { success: true, role: loggedInUser.role };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const registerUser = (fullName, email, password) => {
    const loggedInUser = {
      name: fullName,
      email: email,
      role: "user"
    };
    setUser(loggedInUser);
    localStorage.setItem("user", JSON.stringify(loggedInUser));
    return { success: true, role: "user" };
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, setUser, isAuthenticated, login, logout, registerUser }}>
      {children}
    </AuthContext.Provider>
  );
}


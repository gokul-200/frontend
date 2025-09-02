import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const TOKEN_KEY = "lms_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(localStorage.getItem(TOKEN_KEY));

  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1] || ""));
        setUser(payload);
        localStorage.setItem(TOKEN_KEY, token);
      } catch (e) {
        setUser(null);
        localStorage.removeItem(TOKEN_KEY);
      }
    } else {
      setUser(null);
      localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  function setToken(t) {
    setTokenState(t);
  }

  function logout() {
    setTokenState(null);
    window.location.href = "/login";
  }

  return (
    <AuthContext.Provider value={{ user, token, setToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// used by http.js interceptor when 401 occurs
export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  window.location.href = "/login";
}

export default AuthContext;

import { createContext, useContext, useState, useEffect } from "react";
import { parseJwt } from "./cognitoService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [tokens, setTokens] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage on page reload
    const accessToken = localStorage.getItem("access_token");
    const idToken = localStorage.getItem("id_token");

    if (accessToken && idToken) {
      const userInfo = parseJwt(idToken);
      setUser(userInfo);
      setRole(userInfo["cognito:groups"]?.[0] || "USER");
      setTokens({
        access_token: accessToken,
        id_token: idToken,
      });
    }

    setLoading(false);
  }, []);

  const completeLogin = ({ user, role, tokens }) => {
    setUser(user);
    setRole(role);
    setTokens(tokens);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setRole(null);
    setTokens(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        tokens,
        loading,
        completeLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

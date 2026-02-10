import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [tokens, setTokens] = useState(null);
  const [loading] = useState(false);

  const completeLogin = ({ user, role, tokens }) => {
    setUser(user);
    setRole(role);
    setTokens(tokens);
  };

  const logout = () => {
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

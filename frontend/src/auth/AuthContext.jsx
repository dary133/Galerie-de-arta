import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";

import * as api from "../api.js";

const AuthContext = createContext(null);

// Manage the current user
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [verificare, setVerificare] = useState(
    Boolean(api.getToken())
  );

  // Logout
  const logout = useCallback(() => {
    api.setToken(null);
    setUser(null);
  }, []);

  // Restore the session after refreshing
  useEffect(() => {
    api.setUnauthorizedHandler(logout);

    if (!api.getToken()) return;

    api.fetchMe()
      .then(setUser)
      .catch(logout)
      .finally(() => setVerificare(false));
  }, [logout]);

  // Login
  async function login(email, parola) {
    const { token, user } = await api.login(email, parola);

    api.setToken(token);
    setUser(user);
  }

  // Register
  async function register(nume, email, parola) {
    const { token, user } = await api.register(
      nume,
      email,
      parola
    );

    api.setToken(token);
    setUser(user);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        verificare,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return ctx;
}
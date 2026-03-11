import { createContext, useContext, useMemo, useState } from "react";
import { authService, type LoginForm, type RegisterForm } from "../services/authService";

type AuthState = {
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
};

type AuthContextValue = AuthState & {
  login: (data: LoginForm) => Promise<void>;
  register: (data: RegisterForm) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      isLoading,
      error,
      clearError: () => setError(null),
      login: async (data) => {
        setIsLoading(true);
        setError(null);
        try {
          const res = await authService.login(data);
          const d = res?.data;
          if (d?.requires_email_verification) throw { type: "email_not_verified" };
          if (d?.requires_onboarding) throw { type: "requires_onboarding" };
          setIsAuthenticated(true);
        } catch (e: any) {
          if (e?.response && (e.response.status === 401 || e.response.status === 422)) {
            setError("Invalid email or password.");
          } else if (e?.type === "requires_onboarding") {
            setError("Your account needs onboarding.");
          } else if (e?.type === "email_not_verified") {
            setError("Please verify your email before logging in.");
          } else {
            setError("Server error. Please try again later.");
          }
          throw e;
        } finally {
          setIsLoading(false);
        }
      },
      register: async (data) => {
        setIsLoading(true);
        setError(null);
        try {
          await authService.register(data);
        } catch (e: any) {
          if (e?.response?.status === 422) {
            setError("Please check the form and try again.");
          } else {
            setError("Server error. Please try again later.");
          }
          throw e;
        } finally {
          setIsLoading(false);
        }
      },
      logout: async () => {
        setIsLoading(true);
        setError(null);
        try {
          await authService.logout();
        } catch {
          // ignore
        } finally {
          setIsAuthenticated(false);
          setIsLoading(false);
        }
      },
    }),
    [error, isAuthenticated, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}


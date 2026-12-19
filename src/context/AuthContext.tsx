import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SessionUser, User } from "@/types";
import { DEMO_PASSWORD, seedUsers } from "@/data/seed";
import { readStorage, removeStorage, STORAGE_KEYS, writeStorage } from "@/services/storage";

interface LoginResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: SessionUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<LoginResult>;
  logout: () => void;
  updateSession: (patch: Partial<SessionUser>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function toSession(user: User): SessionUser {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    roleId: user.roleId,
    jobTitle: user.jobTitle,
    avatar: user.avatar,
  };
}

function readSession(): SessionUser | null {
  const session = readStorage<SessionUser | null>(STORAGE_KEYS.session, null);
  if (!session) return null;
  const users = readStorage<User[]>(STORAGE_KEYS.users, seedUsers);
  const existing = users.find((user) => user.id === session.id && user.status === "active");
  return existing ? toSession(existing) : null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(() => readSession());

  useEffect(() => {
    if (!user) removeStorage(STORAGE_KEYS.session);
  }, [user]);

  const login = useCallback(async (email: string, password: string): Promise<LoginResult> => {
    await new Promise((resolve) => window.setTimeout(resolve, 550));
    const users = readStorage<User[]>(STORAGE_KEYS.users, seedUsers);
    const normalizedEmail = email.trim().toLowerCase();
    const existing = users.find((candidate) => candidate.email.toLowerCase() === normalizedEmail);
    if (!existing || password !== DEMO_PASSWORD) {
      return {
        ok: false,
        error: "Adresse e-mail ou mot de passe incorrect. Utilisez les identifiants de démonstration.",
      };
    }
    if (existing.status === "inactive") {
      return {
        ok: false,
        error: "Ce compte a été désactivé. Contactez le super administrateur de l'association.",
      };
    }
    const session = toSession(existing);
    setUser(session);
    writeStorage(STORAGE_KEYS.session, session);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    removeStorage(STORAGE_KEYS.session);
  }, []);

  const updateSession = useCallback((patch: Partial<SessionUser>) => {
    setUser((current) => {
      if (!current) return current;
      const next = { ...current, ...patch };
      writeStorage(STORAGE_KEYS.session, next);
      return next;
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      updateSession,
    }),
    [user, login, logout, updateSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth doit être utilisé dans AuthProvider.");
  return context;
}

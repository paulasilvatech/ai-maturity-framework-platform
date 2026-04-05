'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { MsalProvider, useMsal, useIsAuthenticated } from '@azure/msal-react';
import { PublicClientApplication, InteractionStatus } from '@azure/msal-browser';
import { msalConfig, loginRequest, DEV_USER } from '@/lib/auth';

const isDev = process.env.NEXT_PUBLIC_DEV_MODE === 'true';

// ── Auth Context ────────────────────────────────────────

interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => void;
  setDevRole: (role: string) => void;
  getToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  logout: () => {},
  setDevRole: () => {},
  getToken: async () => null,
});

export const useAuth = () => useContext(AuthContext);

// ── Dev Auth Provider (local Docker) ────────────────────

function DevAuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('dev_role') || 'facilitator';
    }
    return 'facilitator';
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('dev_authenticated') === 'true';
    }
    return false;
  });

  const user: AuthUser | null = isAuthenticated ? {
    id: 'dev-user',
    email: `dev-${role}@microsoft.com`,
    name: role === 'admin' ? 'Admin User' :
          role === 'facilitator' ? 'Paula Silva' :
          role === 'customer' ? 'John Smith' :
          role === 'assessment_lead' ? 'Maria Garcia' : 'Viewer User',
    role,
  } : null;

  const login = useCallback(async () => {
    localStorage.setItem('dev_authenticated', 'true');
    localStorage.setItem('dev_role', role);
    setIsAuthenticated(true);
  }, [role]);

  const logout = useCallback(() => {
    localStorage.removeItem('dev_authenticated');
    localStorage.removeItem('dev_role');
    setIsAuthenticated(false);
  }, []);

  const setDevRole = useCallback((newRole: string) => {
    setRole(newRole);
    localStorage.setItem('dev_role', newRole);
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoading: false,
      login,
      logout,
      setDevRole,
      getToken: async () => null,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// ── MSAL Auth Provider (Azure production) ───────────────

let msalInstance: PublicClientApplication | null = null;
if (!isDev && typeof window !== 'undefined') {
  msalInstance = new PublicClientApplication(msalConfig);
}

function MsalAuthInner({ children }: { children: ReactNode }) {
  const { instance, accounts, inProgress } = useMsal();
  const isMsalAuthenticated = useIsAuthenticated();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    if (isMsalAuthenticated && accounts[0]) {
      setUser({
        id: accounts[0].localAccountId,
        email: accounts[0].username,
        name: accounts[0].name || accounts[0].username,
        role: 'facilitator',
      });
    }
  }, [isMsalAuthenticated, accounts]);

  const login = useCallback(async () => {
    await instance.loginRedirect(loginRequest);
  }, [instance]);

  const logout = useCallback(() => {
    instance.logoutRedirect({ postLogoutRedirectUri: '/' });
  }, [instance]);

  const getToken = useCallback(async () => {
    if (!accounts[0]) return null;
    try {
      const result = await instance.acquireTokenSilent({ ...loginRequest, account: accounts[0] });
      if (result.accessToken) {
        sessionStorage.setItem('msal_access_token', result.accessToken);
      }
      return result.accessToken;
    } catch {
      return null;
    }
  }, [instance, accounts]);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: isMsalAuthenticated,
      isLoading: inProgress !== InteractionStatus.None,
      login,
      logout,
      setDevRole: () => {},
      getToken,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

function MsalAuthProvider({ children }: { children: ReactNode }) {
  if (!msalInstance) return <>{children}</>;
  return (
    <MsalProvider instance={msalInstance}>
      <MsalAuthInner>{children}</MsalAuthInner>
    </MsalProvider>
  );
}

// ── Root Auth Provider ──────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  if (isDev) return <DevAuthProvider>{children}</DevAuthProvider>;
  return <MsalAuthProvider>{children}</MsalAuthProvider>;
}

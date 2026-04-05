// ──────────────────────────────────────────────────────────────
// MSAL Auth Configuration
// Provides Microsoft Entra ID authentication context
// ──────────────────────────────────────────────────────────────

import { Configuration, LogLevel } from '@azure/msal-browser';

const isDev = process.env.NEXT_PUBLIC_DEV_MODE === 'true';

export const msalConfig: Configuration = {
  auth: {
    clientId: process.env.NEXT_PUBLIC_AZURE_AD_CLIENT_ID || '',
    authority: `https://login.microsoftonline.com/${process.env.NEXT_PUBLIC_AZURE_AD_TENANT_ID || 'common'}`,
    redirectUri: process.env.NEXT_PUBLIC_AZURE_AD_REDIRECT_URI || 'http://localhost:3001',
  },
  cache: {
    cacheLocation: 'sessionStorage',
  },
  system: {
    loggerOptions: {
      loggerCallback: (level: LogLevel, message: string) => {
        if (isDev && level === LogLevel.Error) {
          console.error('[MSAL]', message);
        }
      },
      logLevel: LogLevel.Error,
    },
  },
};

export const loginRequest = {
  scopes: ['User.Read', 'openid', 'profile', 'email'],
};

// Dev mock user for local development
export const DEV_USER = {
  id: 'dev-user',
  email: 'dev@microsoft.com',
  name: 'Dev User',
  role: 'admin' as const,
};

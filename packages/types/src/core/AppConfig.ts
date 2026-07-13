// packages/types/config.ts
export interface AppConfig {
  apiUrl?: string;
  firebase?: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
  };
  backend?: {
    mailUser: string;
    mailPass: string;
    mailReceiver?: string;
    frontendUrl?: string;
    jwtSecret?: string;
  };
}
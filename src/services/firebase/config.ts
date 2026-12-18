import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getDatabase, type Database } from 'firebase/database';

const publicFirebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

if (
  !publicFirebaseConfig.apiKey ||
  !publicFirebaseConfig.databaseURL ||
  !publicFirebaseConfig.projectId
) {
  console.warn(
    '[ECEA Firebase] Missing VITE_FIREBASE_* environment variables. Create a .env file from .env.example.',
  );
}

const PUBLIC_APP_NAME = 'eceaPublicView';

const existingApp = getApps().find((app) => app.name === PUBLIC_APP_NAME);
export const eceaPublicApp: FirebaseApp =
  existingApp ?? initializeApp(publicFirebaseConfig, PUBLIC_APP_NAME);

export const publicDb: Database = getDatabase(eceaPublicApp);

// Firebase initialization. Reads config from NEXT_PUBLIC_ env vars.
// When env vars are missing (e.g. build time, preview without config),
// a placeholder config is used so module import never throws. The app
// still renders; Firestore/Auth calls simply won't work until real keys
// are provided in .env.local.

import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const cfg = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured =
  Boolean(cfg.apiKey) && Boolean(cfg.projectId);

// Use a clearly-invalid placeholder so getAuth/getFirestore don't throw
// at import time. Calls will fail with a clear error only when used.
const firebaseConfig = isFirebaseConfigured
  ? cfg
  : {
      apiKey: 'placeholder-api-key',
      authDomain: 'placeholder.firebaseapp.com',
      projectId: 'placeholder-project',
      storageBucket: 'placeholder.appspot.com',
      messagingSenderId: '0000000000',
      appId: '1:0000000000:web:placeholder',
    };

let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);
const storage: FirebaseStorage = getStorage(app);

export { app, auth, db, storage };

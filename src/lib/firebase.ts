import { initializeApp, getApp, getApps } from 'firebase/app';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  "projectId": "studio-1621890480-2c14d",
  "appId": "1:853973558871:web:b1c0a4311ed59ada82e512",
  "apiKey": "AIzaSyCnW8AamOFE_p9xTAY0rQppIIAFDznpqFM",
  "authDomain": "studio-1621890480-2c14d.firebaseapp.com",
  "measurementId": "",
  "storageBucket": "studio-1621890480-2c14d.appspot.com",
  "messagingSenderId": "853973558871"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const storage = getStorage(app);

export { app, storage };

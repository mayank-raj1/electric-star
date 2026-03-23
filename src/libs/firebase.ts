import { initializeApp, getApps, getApp } from 'firebase/app';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSy_YOUR_API_KEY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "your-app.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "your-app",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "your-app.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "77YOURID",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:77ID"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const storage = getStorage(app);

export const uploadAudioToFirebase = async (file: File, padId: number): Promise<string> => {
  // If no real config is given, we could mock or fail gracefully. For now, try uploading.
  try {
    const fileRef = ref(storage, `sounds/pad_${padId}_${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(fileRef, file);
    return await getDownloadURL(snapshot.ref);
  } catch (err) {
    console.warn("Firebase upload failed, likely due to missing credentials. Reverting to local blob URL.", err);
    // Fallback to local URL for testing without config
    return URL.createObjectURL(file);
  }
};

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCSWVgVkN_caWnVjlgf-4AR8_Jze8KXxRE",
  authDomain: "wordbuddy-cd2ab.firebaseapp.com",
  projectId: "wordbuddy-cd2ab",
  storageBucket: "wordbuddy-cd2ab.firebasestorage.app",
  messagingSenderId: "955659169154",
  appId: "1:955659169154:web:a4d4e96474bdf0c8a0739b",
  measurementId: "G-VNHQMVK55S"
};
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

// Auto sign-in anonymously
signInAnonymously(auth).catch((error) => {
  console.error('Auth error:', error);
});
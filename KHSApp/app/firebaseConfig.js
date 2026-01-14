// firebaseConfig.js

// Import modul yang diperlukan dari Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Konfigurasi Firebase milik kamu
const firebaseConfig = {
  apiKey: "AIzaSyCPYQ2AjtcStnrEULwCuyKcHQPF28_h4RY",
  authDomain: "khsapp-e38ad.firebaseapp.com",
  projectId: "khsapp-e38ad",
  storageBucket: "khsapp-e38ad.firebasestorage.app",
  messagingSenderId: "934567887487",
  appId: "1:934567887487:web:334a7fdc32b7cd5201354a",
  measurementId: "G-5LCV4BLRY9",
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// ✅ Ini yang dipakai di Login / Register
export const auth = getAuth(app);

// (🚫 Jangan pakai getAnalytics di React Native)
export default app;

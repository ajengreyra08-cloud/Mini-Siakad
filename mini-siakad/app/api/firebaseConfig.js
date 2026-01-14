// 1. Import fungsi yang dibutuhkan
import { initializeApp } from "firebase/app";
// Import Database service
import { getDatabase } from "firebase/database";

// 2. Konfigurasi Firebase Anda
const firebaseConfig = {
  apiKey: "AIzaSyBCS6Kh2ytfj6oWbbdwVR4erbo4_f0U4hs",
  authDomain: "mini-siakad-bc2c5.firebaseapp.com",
  projectId: "mini-siakad-bc2c5",
  // storage bucket usually ends with `.appspot.com` — update if different in console
  storageBucket: "mini-siakad-bc2c5.appspot.com",
  // Add your Realtime Database URL here if you plan to use RTDB directly from this file.
  databaseURL: "https://mini-siakad-bc2c5-default-rtdb.firebaseio.com",
  messagingSenderId: "222570481580",
  appId: "1:222570481580:web:b79e6415f3b689efc95c09"
};

// 3. Initialize Firebase
const app = initializeApp(firebaseConfig);

// 4. Initialize Realtime Database dan Export agar bisa dipakai di file lain
const db = getDatabase(app);

export { db };

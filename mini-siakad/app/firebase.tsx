// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBCS6Kh2ytfj6oWbbdwVR4erbo4_f0U4hs",
  authDomain: "mini-siakad-bc2c5.firebaseapp.com",
  projectId: "mini-siakad-bc2c5",
  // Correct storage bucket hostname is usually `<projectId>.appspot.com`.
  // If your Firebase console shows a different value, paste it here.
  storageBucket: "mini-siakad-bc2c5.appspot.com",
  // Realtime Database URL is required to connect to RTDB. Paste your
  // database URL here (example: "https://<project-id>.default-rtdb.<region>.firebasedatabase.app").
  // Leave empty and the code will warn you.
  databaseURL: "https://mini-siakad-bc2c5-default-rtdb.firebaseio.com",
  messagingSenderId: "222570481580",
  appId: "1:222570481580:web:b79e6415f3b689efc95c09"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore (if needed elsewhere)
export const firestore = getFirestore(app)

// Realtime Database
export const rtdb = getDatabase(app)

if (!('databaseURL' in firebaseConfig) || !firebaseConfig.databaseURL) {
  // Helpful warning during development so the user knows to provide the RTDB URL
  // in the firebaseConfig above inside `app/firebase.tsx`.
  // Without a correct `databaseURL`, Realtime Database calls may fail to connect.
  // Add the `databaseURL` value from your Firebase console -> Realtime Database -> Data (URL shown at top).
  // Example: "https://mini-siakad-bc2c5-default-rtdb.firebaseio.com" or
  // "https://mini-siakad-bc2c5-default-rtdb.asia-southeast1.firebasedatabase.app"
  // This warning is safe to keep in development.
  // eslint-disable-next-line no-console
  console.warn('[firebase] databaseURL missing in app/firebase.tsx — add it to connect to RTDB')
}

export default app
// SILENT MOVES - FIREBASE CONNECTION

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC6OB_c2-AGuQMiQIAPjglkOlmLEio238c",
  authDomain: "silent-moves.firebaseapp.com",
  projectId: "silent-moves",
  storageBucket: "silent-moves.firebasestorage.app",
  messagingSenderId: "627667177540",
  appId: "1:627667177540:web:bd80976d72f06ea0ec6c11"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

console.log("Silent Moves Firebase connected!");
console.log("Firebase app initialized:", app.name);
console.log("Firestore initialized:", !!db);
console.log("Authentication initialized:", !!auth);
0


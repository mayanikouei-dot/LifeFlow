import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB8JzKv0rFKpVtkoP6PyMJpiYn9IlU1h_E",
  authDomain: "lifeflow-43ec0.firebaseapp.com",
  projectId: "lifeflow-43ec0",
  storageBucket: "lifeflow-43ec0.firebasestorage.app",
  messagingSenderId: "180448522985",
  appId: "1:180448522985:web:de62580ad9eccb16b9f678",
  measurementId: "G-3DVEV7Z0CW",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
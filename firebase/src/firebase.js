import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB_en0A1L8F6KAg1U3DjC_XJFpIigAEFOw",
  authDomain: "productcrudapp-b98c9.firebaseapp.com",
  projectId: "productcrudapp-b98c9",
  storageBucket: "productcrudapp-b98c9.firebasestorage.app",
  messagingSenderId: "550677776711",
  appId: "1:550677776711:web:0ed2bdefadeb499771a462",
};

const app = initializeApp(firebaseConfig);

// Firestore Database
export const db = getFirestore(app);

import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAtjpfpwyg6Zg2PgnpiLNj3FbNdO926InY",
  authDomain: "budgetiq-a0543.firebaseapp.com",
  projectId: "budgetiq-a0543",
  storageBucket: "budgetiq-a0543.firebasestorage.app",
  messagingSenderId: "675904061961",
  appId: "1:675904061961:web:0ee96b6811be450e47eed8",
  measurementId: "G-0RXCLNCGYC"
};


const app = initializeApp(firebaseConfig);
export const Auth = getAuth(app);
export const googleprovider = new GoogleAuthProvider();

export const db = getFirestore(app);
export const storage = getStorage(app);
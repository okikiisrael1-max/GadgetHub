// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDT4v8vyAcwtJS5ZA-yTBuWotzFx_i17LQ",
  authDomain: "gadgetdemo.firebaseapp.com",
  projectId: "gadgetdemo",
  storageBucket: "gadgetdemo.firebasestorage.app",
  messagingSenderId: "579464640052",
  appId: "1:579464640052:web:2aab80279381dc64da7c61",
  measurementId: "G-V77HS5GBCK"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
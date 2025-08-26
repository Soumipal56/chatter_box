import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCzJDyH9_IfLwTaZbuTJFsMgsp3pdGZvLE",
  authDomain: "chatterbox-a6f5d.firebaseapp.com",
  projectId: "chatterbox-a6f5d",
  storageBucket: "chatterbox-a6f5d.firebasestorage.app",
  messagingSenderId: "1067668829368",
  appId: "1:1067668829368:web:b0f0dd7b6e70ea037ab04d"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();
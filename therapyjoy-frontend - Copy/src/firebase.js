import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCrAufqXVKYqwbBZOgPdwMiHTfgMv9cdGE",
  authDomain: "therapyjoy.firebaseapp.com",
  projectId: "therapyjoy",
  storageBucket: "therapyjoy.firebasestorage.app",
  messagingSenderId: "741783869256",
  appId: "1:741783869256:web:10ea436540c95cfd54457d",
  measurementId: "G-2YMHWRMPJ3"
};

const app = initializeApp(firebaseConfig);

export default app;
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';
import {getAuth} from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCakYrNVTGUw4zomSWvL0J5_5Xk46TJC68",
  authDomain: "firetasks-62642.firebaseapp.com",
  projectId: "firetasks-62642",
  storageBucket: "firetasks-62642.firebasestorage.app",
  messagingSenderId: "87870902679",
  appId: "1:87870902679:web:46dfd19d12832f094134d2",
  measurementId: "G-3ES0X01WWF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app)
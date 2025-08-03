// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAeZWCk2v7mRyyNmY67yy6dhHoqkBfe7ow",
  authDomain: "socialmediaapp-6b539.firebaseapp.com",
  projectId: "socialmediaapp-6b539",
  storageBucket: "socialmediaapp-6b539.appspot.com",
  messagingSenderId: "908131702876",
  appId: "1:908131702876:web:AIzaSyAeZWCk2v7mRyyNmY67yy6dhHoqkBfe7owe" // Replace this with your actual App ID
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };

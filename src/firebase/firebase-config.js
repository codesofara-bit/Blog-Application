import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDHcIrzxaESNNuGssJVTFK2sVRWKMfQSn0",
  authDomain: "login-auth-90515.firebaseapp.com",
  projectId: "login-auth-90515",
  storageBucket: "login-auth-90515.firebasestorage.app",
  messagingSenderId: "902423436333",
  appId: "1:902423436333:web:1a1777ae9b44acdde7eca4"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const db=getFirestore(app)

export {auth,db}
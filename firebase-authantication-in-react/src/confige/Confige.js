// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCyAPJI3lFj7Shk4U_gp978_CiyFfu0jvs",
    authDomain: "react-form-auth-a64dc.firebaseapp.com",
    projectId: "react-form-auth-a64dc",
    storageBucket: "react-form-auth-a64dc.firebasestorage.app",
    messagingSenderId: "41986301239",
    appId: "1:41986301239:web:942961a0d95dc774954eb2",
    measurementId: "G-1MBR1WR8FX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export {
    auth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
    doc, setDoc, db
}
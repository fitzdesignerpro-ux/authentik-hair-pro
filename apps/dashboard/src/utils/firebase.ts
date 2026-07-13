// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyBAqO4PxT5IgdytpOSAE0EAou3dyvho-p8",
  authDomain: "hylia-tech.firebaseapp.com",
  projectId: "hylia-tech",
  storageBucket: "hylia-tech.firebasestorage.app",
  messagingSenderId: "389951156582",
  appId: "1:389951156582:web:3ce73e5d2d90c10a12d8a7",
  measurementId: "G-J3L7PLC5EC",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };

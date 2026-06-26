// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBGrRJtD94D2wW-K0UkaKHHRTin-nweE_c",
  authDomain: "auth-25-02-2007.firebaseapp.com",
  projectId: "auth-25-02-2007",
  storageBucket: "auth-25-02-2007.firebasestorage.app",
  messagingSenderId: "245775365275",
  appId: "1:245775365275:web:eb18d618a49b9c8df2c23e",
  measurementId: "G-333YJR1Q1F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);    

export default app;
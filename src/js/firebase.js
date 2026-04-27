// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBWPQ8uq01DUdWJrWAo5PJ0L4i3xwGkd_Q",
  authDomain: "steam-f8e8f.firebaseapp.com",
  projectId: "steam-f8e8f",
  storageBucket: "steam-f8e8f.firebasestorage.app",
  messagingSenderId: "480718525477",
  appId: "1:480718525477:web:a5aac01b2adb66141d1bcc",
  measurementId: "G-KBWVS29QMB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
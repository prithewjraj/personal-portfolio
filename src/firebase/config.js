// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDM5Gb2WJSrOl8aLDz8kDPyohg3HYNib0Q",
  authDomain: "prithew-portfolio-chat.firebaseapp.com",
  projectId: "prithew-portfolio-chat",
  storageBucket: "prithew-portfolio-chat.firebasestorage.app",
  messagingSenderId: "278210402868",
  appId: "1:278210402868:web:b3488da60a51fb813d4861",
  measurementId: "G-PZ7XG8V7EJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
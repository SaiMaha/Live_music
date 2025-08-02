// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDf3ZhfnX7DnZHKOr1yqxjesg50g8URQJA",
  authDomain: "livemusic-b236f.firebaseapp.com",
  projectId: "livemusic-b236f",
  storageBucket: "livemusic-b236f.firebasestorage.app",
  messagingSenderId: "977617459118",
  appId: "1:977617459118:web:c0605eda0feed2af3bda3f"
};

// Initialize Firebase
const firebaseapp = initializeApp(firebaseConfig);
export let __AUTH=getAuth(firebaseapp)
export let __DB=getFirestore(firebaseapp)
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBpKYUVDH1uPpK16erVzy8nGQWtzdptbu0",
  authDomain: "bloomheaven.firebaseapp.com",
  projectId: "bloomheaven",
  storageBucket: "bloomheaven.firebasestorage.app",
  messagingSenderId: "233299221120",
  appId: "1:233299221120:web:fcfcfbfefb304ea04a2465",
  measurementId: "G-L7VQVJ7NVL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };

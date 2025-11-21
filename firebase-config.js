// Firebase Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCN84uFmDDROjCZkd7kiZyXzsTaQQIrV5Q",
    authDomain: "location-tracker-32292.firebaseapp.com",
    projectId: "location-tracker-32292",
    storageBucket: "location-tracker-32292.firebasestorage.app",
    messagingSenderId: "497639000476",
    appId: "1:497639000476:web:bc9e9a5694ebc3120ea059",
    measurementId: "G-LC8V5QFDLF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Analytics
const analytics = getAnalytics(app);

console.log('Firebase initialized successfully!');

// Export db for use in other modules
export { db };

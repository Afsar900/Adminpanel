// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyC0nq-xhAkBIzL16VAAa5kbSm566YbL0k0",
  authDomain: "glms-6c08d.firebaseapp.com",
  databaseURL: "https://glms-6c08d-default-rtdb.firebaseio.com",
  projectId: "glms-6c08d",
  storageBucket: "glms-6c08d.firebasestorage.app",
  messagingSenderId: "986205943481",
  appId: "1:986205943481:web:8e77654fabb542cdda8d68",
  measurementId: "G-97FHPMCBJC"


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
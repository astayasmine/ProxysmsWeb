import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_HMpKXgk4ODH6E1Z1hWoJYpn43Jxs2kc",
  authDomain: "olosto-dev.firebaseapp.com",
  databaseURL: "https://proxysms-olosto-dev-f9542.firebaseio.com",
  projectId: "olosto-dev",
  storageBucket: "olosto-dev.appspot.com",
  messagingSenderId: "955448052546",
  appId: "1:955448052546:web:694bd2e562ef15014756db"
};

// Initialise Firebase App
export const firebaseApp = initializeApp(firebaseConfig);

// Initialise et exporte la Realtime Database
export const database = getDatabase(firebaseApp);
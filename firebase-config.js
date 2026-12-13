// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDO8-NMVkHBlofkiMF9cyedfvNO_KR4F8M",
  authDomain: "mynewportfolio-50945.firebaseapp.com",
  projectId: "mynewportfolio-50945",
  storageBucket: "mynewportfolio-50945.firebasestorage.app",
  messagingSenderId: "882872260253",
  appId: "1:882872260253:web:4ce28afd1fc4a18d12a674",
  measurementId: "G-1VFEY6EHNK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

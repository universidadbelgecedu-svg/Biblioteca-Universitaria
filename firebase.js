import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD7QiVHcsK4fxm4B2GopfgP-HxWk9Gg5fg",
  authDomain: "universidadmayordebelgec.firebaseapp.com",
  projectId: "universidadmayordebelgec",
  storageBucket: "universidadmayordebelgec.firebasestorage.app",
  messagingSenderId: "1059443258909",
  appId: "1:1059443258909:web:dfff340b5ade46d1d0f8f4",
  measurementId: "G-66CZBFQNCY"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
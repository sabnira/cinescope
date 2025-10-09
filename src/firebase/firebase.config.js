
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCaIWmPI-aYjPPPesgGKyHj1a1nKmBP-T4",
  authDomain: "cinescope-e7f72.firebaseapp.com",
  projectId: "cinescope-e7f72",
  storageBucket: "cinescope-e7f72.firebasestorage.app",
  messagingSenderId: "140312061291",
  appId: "1:140312061291:web:342bebced3c1b6b444182e"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;


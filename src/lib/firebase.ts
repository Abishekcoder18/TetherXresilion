import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBGNiyp50uwniTSiNGQyEFoaRshSr3osP8",
  authDomain: "tetherx2026-90702.firebaseapp.com",
  projectId: "tetherx2026-90702",
  storageBucket: "tetherx2026-90702.firebasestorage.app",
  messagingSenderId: "740588324158",
  appId: "1:740588324158:web:c76293e1a6642e3c72586f"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
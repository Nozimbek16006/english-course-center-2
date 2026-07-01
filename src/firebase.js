import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  orderBy,
  onSnapshot
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCaVMg_aI5V3lBsTFIfCp9oLaBD3zJt3xA",
  authDomain: "log-in-bb4cf.firebaseapp.com",
  projectId: "log-in-bb4cf",
  storageBucket: "log-in-bb4cf.firebasestorage.app",
  messagingSenderId: "982802023942",
  appId: "1:982802023942:web:d2f5306c89a8021cbe2587",
  measurementId: "G-EJTE56X2PZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();


export const registerUser = async (email, password, fullName) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    fullName: fullName,
    email: email,
    role: "student",
    score: 0,
    photoURL: null,
    createdAt: new Date().toISOString()
  });
  return user;
};


export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};


export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;

  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      fullName: user.displayName || "Google User",
      email: user.email,
      role: "student",
      score: 0,
      photoURL: user.photoURL || null,
      createdAt: new Date().toISOString()
    });
  } else {
    await updateDoc(userRef, {
      photoURL: user.photoURL || userSnap.data().photoURL || null
    });
  }
  return user;
};

export const logoutUser = () => signOut(auth);
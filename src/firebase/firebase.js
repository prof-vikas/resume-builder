import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDS14G8qdolzSaylF45KKyjUWgvPyHT590",
  authDomain: "resume-builder-1f3bf.firebaseapp.com",
  projectId: "resume-builder-1f3bf",
  storageBucket: "resume-builder-1f3bf.firebasestorage.app",
  messagingSenderId: "808073424760",
  appId: "1:808073424760:web:edde0b19363c8e5992e28d"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)

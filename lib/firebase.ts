import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey:            "AIzaSyDq3P_hn1j3Sf779KwGhLH4nt5KaTXeNyg",
  authDomain:        "wigotalk.firebaseapp.com",
  projectId:         "wigotalk",
  storageBucket:     "wigotalk.firebasestorage.app",
  messagingSenderId: "471317168590",
  appId:             "1:471317168590:web:16a236a01624ff8acaab9f",
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
export const auth = getAuth(app)
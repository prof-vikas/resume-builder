import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth'
import { auth } from '../firebase/firebase'

const provider = new GoogleAuthProvider()

export const googleLogin = async () => {
  const result = await signInWithPopup(auth, provider)
  return result.user
}

export const logout = () => {
  return signOut(auth)
}

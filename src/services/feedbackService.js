import { db } from '../firebase/firebase'
import { collection, getDocs, orderBy, query, addDoc, Timestamp} from 'firebase/firestore'

export const submitFeedback = async (user, payload) => {
  return await addDoc(
    collection(db, 'users', user.uid, 'feedback'),
    {
      ...payload,
      userName: user.displayName,
      userEmail: user.email,
      createdAt: Timestamp.now()
    }
  )
}

export const getFeedbackHistory = async (userId) => {
  const q = query(
    collection(db, 'users', userId, 'feedback'),
    orderBy('createdAt', 'desc')
  )

  const snapshot = await getDocs(q)

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }))
}

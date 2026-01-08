import { db } from '../firebase/firebase'
import { collection, addDoc, getDocs, doc, getDoc } from 'firebase/firestore'

export const saveResume = async (userId, resume) => {
  return await addDoc(
    collection(db, 'users', userId, 'resumes'),
    {
      ...resume,
      createdAt: Date.now()
    }
  )
}

export const getResumes = async (userId) => {
  const snapshot = await getDocs(
    collection(db, 'users', userId, 'resumes')
  )

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
}

export const getResumeById = async (userId, resumeId) => {
  const snap = await getDoc(
    doc(db, 'users', userId, 'resumes', resumeId)
  )

  return { id: snap.id, ...snap.data() }
}

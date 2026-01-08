import { useEffect, useState } from 'react'
import { getResumes } from '../services/resumeService'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function History() {
    console.log('History page loaded')

  const { user } = useAuth()
  const [resumes, setResumes] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const loadResumes = async () => {
      const data = await getResumes(user.uid)
      setResumes(data)
    }
    loadResumes()
  }, [])

  const handleLoad = (resume) => {
    navigate('/builder', { state: resume })
  }

  return (
    <div>
      <h2>Your Saved Resumes</h2>

      {resumes.map((r) => (
        <div
          key={r.id}
          style={{
            border: '1px solid #ccc',
            padding: 10,
            marginBottom: 10
          }}
        >
          <strong>{r.personal.fullName}</strong>
          <button
            onClick={() => handleLoad(r)}
            style={{ marginLeft: 10 }}
          >
            Load
          </button>
        </div>
      ))}
    </div>
  )
}

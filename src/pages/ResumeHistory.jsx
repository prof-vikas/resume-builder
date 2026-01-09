import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getResumes } from '../services/resumeService'
import { useNavigate } from 'react-router-dom'

export default function ResumeHistory() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const data = await getResumes(user.uid)
      setResumes(data)
      setLoading(false)
    }
    load()
  }, [user])

  if (loading) {
    return <p style={styles.loading}>Loading resumes...</p>
  }

  if (resumes.length === 0) {
    return (
      <div style={styles.empty}>
        <h4>No resumes yet</h4>
        <p>
          You haven’t created any resumes yet.
          Start building one to see it here.
        </p>
        <button
          style={styles.primaryBtn}
          onClick={() => navigate('/builder')}
        >
          Build Your First Resume
        </button>
      </div>
    )
  }

  return (
    <div style={styles.list}>
      {resumes.map((r) => (
        <div key={r.id} style={styles.card}>
          {/* LEFT INFO */}
          <div>
            <h4 style={styles.name}>
              {r.personal?.fullName || 'Untitled Resume'}
            </h4>

            <p style={styles.meta}>
              Last updated:{' '}
              {r.createdAt?.seconds
                ? new Date(
                    r.createdAt.seconds * 1000
                  ).toLocaleDateString()
                : 'N/A'}
            </p>
          </div>

          {/* ACTION */}
          <button
            style={styles.loadBtn}
            onClick={() =>
              navigate('/builder', { state: r })
            }
          >
            Load Resume
          </button>
        </div>
      ))}
    </div>
  )
}
const styles = {
  loading: {
    color: '#555'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  card: {
    background: '#ffffff',
    padding: 20,
    borderRadius: 14,
    border: '1px solid #f1f5f9',
    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  name: {
    margin: 0,
    fontSize: 16,
    fontWeight: 600,
    color: '#111827'
  },
  meta: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4
  },
  loadBtn: {
    padding: '10px 16px',
    borderRadius: 8,
    border: 'none',
    background: '#2563eb',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer'
  },
  empty: {
    textAlign: 'center',
    padding: '40px 0',
    color: '#666'
  },
  primaryBtn: {
    marginTop: 20,
    padding: '12px 20px',
    borderRadius: 10,
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600
  }
}

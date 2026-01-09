import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getFeedbackHistory } from '../services/feedbackService'

export default function FeedbackHistory() {
  const { user } = useAuth()
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const data = await getFeedbackHistory(user.uid)
      setFeedbacks(data)
      setLoading(false)
    }
    load()
  }, [])

  if (loading) {
    return <p style={styles.loading}>Loading feedback...</p>
  }

  return (
    <div>
      {feedbacks.length === 0 && (
        <div style={styles.empty}>
          <h4>No feedback yet</h4>
          <p>
            Your submitted feedback or messages will appear here.
          </p>
        </div>
      )}

      <div style={styles.list}>
        {feedbacks.map((f) => (
          <div key={f.id} style={styles.card}>
            {/* HEADER */}
            <div style={styles.header}>
              <span style={styles.badge}>{formatType(f.type)}</span>
              <span style={styles.date}>
                {formatDate(f.createdAt)}
              </span>
            </div>

            {/* MESSAGE */}
            <p style={styles.message}>{f.message}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* helpers */
const formatType = (type) => {
  if (type === 'bug') return 'Bug Report'
  if (type === 'collaboration') return 'Collaboration'
  return 'Feedback'
}

const formatDate = (ts) =>
  new Date(ts.seconds * 1000).toLocaleDateString()

/* styles */
const styles = {
  loading: {
    color: '#555'
  },
  empty: {
    textAlign: 'center',
    padding: '40px 0',
    color: '#666'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  card: {
    background: '#ffffff',
    padding: 20,
    marginLeft:20,
    marginRight:20,
    borderRadius: 14,
    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
    border: '1px solid #f1f5f9'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  badge: {
    fontSize: 12,
    fontWeight: 600,
    padding: '4px 10px',
    borderRadius: 999,
    background: '#e0e7ff',
    color: '#3730a3'
  },
  date: {
    fontSize: 12,
    color: '#6b7280'
  },
  message: {
    fontSize: 15,
    lineHeight: 1.6,
    color: '#374151'
  }
}

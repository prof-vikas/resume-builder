import { useEffect, useState } from 'react'
import ResumeHistory from './ResumeHistory'
import FeedbackHistory from './FeedbackHistory'
import { useAuth } from '../context/AuthContext'
import { getResumes } from '../services/resumeService'
import { getFeedbackHistory } from '../services/feedbackService'
import { useLocation } from 'react-router-dom'

export default function History() {
  const { user } = useAuth()
const location = useLocation()

  const [tab, setTab] = useState('resume')
  const [hasResumes, setHasResumes] = useState(false)
  const [hasFeedback, setHasFeedback] = useState(false)
  const [loading, setLoading] = useState(true)

useEffect(() => {
  const decideDefaultTab = async () => {
    if (!user) return

    // 🟢 Priority 1: explicit navigation intent
    if (location.state?.openTab === 'feedback') {
      setTab('feedback')
      setHasFeedback(true)
      setLoading(false)
      return
    }

    // 🟡 Priority 2: data-based logic
    const resumes = await getResumes(user.uid)
    const feedback = await getFeedbackHistory(user.uid)

    const resumeExists = resumes.length > 0
    const feedbackExists = feedback.length > 0

    setHasResumes(resumeExists)
    setHasFeedback(feedbackExists)

    if (resumeExists) {
      setTab('resume')
    } else if (feedbackExists) {
      setTab('feedback')
    }

    setLoading(false)
  }

  decideDefaultTab()
}, [user, location.state])


  if (loading) {
    return <p style={styles.loading}>Loading history...</p>
  }

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>History</h2>
      <p style={styles.subtitle}>
        Review your saved resumes and submitted feedback
      </p>

      {/* PREMIUM TABS */}
      <div style={styles.tabs}>
        <button
          onClick={() => setTab('resume')}
          style={{
            ...styles.tabBtn,
            ...(tab === 'resume' ? styles.active : {})
          }}
        >
          My Resumes
          {hasResumes && <span style={styles.dot} />}
        </button>

        <button
          onClick={() => setTab('feedback')}
          style={{
            ...styles.tabBtn,
            ...(tab === 'feedback' ? styles.active : {})
          }}
        >
          Feedback & Contact
          {hasFeedback && <span style={styles.dot} />}
        </button>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {tab === 'resume' && <ResumeHistory />}
        {tab === 'feedback' && <FeedbackHistory />}
      </div>
    </div>
  )
}

/* 🎨 STYLES */
const styles = {
  wrapper: {
    maxWidth: 1000,
    margin: '50px auto',
    padding: '0 20px'
  },
  title: {
    fontSize: 30,
    marginBottom: 6
  },
  subtitle: {
    color: '#555',
    marginBottom: 30
  },
  tabs: {
    display: 'flex',
    gap: 12,
    marginBottom: 32
  },
  tabBtn: {
    position: 'relative',
    padding: '10px 18px',
    borderRadius: 999,
    border: '1px solid #e5e7eb',
    background: '#fff',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 14,
    color: '#374151'
  },
  active: {
    background: '#2563eb',
    color: '#fff',
    borderColor: '#2563eb'
  },
  dot: {
    width: 6,
    height: 6,
    background: '#16a34a',
    borderRadius: '50%',
    display: 'inline-block',
    marginLeft: 8
  },
  content: {
    marginTop: 10
  },
  loading: {
    textAlign: 'center',
    marginTop: 80,
    color: '#555'
  }
}

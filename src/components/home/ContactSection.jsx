import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import FeedbackForm from '../FeedbackForm'

export default function ContactSection() {
  const { user } = useAuth()

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        {/* LEFT INFO */}
        <div style={styles.info}>
          <h2 style={styles.heading}>Get in Touch</h2>

          <p style={styles.text}>
            Have feedback, feature ideas, or found an issue?
            Your inputs help improve this product and make it
            more useful for real users.
          </p>

          <p style={styles.text}>
            This project is actively maintained and built as a
            production-ready resume builder.
          </p>

          <div style={styles.points}>
            <div>💡 Feature suggestions</div>
            <div>🐞 Bug reports</div>
            <div>🤝 Collaboration opportunities</div>
          </div>

          {!user && (
            <p style={styles.loginHint}>
              🔐 Please <Link to="/login">login</Link> to submit feedback
            </p>
          )}
        </div>

        {/* RIGHT CARD */}
        <div style={styles.card}>
          <h3>Contact & Feedback</h3>

          <p style={styles.cardText}>
            Logged-in users can submit feedback directly.
            Messages are stored securely for review.
          </p>

         {user ? (
  <FeedbackForm />
) : (
  <p style={styles.loginHint}>
    🔐 Please <Link to="/login"><span style={styles.login}>login</span></Link> to submit feedback
  </p>
)}

        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '100px 20px',
    background: '#ffffff'
  },
  container: {
    maxWidth: 1100,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns:
      window.innerWidth < 768 ? '1fr' : '1.4fr 1fr',
    gap: 40
  },
  info: {},
  heading: {
    fontSize: 32,
    marginBottom: 16
  },
  text: {
    fontSize: 16,
    color: '#444',
    marginBottom: 14,
    lineHeight: 1.6
  },
  login:{
     color: '#2563eb',
     fontWeight:600
  },
  points: {
    marginTop: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    fontWeight: 500
  },
  loginHint: {
    marginTop: 20,
    fontSize: 14,
    color: '#555'
  },
  card: {
    background: '#f9fafb',
    padding: 32,
    borderRadius: 16,
    boxShadow: '0 20px 40px rgba(162, 175, 212, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  },
  cardText: {
    fontSize: 14,
    color: '#555'
  },
  button: {
    marginTop: 20,
    padding: '12px 18px',
    background: '#2563eb',
    color: '#fff',
    borderRadius: 8,
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer'
  }
}

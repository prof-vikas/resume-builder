import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section style={styles.wrapper}>
      <div style={styles.container}>
        {/* LEFT CONTENT */}
        <div style={styles.left}>
          <span style={styles.badge}>🚀 Free Resume Builder</span>

          <h1 style={styles.heading}>
            Build a <span style={styles.highlight}>Professional Resume</span>
            <br /> in Minutes
          </h1>

          <p style={styles.subtext}>
            Create job-ready resumes using modern templates.
            Edit in real time, save to cloud, and download
            high-quality PDFs — no design skills required.
          </p>

          <div style={styles.actions}>
            <Link to="/builder" style={styles.primaryBtn}>
              Build Resume
            </Link>

            <a
              href="#templates"
              onClick={(e) => e.preventDefault()}
              style={styles.secondaryBtn}
            >
              View Templates
            </a>
          </div>

          <p style={styles.trust}>
            ✔ No signup required to preview · ✔ Free PDF download
          </p>
        </div>

        {/* RIGHT VISUAL */}
        <div style={styles.right}>
          <div style={styles.mockup}>
            <div style={styles.mockupHeader}></div>
            <div style={styles.mockupBody}>
              <div style={styles.lineLg}></div>
              <div style={styles.lineMd}></div>
              <div style={styles.lineSm}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  wrapper: {
    background: 'linear-gradient(135deg, #eef2ff, #ffffff)',
    padding: '80px 20px'
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns:
      window.innerWidth < 768 ? '1fr' : '1fr 1fr',
    alignItems: 'center',
    gap: 40
  },
  left: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  badge: {
    display: 'inline-block',
    width: 'fit-content',
    background: '#e0e7ff',
    color: '#3730a3',
    padding: '6px 12px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600
  },
  heading: {
    fontSize: 44,
    lineHeight: 1.2,
    margin: 0
  },
  highlight: {
    color: '#2563eb'
  },
  subtext: {
    fontSize: 16,
    color: '#444',
    maxWidth: 520
  },
  actions: {
    display: 'flex',
    gap: 16,
    marginTop: 10,
    flexWrap: 'wrap'
  },
  primaryBtn: {
    background: '#2563eb',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: 8,
    textDecoration: 'none',
    fontWeight: 600
  },
  secondaryBtn: {
    padding: '12px 24px',
    borderRadius: 8,
    border: '1px solid #ddd',
    color: '#111',
    fontWeight: 500,
    cursor: 'pointer'
  },
  trust: {
    fontSize: 13,
    color: '#555',
    marginTop: 6
  },
  right: {
    display: 'flex',
    justifyContent: 'center'
  },
  mockup: {
    width: 320,
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  mockupHeader: {
    height: 40,
    background: '#2563eb'
  },
  mockupBody: {
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  },
  lineLg: {
    height: 14,
    background: '#e5e7eb',
    borderRadius: 6
  },
  lineMd: {
    height: 10,
    width: '80%',
    background: '#e5e7eb',
    borderRadius: 6
  },
  lineSm: {
    height: 10,
    width: '60%',
    background: '#e5e7eb',
    borderRadius: 6
  }
}

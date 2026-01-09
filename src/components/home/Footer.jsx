export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* LEFT */}
        <div>
          <h3 style={styles.logo}>
            Resume<span style={{ color: '#2563eb' }}>Builder</span>
          </h3>
          <p style={styles.tagline}>
            Build professional resumes with speed and confidence.
          </p>
        </div>

        {/* CENTER */}
        <div style={styles.links}>
          <span>Home</span>
          <span>Build Resume</span>
          <span>Templates</span>
          <span>About</span>
          <span>Contact</span>
        </div>

        {/* RIGHT */}
        <div style={styles.creator}>
          <p style={styles.small}>Designed & Built by</p>
          <p style={styles.name}>Vikas Mourya</p>

          <div style={styles.social}>
            <a
              href="https://github.com/prof-vikas"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div style={styles.bottom}>
        <p>
          © {new Date().getFullYear()} Resume Builder ·
          Built with React, Firebase & Vite
        </p>
      </div>
    </footer>
  )
}
const styles = {
  footer: {
    background: '#0f172a',
    color: '#e5e7eb',
    paddingTop: 60,
    // marginTop: 60
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    display: 'grid',
    gridTemplateColumns:
      window.innerWidth < 768
        ? '1fr'
        : '2fr 2fr 1.5fr',
    gap: 40
  },
  logo: {
    margin: 0,
    fontSize: 22
  },
  tagline: {
    marginTop: 10,
    fontSize: 14,
    color: '#94a3b8'
  },
  links: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    fontSize: 14,
    cursor: 'pointer'
  },
  creator: {
    fontSize: 14
  },
  name: {
    fontWeight: 600,
    margin: '6px 0'
  },
  social: {
    display: 'flex',
    gap: 12,
    marginTop: 8
  },
  small: {
    fontSize: 12,
    color: '#94a3b8'
  },
  bottom: {
    marginTop: 40,
    padding: 16,
    borderTop: '1px solid #1e293b',
    textAlign: 'center',
    fontSize: 13,
    color: '#94a3b8'
  }
}

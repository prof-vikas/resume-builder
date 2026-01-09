export default function AboutSection() {
  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>About This Project</h2>

        <p style={styles.text}>
          This Resume Builder is a full-stack frontend application
          designed and developed as a production-ready project.
          The goal is to help users create clean, professional
          resumes quickly using modern web technologies.
        </p>

        <p style={styles.text}>
          The application focuses on real-world requirements such as
          template flexibility, instant preview, secure authentication,
          cloud persistence, and high-quality PDF generation.
        </p>

        <p style={styles.text}>
          This project also serves as a personal portfolio
          demonstrating expertise in React, component architecture,
          state management, authentication flows, and UI/UX design.
        </p>

        <div style={styles.highlights}>
          <div>⚡ Fast & Responsive UI</div>
          <div>🔐 Secure Google Authentication</div>
          <div>☁️ Cloud-based Resume Storage</div>
          <div>📄 Professional PDF Export</div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '90px 20px',
    background: '#f9fafb'
  },
  container: {
    maxWidth: 900,
    margin: '0 auto'
  },
  heading: {
    fontSize: 32,
    marginBottom: 20,
    textAlign: 'center'
  },
  text: {
    fontSize: 16,
    lineHeight: 1.7,
    color: '#444',
    marginBottom: 16
  },
  highlights: {
    display: 'grid',
    gridTemplateColumns:
      window.innerWidth < 768
        ? '1fr'
        : '1fr 1fr',
    gap: 12,
    marginTop: 30,
    fontWeight: 500
  }
}

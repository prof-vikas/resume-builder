import { Link } from 'react-router-dom'

export default function MainLayout({ children }) {
  return (
    <>
      <header
        style={{
          padding: '16px',
          background: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between'
        }}
      >
        <strong>Resume Builder</strong>
        <Link to="/login">Login</Link>
        <Link to="/builder">Build Resume</Link>
        <Link to="/history">My Resumes</Link>


      </header>

      <main style={{ padding: 20 }}>
        {children}
      </main>
    </>
  )
}

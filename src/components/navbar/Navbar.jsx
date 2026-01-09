import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { logout } from '../../services/authService'

export default function Navbar() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const scrollToSection = (id) => {
    const scroll = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }

    // If already on home, just scroll
    if (location.pathname === '/' || location.pathname === '') {
      scroll()
    } else {
      // Go to home first, then scroll
      navigate('/')
      setTimeout(scroll, 100) // wait for render
    }
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        Resume<span style={{ color: '#2563eb' }}>Builder</span>
      </div>

      <div style={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/builder">Build Resume</Link>

        {/* SCROLL LINKS (FIXED) */}
        <span onClick={() => scrollToSection('templates')}>Templates</span>
        <span onClick={() => scrollToSection('about')}>About</span>
        <span onClick={() => scrollToSection('contact')}>Contact</span>

        {!user && <Link to="/login">Login</Link>}

        {user && (
          <>
            <Link to="/history">History</Link>
            {/* <Link to="/feedback">Feedback</Link> */}
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    background: '#ffffff',
    borderBottom: '1px solid #eee',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  links: {
    display: 'flex',
    gap: 20,
    alignItems: 'center',
    cursor: 'pointer'
  },
  logoutBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer'
  }
}

import { useEffect } from 'react'

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{ ...styles.toast, ...styles[type] }}>
      {message}
    </div>
  )
}

const styles = {
  toast: {
    position: 'fixed',
    bottom: 30,
    right: 30,
    padding: '12px 20px',
    borderRadius: 8,
    color: '#fff',
    fontWeight: 500,
    zIndex: 9999,
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
  },
  success: {
    background: '#16a34a'
  },
  error: {
    background: '#dc2626'
  }
}

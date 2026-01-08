import { useAuth } from '../context/AuthContext'
import { logout } from '../services/authService'

export default function Home() {
  const { user } = useAuth()

  return (
    <div>
      <h2>Home</h2>

      {user && (
        <>
          <p>Welcome, {user.displayName}</p>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  )
}

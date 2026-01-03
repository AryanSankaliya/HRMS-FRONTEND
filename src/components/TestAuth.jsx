import { useAuth } from '../contexts/AuthContext'

const TestAuth = () => {
  const { user, login, logout, isAuthenticated, loading } = useAuth()

  const handleLogin = async () => {
    const result = await login('employee@dayflow.com', 'password123')
    console.log('Login result:', result)
  }

  const handleAdminLogin = async () => {
    const result = await login('admin@dayflow.com', 'password123')
    console.log('Admin login result:', result)
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Auth Test</h2>
      <p>Is Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
      
      {user ? (
        <div>
          <p>Logged in as: {user.name}</p>
          <p>Role: {user.role}</p>
          <p>Email: {user.email}</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <div>
          <button onClick={handleLogin} style={{ marginRight: '10px' }}>
            Login as Employee
          </button>
          <button onClick={handleAdminLogin}>
            Login as Admin
          </button>
        </div>
      )}
    </div>
  )
}

export default TestAuth
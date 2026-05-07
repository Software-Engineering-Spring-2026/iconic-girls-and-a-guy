import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import colors from '../../colors'

function LoginPage() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleLogin = () => {
    if (!identifier || !password) {
      setError('Please fill in all fields')
      return
    }
    const user = login(identifier, password)
    if (!user) {
      setError('Incorrect email/username or password')
      return
    }
    if (user.role === 'student') navigate('/student/dashboard')
    else if (user.role === 'instructor') navigate('/instructor-dashboard')
    else if (user.role === 'employer') navigate('/employer-dashboard')
    else if (user.role === 'admin') navigate('/admin-dashboard')
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: colors.background }}>

      {/* Top Bar */}
      <div style={{
        padding: '16px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid ' + colors.border,
        backgroundColor: colors.card,
      }}>
        <span
          onClick={() => navigate('/')}
          style={{ color: colors.primary, fontWeight: 'bold', fontSize: '20px', cursor: 'pointer' }}
        >
          GUCHub
        </span>
        <button
          onClick={() => navigate('/')}
          style={{
            backgroundColor: 'transparent',
            color: colors.secondaryText,
            border: '1px solid ' + colors.border,
            padding: '7px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '13px',
          }}
        >
          ← Back to Home
        </button>
      </div>

      {/* Login Card */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 57px)',
      }}>
        <div style={{
          backgroundColor: colors.card,
          padding: '50px 40px',
          borderRadius: '12px',
          width: '100%',
          maxWidth: '420px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}>

          <h1 style={{ color: colors.primary, textAlign: 'center', marginBottom: '8px', fontSize: '28px' }}>
            GUCHub
          </h1>
          <p style={{ color: colors.secondaryText, textAlign: 'center', marginBottom: '35px', fontSize: '14px' }}>
            Welcome back! Please login to your account.
          </p>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: colors.text, marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>
              Email or Username
            </label>
            <input
              type="text"
              placeholder="Enter your email or username"
              value={identifier}
              onChange={e => setIdentifier(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              style={{
                width: '100%',
                padding: '12px 15px',
                borderRadius: '8px',
                border: '1px solid ' + colors.border,
                backgroundColor: colors.background,
                color: colors.text,
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', color: colors.text, marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              style={{
                width: '100%',
                padding: '12px 15px',
                borderRadius: '8px',
                border: '1px solid ' + colors.border,
                backgroundColor: colors.background,
                color: colors.text,
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ textAlign: 'right', marginBottom: '25px' }}>
            <Link to="/forgot-password" style={{ color: colors.accent, fontSize: '13px', textDecoration: 'none' }}>
              Forgot Password?
            </Link>
          </div>

          {error && (
            <p style={{ color: '#C62828', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>
              {error}
            </p>
          )}

          <button
            onClick={handleLogin}
            style={{
              width: '100%',
              padding: '13px',
              backgroundColor: colors.primary,
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '20px',
            }}
          >
            Login
          </button>

          <p style={{ textAlign: 'center', color: colors.secondaryText, fontSize: '14px', margin: 0 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: colors.accent, fontWeight: 'bold', textDecoration: 'none' }}>
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default LoginPage
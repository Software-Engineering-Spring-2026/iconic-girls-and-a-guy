import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import colors from '../../colors'
import { useAuth } from '../../AuthContext'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleLogin = () => {
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    const result = login(email, password)

    if (result?.blocked) {
      setError(result.message || 'This account has been deactivated by the administrator.')
      return
    }

    if (!result) {
      setError('Incorrect email or password')
      return
    }

    if (result.role === 'student') navigate('/student/dashboard')
    else if (result.role === 'instructor') navigate('/instructor-dashboard')
    else if (result.role === 'employer') navigate('/employer-dashboard')
    else if (result.role === 'admin') navigate('/admin-dashboard')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleLogin()
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.background,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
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
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              width: '100%', padding: '12px 15px', borderRadius: '8px',
              border: `1px solid ${colors.border}`, backgroundColor: colors.background,
              color: colors.text, fontSize: '14px', outline: 'none', boxSizing: 'border-box',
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
            onKeyDown={handleKeyDown}
            style={{
              width: '100%', padding: '12px 15px', borderRadius: '8px',
              border: `1px solid ${colors.border}`, backgroundColor: colors.background,
              color: colors.text, fontSize: '14px', outline: 'none', boxSizing: 'border-box',
            }}
          />
        </div>

        <div style={{ textAlign: 'right', marginBottom: '25px' }}>
          <Link to="/forgot-password" style={{ color: colors.accent, fontSize: '13px', textDecoration: 'none' }}>
            Forgot Password?
          </Link>
        </div>

        {error && (
          <p style={{
            color: error.includes('deactivated') ? '#C62828' : 'red',
            backgroundColor: error.includes('deactivated') ? '#FFEBEE' : 'transparent',
            border: error.includes('deactivated') ? '1px solid #FFCDD2' : 'none',
            borderRadius: error.includes('deactivated') ? '8px' : '0',
            padding: error.includes('deactivated') ? '10px 12px' : '0',
            fontSize: '13px',
            marginBottom: '15px',
            textAlign: 'center',
          }}>
            {error}
          </p>
        )}

        <button onClick={handleLogin} style={{
          width: '100%', padding: '13px', backgroundColor: colors.primary,
          color: colors.white, border: 'none', borderRadius: '8px',
          fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px',
        }}>
          Login
        </button>

        <p style={{ textAlign: 'center', color: colors.secondaryText, fontSize: '14px' }}>
          Don&apos;t have an account?{' '}
          <Link to="/register" style={{ color: colors.accent, fontWeight: 'bold', textDecoration: 'none' }}>
            Register
          </Link>
        </p>

      </div>
    </div>
  )
}

export default LoginPage

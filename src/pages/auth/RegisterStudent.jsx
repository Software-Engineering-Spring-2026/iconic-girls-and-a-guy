import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import colors from '../../colors'

function RegisterStudentPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', password: '', confirmPassword: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRegister = () => {
    if (!form.firstName || !form.lastName || !form.email || !form.password || !form.confirmPassword) {
      setError('Please fill in all fields')
      return
    }
    if (!form.email.endsWith('@student.guc.edu.eg')) {
      setError('Please use your GUC student email (@student.guc.edu.eg)')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    const success = register({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      password: form.password,
      role: 'student',
    })
    if (!success) {
      setError('An account with this email already exists')
      return
    }
    navigate('/login')
  }

  const inputStyle = {
    width: '100%', padding: '12px 15px', borderRadius: '8px',
    border: '1px solid ' + colors.border, backgroundColor: colors.background,
    color: colors.text, fontSize: '14px', outline: 'none',
    boxSizing: 'border-box', marginBottom: '16px',
  }

  const labelStyle = {
    display: 'block', color: colors.text, marginBottom: '6px',
    fontSize: '14px', fontWeight: 'bold',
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

      {/* Form */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: 'calc(100vh - 57px)', padding: '40px 20px',
      }}>
        <div style={{
          backgroundColor: colors.card, padding: '50px 40px', borderRadius: '12px',
          width: '100%', maxWidth: '450px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}>

          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h2 style={{ color: colors.primary, margin: '0 0 8px 0', fontSize: '24px' }}>Student Registration</h2>
            <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>Use your GUC student email to register</p>
          </div>

          <label style={labelStyle}>First Name</label>
          <input name="firstName" placeholder="e.g. Ahmed" value={form.firstName} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Last Name</label>
          <input name="lastName" placeholder="e.g. Ali" value={form.lastName} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>GUC Student Email</label>
          <input name="email" type="email" placeholder="example@student.guc.edu.eg" value={form.email} onChange={handleChange} style={inputStyle} />
          <p style={{ color: colors.secondaryText, fontSize: '12px', marginTop: '-12px', marginBottom: '16px' }}>
            Must end with @student.guc.edu.eg
          </p>

          <label style={labelStyle}>Password</label>
          <input name="password" type="password" placeholder="Create a password" value={form.password} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Confirm Password</label>
          <input name="confirmPassword" type="password" placeholder="Repeat your password" value={form.confirmPassword} onChange={handleChange} style={inputStyle} />

          {error && (
            <p style={{ color: '#C62828', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>{error}</p>
          )}

          <button onClick={handleRegister} style={{
            width: '100%', padding: '13px', backgroundColor: colors.primary,
            color: 'white', border: 'none', borderRadius: '8px',
            fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px',
          }}>
            Create Account
          </button>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              onClick={() => navigate('/register')}
              style={{ color: colors.secondaryText, fontSize: '13px', cursor: 'pointer' }}
            >
              ← Back to role selection
            </span>
            <span style={{ color: colors.secondaryText, fontSize: '13px' }}>
              Already have an account?{' '}
              <span onClick={() => navigate('/login')} style={{ color: colors.accent, fontWeight: 'bold', cursor: 'pointer' }}>
                Login
              </span>
            </span>
          </div>

        </div>
      </div>
    </div>
  )
}

export default RegisterStudentPage
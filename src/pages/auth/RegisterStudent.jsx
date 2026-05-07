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
    border: `1px solid ${colors.border}`, backgroundColor: colors.background,
    color: colors.text, fontSize: '14px', outline: 'none',
    boxSizing: 'border-box', marginBottom: '16px',
  }

  const labelStyle = {
    display: 'block', color: colors.text, marginBottom: '6px',
    fontSize: '14px', fontWeight: 'bold',
  }

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: colors.background,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px',
    }}>
      <div style={{
        backgroundColor: colors.card, padding: '50px 40px', borderRadius: '12px',
        width: '100%', maxWidth: '450px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      }}>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '35px' }}>🎓</div>
          <h2 style={{ color: colors.primary, marginTop: '10px' }}>Student Registration</h2>
          <p style={{ color: colors.secondaryText, fontSize: '13px' }}>Use your GUC student email</p>
        </div>

        <label style={labelStyle}>First Name</label>
        <input name="firstName" placeholder="Enter your first name" value={form.firstName} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Last Name</label>
        <input name="lastName" placeholder="Enter your last name" value={form.lastName} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>GUC Student Email</label>
        <input name="email" type="email" placeholder="example@student.guc.edu.eg" value={form.email} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Password</label>
        <input name="password" type="password" placeholder="Enter your password" value={form.password} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Confirm Password</label>
        <input name="confirmPassword" type="password" placeholder="Confirm your password" value={form.confirmPassword} onChange={handleChange} style={inputStyle} />

        {error && <p style={{ color: 'red', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>{error}</p>}

        <button onClick={handleRegister} style={{
          width: '100%', padding: '13px', backgroundColor: colors.primary,
          color: colors.white, border: 'none', borderRadius: '8px',
          fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '15px',
        }}>
          Register
        </button>

        <p style={{ textAlign: 'center', color: colors.secondaryText, fontSize: '14px' }}>
          Already have an account?{' '}
          <span onClick={() => navigate('/login')} style={{ color: colors.accent, fontWeight: 'bold', cursor: 'pointer' }}>
            Login
          </span>
        </p>

        <p style={{ textAlign: 'center', marginTop: '10px' }}>
          <span onClick={() => navigate('/register')} style={{ color: colors.secondaryText, fontSize: '13px', cursor: 'pointer' }}>
            ← Back to role selection
          </span>
        </p>

      </div>
    </div>
  )
}

export default RegisterStudentPage
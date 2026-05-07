import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import colors from '../../colors'

function RegisterEmployerPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [form, setForm] = useState({
    companyName: '', email: '', password: '', confirmPassword: ''
  })
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRegister = () => {
    if (!form.companyName || !form.email || !form.password || !form.confirmPassword) {
      setError('Please fill in all fields')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (!file) {
      setError('Please upload your company certificate')
      return
    }
    const success = register({
      companyName: form.companyName,
      email: form.email,
      password: form.password,
      role: 'employer',
      taxCertificate: file.name,
      approved: false,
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
          <div style={{ fontSize: '35px' }}>🏢</div>
          <h2 style={{ color: colors.primary, marginTop: '10px' }}>Employer Registration</h2>
          <p style={{ color: colors.secondaryText, fontSize: '13px' }}>Register your company on GUCHub</p>
        </div>

        <label style={labelStyle}>Company Name</label>
        <input name="companyName" placeholder="Enter your company name" value={form.companyName} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Company Email</label>
        <input name="email" type="email" placeholder="hr@yourcompany.com" value={form.email} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Password</label>
        <input name="password" type="password" placeholder="Enter your password" value={form.password} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Confirm Password</label>
        <input name="confirmPassword" type="password" placeholder="Confirm your password" value={form.confirmPassword} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Tax Certificate (PDF)</label>
        <input
          type="file"
          accept=".pdf"
          onChange={e => setFile(e.target.files[0])}
          style={{ ...inputStyle, padding: '10px' }}
        />
        {file && <p style={{ color: 'green', fontSize: '12px', marginTop: '-10px', marginBottom: '10px' }}>✓ {file.name} uploaded</p>}

        {error && <p style={{ color: 'red', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>{error}</p>}

        <button onClick={handleRegister} style={{
          width: '100%', padding: '13px', backgroundColor: colors.primary,
          color: colors.white, border: 'none', borderRadius: '8px',
          fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '15px',
        }}>
          Register
        </button>

        <p style={{ textAlign: 'center', color: colors.secondaryText, fontSize: '13px' }}>
          Your account will be reviewed by an admin before activation.
        </p>

        <p style={{ textAlign: 'center', marginTop: '10px', color: colors.secondaryText, fontSize: '14px' }}>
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

export default RegisterEmployerPage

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
      setError('Please upload your company tax certificate')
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
            <h2 style={{ color: colors.primary, margin: '0 0 8px 0', fontSize: '24px' }}>Employer Registration</h2>
            <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>Register your company on GUCHub</p>
          </div>

          <label style={labelStyle}>Company Name</label>
          <input name="companyName" placeholder="e.g. Microsoft Egypt" value={form.companyName} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Company Email</label>
          <input name="email" type="email" placeholder="hr@yourcompany.com" value={form.email} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Password</label>
          <input name="password" type="password" placeholder="Create a password" value={form.password} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Confirm Password</label>
          <input name="confirmPassword" type="password" placeholder="Repeat your password" value={form.confirmPassword} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Tax Certificate (PDF)</label>
          <input
            type="file"
            accept=".pdf"
            onChange={e => setFile(e.target.files[0])}
            style={{ ...inputStyle, padding: '10px' }}
          />
          <p style={{ color: colors.secondaryText, fontSize: '12px', marginTop: '-12px', marginBottom: '16px' }}>
            Upload your company tax certificate as PDF
          </p>
          {file && (
            <p style={{ color: '#2C7A4B', fontSize: '12px', marginTop: '-12px', marginBottom: '16px', fontWeight: 'bold' }}>
              ✓ {file.name} uploaded
            </p>
          )}

          <div style={{ backgroundColor: '#FFF8F0', borderRadius: '8px', padding: '12px 15px', marginBottom: '20px', border: '1px solid ' + colors.border }}>
            <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
              Your account will be reviewed by an administrator before activation. You will be notified once approved.
            </p>
          </div>

          {error && (
            <p style={{ color: '#C62828', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>{error}</p>
          )}

          <button onClick={handleRegister} style={{
            width: '100%', padding: '13px', backgroundColor: colors.primary,
            color: 'white', border: 'none', borderRadius: '8px',
            fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px',
          }}>
            Submit Registration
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

export default RegisterEmployerPage
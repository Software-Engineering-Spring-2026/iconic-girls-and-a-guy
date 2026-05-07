import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import colors from '../../colors'

function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { findUser, resetPassword } = useAuth()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [foundUser, setFoundUser] = useState(null)


  const handleStep1 = () => {
    if (!email) {
      setError('Please enter your email')
      return
    }
    const user = findUser(email)
    if (!user) {
      setError('No account found with this email')
      return
    }
    setFoundUser(user)
    setError('')
    setStep(2)
  }

  const handleStep2 = () => {
    if (!otp) {
      setError('Please enter the OTP')
      return
    }
    if (otp !== foundUser.otp) {
      setError('Incorrect OTP, please try again')
      return
    }
    setError('')
    setStep(3)
  }

  const handleStep3 = () => {
  if (!newPassword || !confirmPassword) {
    setError('Please fill in all fields')
    return
  }
  if (newPassword !== confirmPassword) {
    setError('Passwords do not match')
    return
  }
  resetPassword(email, newPassword)
  setError('')
  navigate('/login')
}

  const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '8px',
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.background,
    color: colors.text,
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    marginBottom: '16px',
  }

  const labelStyle = {
    display: 'block',
    color: colors.text,
    marginBottom: '6px',
    fontSize: '14px',
    fontWeight: 'bold',
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.background,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
    }}>
      <div style={{
        backgroundColor: colors.card,
        padding: '50px 40px',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      }}>

        {/* Steps Indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{
              width: '35px',
              height: '35px',
              borderRadius: '50%',
              backgroundColor: step >= s ? colors.primary : colors.border,
              color: colors.white,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '14px',
            }}>
              {s}
            </div>
          ))}
        </div>

        {/* Step 1 - Enter Email */}
        {step === 1 && (
          <>
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <div style={{ fontSize: '35px' }}>📧</div>
              <h2 style={{ color: colors.primary, marginTop: '10px' }}>Forgot Password</h2>
              <p style={{ color: colors.secondaryText, fontSize: '13px' }}>
                Enter your email and we'll send you an OTP
              </p>
            </div>

            <label style={labelStyle}>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={inputStyle}
            />

            {error && (
              <p style={{ color: 'red', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>
                {error}
              </p>
            )}

            <button onClick={handleStep1} style={{
              width: '100%',
              padding: '13px',
              backgroundColor: colors.primary,
              color: colors.white,
              border: 'none',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}>
              Send OTP
            </button>
          </>
        )}

        {/* Step 2 - Enter OTP */}
        {step === 2 && (
          <>
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <div style={{ fontSize: '35px' }}>🔢</div>
              <h2 style={{ color: colors.primary, marginTop: '10px' }}>Enter OTP</h2>
              <p style={{ color: colors.secondaryText, fontSize: '13px' }}>
                OTP sent to <strong>{email}</strong>
              </p>
              <p style={{
                backgroundColor: colors.background,
                padding: '8px',
                borderRadius: '6px',
                fontSize: '12px',
                color: colors.secondaryText,
                marginTop: '8px',
              }}>
                💡 Demo OTP: <strong>{foundUser?.otp}</strong>
              </p>
            </div>

            <label style={labelStyle}>OTP Code</label>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              style={inputStyle}
            />

            {error && (
              <p style={{ color: 'red', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>
                {error}
              </p>
            )}

            <button onClick={handleStep2} style={{
              width: '100%',
              padding: '13px',
              backgroundColor: colors.primary,
              color: colors.white,
              border: 'none',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '15px',
            }}>
              Verify OTP
            </button>

            <p style={{ textAlign: 'center' }}>
              <span
                onClick={() => { setStep(1); setError('') }}
                style={{ color: colors.secondaryText, fontSize: '13px', cursor: 'pointer' }}
              >
                ← Back
              </span>
            </p>
          </>
        )}

        {/* Step 3 - New Password */}
        {step === 3 && (
          <>
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <div style={{ fontSize: '35px' }}>🔒</div>
              <h2 style={{ color: colors.primary, marginTop: '10px' }}>New Password</h2>
              <p style={{ color: colors.secondaryText, fontSize: '13px' }}>
                Enter your new password
              </p>
            </div>

            <label style={labelStyle}>New Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              style={inputStyle}
            />

            <label style={labelStyle}>Confirm New Password</label>
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              style={inputStyle}
            />

            {error && (
              <p style={{ color: 'red', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>
                {error}
              </p>
            )}

            <button onClick={handleStep3} style={{
              width: '100%',
              padding: '13px',
              backgroundColor: colors.primary,
              color: colors.white,
              border: 'none',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}>
              Reset Password
            </button>
          </>
        )}

        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          <span
            onClick={() => navigate('/login')}
            style={{ color: colors.secondaryText, fontSize: '13px', cursor: 'pointer' }}
          >
            ← Back to Login
          </span>
        </p>

      </div>
    </div>
  )
}

export default ForgotPasswordPage
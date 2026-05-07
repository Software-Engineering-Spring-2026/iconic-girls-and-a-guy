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
    if (!email) { setError('Please enter your email'); return }
    const user = findUser(email)
    if (!user) { setError('No account found with this email'); return }
    setFoundUser(user)
    setError('')
    setStep(2)
  }

  const handleStep2 = () => {
    if (!otp) { setError('Please enter the OTP'); return }
    if (otp !== foundUser.otp) { setError('Incorrect OTP, please try again'); return }
    setError('')
    setStep(3)
  }

  const handleStep3 = () => {
    if (!newPassword || !confirmPassword) { setError('Please fill in all fields'); return }
    if (newPassword !== confirmPassword) { setError('Passwords do not match'); return }
    resetPassword(email, newPassword)
    setError('')
    navigate('/login')
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '8px',
    border: '1px solid ' + colors.border,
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

      {/* Content */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 57px)',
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
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginBottom: '35px' }}>
            {[1, 2, 3].map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: step >= s ? colors.primary : colors.border,
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '13px',
                }}>
                  {step > s ? '✓' : s}
                </div>
                {i < 2 && (
                  <div style={{
                    width: '40px',
                    height: '2px',
                    backgroundColor: step > s ? colors.primary : colors.border,
                  }} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <>
              <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                <h2 style={{ color: colors.primary, margin: '0 0 8px 0', fontSize: '22px' }}>Forgot Password</h2>
                <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
                  Enter your email and we'll send you a verification code
                </p>
              </div>

              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleStep1()}
                style={inputStyle}
              />

              {error && <p style={{ color: '#C62828', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>{error}</p>}

              <button onClick={handleStep1} style={{
                width: '100%', padding: '13px', backgroundColor: colors.primary,
                color: 'white', border: 'none', borderRadius: '8px',
                fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px',
              }}>
                Send Verification Code
              </button>

              <p style={{ textAlign: 'center', margin: 0 }}>
                <span onClick={() => navigate('/login')} style={{ color: colors.secondaryText, fontSize: '13px', cursor: 'pointer' }}>
                  ← Back to Login
                </span>
              </p>
            </>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <>
              <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                <h2 style={{ color: colors.primary, margin: '0 0 8px 0', fontSize: '22px' }}>Enter Verification Code</h2>
                <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
                  Code sent to <strong>{email}</strong>
                </p>
              </div>

              <div style={{ backgroundColor: colors.background, borderRadius: '8px', padding: '12px 15px', marginBottom: '20px', border: '1px solid ' + colors.border }}>
                <p style={{ color: colors.secondaryText, fontSize: '12px', margin: 0 }}>
                  Demo verification code: <strong style={{ color: colors.primary }}>{foundUser?.otp}</strong>
                </p>
              </div>

              <label style={labelStyle}>Verification Code</label>
              <input
                type="text"
                placeholder="Enter 6-digit code"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleStep2()}
                style={inputStyle}
              />

              {error && <p style={{ color: '#C62828', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>{error}</p>}

              <button onClick={handleStep2} style={{
                width: '100%', padding: '13px', backgroundColor: colors.primary,
                color: 'white', border: 'none', borderRadius: '8px',
                fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px',
              }}>
                Verify Code
              </button>

              <p style={{ textAlign: 'center', margin: 0 }}>
                <span onClick={() => { setStep(1); setError('') }} style={{ color: colors.secondaryText, fontSize: '13px', cursor: 'pointer' }}>
                  ← Back
                </span>
              </p>
            </>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <>
              <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                <h2 style={{ color: colors.primary, margin: '0 0 8px 0', fontSize: '22px' }}>Set New Password</h2>
                <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
                  Choose a strong password for your account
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
                placeholder="Repeat your new password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleStep3()}
                style={inputStyle}
              />

              {error && <p style={{ color: '#C62828', fontSize: '13px', marginBottom: '15px', textAlign: 'center' }}>{error}</p>}

              <button onClick={handleStep3} style={{
                width: '100%', padding: '13px', backgroundColor: colors.primary,
                color: 'white', border: 'none', borderRadius: '8px',
                fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px',
              }}>
                Reset Password
              </button>

              <p style={{ textAlign: 'center', margin: 0 }}>
                <span onClick={() => { setStep(2); setError('') }} style={{ color: colors.secondaryText, fontSize: '13px', cursor: 'pointer' }}>
                  ← Back
                </span>
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordPage
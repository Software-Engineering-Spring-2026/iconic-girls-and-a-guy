import { useNavigate } from 'react-router-dom'
import colors from '../../colors'

function RegisterPage() {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.background,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
    }}>

      <h1 style={{ color: colors.primary, fontSize: '28px', marginBottom: '10px' }}>
        Create an Account
      </h1>
      <p style={{ color: colors.secondaryText, marginBottom: '40px', fontSize: '15px' }}>
        Who are you? Choose your role to get started.
      </p>

      <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap', justifyContent: 'center' }}>

        {/* Student Card */}
        <div
          onClick={() => navigate('/register/student')}
          style={{
            backgroundColor: colors.card,
            border: `2px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '40px 30px',
            width: '200px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = colors.accent}
          onMouseLeave={e => e.currentTarget.style.borderColor = colors.border}
        >
          <div style={{ fontSize: '40px', marginBottom: '15px' }}>🎓</div>
          <h3 style={{ color: colors.primary, marginBottom: '8px' }}>Student</h3>
          <p style={{ color: colors.secondaryText, fontSize: '13px' }}>
            Showcase your projects and find internships
          </p>
        </div>

        {/* Instructor Card */}
        <div
          onClick={() => navigate('/register/instructor')}
          style={{
            backgroundColor: colors.card,
            border: `2px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '40px 30px',
            width: '200px',
            textAlign: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = colors.accent}
          onMouseLeave={e => e.currentTarget.style.borderColor = colors.border}
        >
          <div style={{ fontSize: '40px', marginBottom: '15px' }}>👨‍🏫</div>
          <h3 style={{ color: colors.primary, marginBottom: '8px' }}>Instructor</h3>
          <p style={{ color: colors.secondaryText, fontSize: '13px' }}>
            Review student projects and give feedback
          </p>
        </div>

        {/* Employer Card */}
        <div
          onClick={() => navigate('/register/employer')}
          style={{
            backgroundColor: colors.card,
            border: `2px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '40px 30px',
            width: '200px',
            textAlign: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = colors.accent}
          onMouseLeave={e => e.currentTarget.style.borderColor = colors.border}
        >
          <div style={{ fontSize: '40px', marginBottom: '15px' }}>🏢</div>
          <h3 style={{ color: colors.primary, marginBottom: '8px' }}>Employer</h3>
          <p style={{ color: colors.secondaryText, fontSize: '13px' }}>
            Find talented students for your company
          </p>
        </div>

      </div>

      <p style={{ marginTop: '35px', color: colors.secondaryText, fontSize: '14px' }}>
        Already have an account?{' '}
        <span
          onClick={() => navigate('/login')}
          style={{ color: colors.accent, fontWeight: 'bold', cursor: 'pointer' }}
        >
          Login
        </span>
      </p>

    </div>
  )
}

export default RegisterPage
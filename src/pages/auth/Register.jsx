import { useNavigate } from 'react-router-dom'
import colors from '../../colors'

function RegisterPage() {
  const navigate = useNavigate()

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
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 57px)',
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
              border: '2px solid ' + colors.border,
              borderRadius: '12px',
              padding: '40px 30px',
              width: '200px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = colors.accent; e.currentTarget.style.transform = 'translateY(-3px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = colors.border; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>🎓</div>
            <h3 style={{ color: colors.primary, marginBottom: '8px', fontSize: '16px' }}>Student</h3>
            <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
              Showcase your projects and find internships
            </p>
          </div>

          {/* Instructor Card */}
          <div
            onClick={() => navigate('/register/instructor')}
            style={{
              backgroundColor: colors.card,
              border: '2px solid ' + colors.border,
              borderRadius: '12px',
              padding: '40px 30px',
              width: '200px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = colors.accent; e.currentTarget.style.transform = 'translateY(-3px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = colors.border; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>👨‍🏫</div>
            <h3 style={{ color: colors.primary, marginBottom: '8px', fontSize: '16px' }}>Instructor</h3>
            <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
              Review student projects and give feedback
            </p>
          </div>

          {/* Employer Card */}
          <div
            onClick={() => navigate('/register/employer')}
            style={{
              backgroundColor: colors.card,
              border: '2px solid ' + colors.border,
              borderRadius: '12px',
              padding: '40px 30px',
              width: '200px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = colors.accent; e.currentTarget.style.transform = 'translateY(-3px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = colors.border; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>🏢</div>
            <h3 style={{ color: colors.primary, marginBottom: '8px', fontSize: '16px' }}>Employer</h3>
            <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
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
    </div>
  )
}

export default RegisterPage
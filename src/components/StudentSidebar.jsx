import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import colors from '../colors'

function StudentSidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser, logout } = useAuth()

  const menuItems = [
    { label: 'Home', path: '/student/dashboard' },
    { label: 'My Portfolio', path: '/student/portfolio' },
    { label: 'My Projects', path: '/student/projects' },
    { label: 'Tasks', path: '/student/tasks' },
    { label: 'Messages', path: '/student/messages' },
    { label: 'Notifications', path: '/student/notifications' },
    { label: 'Favorites', path: '/student/favorites' },
    { label: 'Internships', path: '/student/internships' },
    { label: 'Statistics', path: '/student/statistics' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const profilePhoto = localStorage.getItem('student_photo_' + currentUser?.email)

  if (!isOpen) return null

  return (
    <div style={{
      width: '240px',
      minHeight: '100vh',
      backgroundColor: colors.primary,
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 100,
    }}>

      {/* Top bar with logo and close button */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 20px 20px 25px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}>
        <h2 style={{ color: colors.accent, margin: 0, fontSize: '22px', fontWeight: 'bold' }}>
          GUCHub
        </h2>
        <button
          onClick={() => setIsOpen(false)}
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.6)',
            cursor: 'pointer',
            fontSize: '20px',
            padding: '4px 8px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          ✕
        </button>
      </div>

      {/* User Info */}
      <div style={{
        padding: '15px 25px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          overflow: 'hidden',
          flexShrink: 0,
        }}>
          {profilePhoto ? (
            <img
              src={profilePhoto}
              alt="Profile"
              style={{ width: '40px', height: '40px', objectFit: 'cover' }}
            />
          ) : (
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: colors.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              fontWeight: 'bold',
              color: 'white',
            }}>
              {currentUser?.firstName?.[0] || 'S'}
            </div>
          )}
        </div>
        <div>
          <p style={{ color: 'white', margin: 0, fontSize: '14px', fontWeight: 'bold' }}>
            {currentUser?.firstName} {currentUser?.lastName}
          </p>
          <p style={{ color: 'rgba(255,255,255,0.5)', margin: 0, fontSize: '11px' }}>
            Student
          </p>
        </div>
      </div>

      {/* Menu Items */}
      <div style={{ flex: 1, padding: '10px 0', overflowY: 'auto' }}>
        {menuItems.map((item, i) => {
          const isActive = location.pathname === item.path
          return (
            <div
              key={i}
              onClick={() => navigate(item.path)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 25px',
                cursor: 'pointer',
                backgroundColor: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                borderLeft: isActive ? '3px solid ' + colors.accent : '3px solid transparent',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'
              }}
              onMouseLeave={e => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <span style={{
                color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
                fontSize: '14px',
                fontWeight: isActive ? 'bold' : 'normal',
              }}>
                {item.label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Logout */}
      <div
        onClick={handleLogout}
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '15px 25px',
          cursor: 'pointer',
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>Logout</span>
      </div>

    </div>
  )
}

export default StudentSidebar
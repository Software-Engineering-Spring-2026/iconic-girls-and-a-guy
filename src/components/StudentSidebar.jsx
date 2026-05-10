import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import colors from '../colors'

function StudentSidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser, logout, getUserNotifications, getUserInvitations } = useAuth()

  const notifications = getUserNotifications(currentUser?.id)
  const invitations = getUserInvitations(currentUser?.id)
  const unreadNotifs = notifications.filter(n => !n.read).length
  const pendingInvitations = invitations.filter(i => i.status === 'pending').length

const menuItems = [
  { label: 'Home', path: '/student/dashboard' },
  { label: 'My Portfolio', path: '/student/portfolio' },
  { label: 'My Projects', path: '/student/projects' },
  { label: 'Search', path: '/student/search' },
  { label: 'Internships', path: '/student/internships' },
  { label: 'Favorites', path: '/student/favorites' },
  { label: 'Recommended', path: '/student/recommended' },
  { label: 'Invitations', path: '/student/invitations', badge: pendingInvitations },
  { label: 'Notifications', path: '/student/notifications', badge: unreadNotifs },
  { label: 'Messages', path: '/messages' },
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

      {/* Logo + Close */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 20px 20px 25px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}>
        <h2 style={{ color: colors.accent, margin: 0, fontSize: '22px', fontWeight: 'bold' }}>GUCHub</h2>
        <button
          onClick={() => setIsOpen(false)}
          style={{ backgroundColor: 'transparent', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '18px', padding: '4px 8px', borderRadius: '6px' }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          ✕
        </button>
      </div>

      {/* User Info */}
      <div
        onClick={() => navigate('/student/portfolio')}
        style={{ padding: '18px 25px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        <div style={{ width: '42px', height: '42px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid ' + colors.accent }}>
          {profilePhoto ? (
            <img src={profilePhoto} alt="Profile" style={{ width: '42px', height: '42px', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '42px', height: '42px', backgroundColor: colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 'bold', color: 'white' }}>
              {currentUser?.firstName?.[0]}{currentUser?.lastName?.[0]}
            </div>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ color: 'white', margin: 0, fontSize: '14px', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {currentUser?.firstName} {currentUser?.lastName}
          </p>
          <p style={{ color: 'rgba(255,255,255,0.5)', margin: 0, fontSize: '11px' }}>Student</p>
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
                justifyContent: 'space-between',
                padding: '12px 25px',
                cursor: 'pointer',
                backgroundColor: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                borderLeft: isActive ? '3px solid ' + colors.accent : '3px solid transparent',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)' }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              <span style={{ color: isActive ? 'white' : 'rgba(255,255,255,0.75)', fontSize: '14px', fontWeight: isActive ? 'bold' : 'normal' }}>
                {item.label}
              </span>
              {item.badge > 0 && (
                <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', borderRadius: '12px', padding: '1px 8px', fontSize: '11px', fontWeight: 'bold' }}>
                  {item.badge}
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Logout */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div
          onClick={handleLogout}
          style={{ padding: '15px 25px', cursor: 'pointer' }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>Logout</span>
        </div>
      </div>

    </div>
  )
}

export default StudentSidebar
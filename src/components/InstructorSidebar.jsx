import colors from '../colors'

const menuItems = [
  { key: 'home', label: 'Home' },
  { key: 'profile', label: 'My Profile' },
  { key: 'search', label: 'Search' },
  { key: 'courses', label: 'Courses' },
  { key: 'student-projects', label: 'Student Projects' },
  { key: 'recommended', label: 'Recommended' },
  { key: 'messages', label: 'Messages' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'invitations', label: 'Invitations' },
]

function InstructorSidebar({
  isOpen,
  setIsOpen,
  activeTab,
  setActiveTab,
  profileImage,
  onEditPhoto,
  instructorName,
  instructorInitials,
  unreadNotifications,
  pendingInvitations,
  notificationsEnabled,
  onLogout,
}) {
  if (!isOpen) return null

  return (
    <div style={sidebarStyle}>
      {/* Logo + Close */}
      <div style={logoBlock}>
        <h2 style={logoText}>GUCHub</h2>
        <button
          onClick={() => setIsOpen(false)}
          style={closeBtn}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          ✕
        </button>
      </div>

      {/* User Info */}
      <div
        onClick={() => setActiveTab('profile')}
        style={profileBlock}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={avatarWrapper}>
            {profileImage ? (
              <img src={profileImage} alt="Instructor" style={{ width: '42px', height: '42px', objectFit: 'cover' }} />
            ) : (
              <div style={avatarFallback}>{instructorInitials}</div>
            )}
          </div>
          <button
            onClick={e => { e.stopPropagation(); onEditPhoto() }}
            style={photoEditBtn}
          >
            ✎
          </button>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={nameStyle}>{instructorName}</p>
          <p style={roleStyle}>Instructor</p>
        </div>
      </div>

      {/* Menu Items */}
      <div style={navStyle}>
        {menuItems.map(item => {
          const isActive = activeTab === item.key
          return (
            <div
              key={item.key}
              onClick={() => setActiveTab(item.key)}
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
              {item.key === 'notifications' && notificationsEnabled && unreadNotifications > 0 && (
                <span style={badgeStyle}>{unreadNotifications}</span>
              )}
              {item.key === 'invitations' && pendingInvitations > 0 && (
                <span style={badgeStyle}>{pendingInvitations}</span>
              )}
            </div>
          )
        })}
      </div>

      {/* Logout */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div
          onClick={onLogout}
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

const sidebarStyle = {
  width: '240px',
  minHeight: '100vh',
  backgroundColor: colors.primary,
  display: 'flex',
  flexDirection: 'column',
  position: 'fixed',
  left: 0,
  top: 0,
  zIndex: 100,
}

const logoBlock = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px 20px 20px 25px',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
}

const logoText = {
  color: colors.accent,
  margin: 0,
  fontSize: '22px',
  fontWeight: 'bold',
}

const closeBtn = {
  backgroundColor: 'transparent',
  border: 'none',
  color: 'rgba(255,255,255,0.6)',
  cursor: 'pointer',
  fontSize: '18px',
  padding: '4px 8px',
  borderRadius: '6px',
}

const profileBlock = {
  padding: '18px 25px',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  cursor: 'pointer',
}

const avatarWrapper = {
  width: '42px',
  height: '42px',
  borderRadius: '50%',
  overflow: 'hidden',
  border: '2px solid ' + colors.accent,
}

const avatarFallback = {
  width: '42px',
  height: '42px',
  backgroundColor: colors.accent,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '16px',
  fontWeight: 'bold',
  color: 'white',
}

const photoEditBtn = {
  position: 'absolute',
  right: '-2px',
  bottom: '2px',
  width: '18px',
  height: '18px',
  borderRadius: '50%',
  backgroundColor: 'white',
  color: colors.primary,
  border: '1px solid ' + colors.accent,
  cursor: 'pointer',
  fontSize: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
}

const nameStyle = {
  color: 'white',
  margin: 0,
  fontSize: '14px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}

const roleStyle = {
  color: 'rgba(255,255,255,0.5)',
  margin: 0,
  fontSize: '11px',
}

const navStyle = {
  flex: 1,
  padding: '10px 0',
  overflowY: 'auto',
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
}

const badgeStyle = {
  backgroundColor: 'rgba(255,255,255,0.2)',
  color: 'white',
  borderRadius: '12px',
  padding: '1px 8px',
  fontSize: '11px',
  fontWeight: 'bold',
}

export default InstructorSidebar

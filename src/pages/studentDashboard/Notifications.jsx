import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'

function NotificationsPage() {
  const navigate = useNavigate()
  const { currentUser, getUserNotifications, markNotificationRead, markAllNotificationsRead, markAllNotificationsUnread } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [filter, setFilter] = useState('all')

  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem('notifications_enabled_' + (currentUser?.id || 'default'))
    return saved === null ? true : saved === 'true'
  })

  const toggleNotifications = () => {
    const newVal = !notificationsEnabled
    setNotificationsEnabled(newVal)
    localStorage.setItem('notifications_enabled_' + (currentUser?.id || 'default'), String(newVal))
  }

  const allNotifications = getUserNotifications(currentUser?.id)

  const filteredNotifications = allNotifications.filter(n => {
    if (filter === 'unread') return !n.read
    if (filter === 'invitations') return n.type === 'invitation'
    if (filter === 'feedback') return n.type === 'feedback'
    if (filter === 'flags') return n.type === 'flag'
    if (filter === 'messages') return n.type === 'message'
    return true
  })

  const unreadCount = allNotifications.filter(n => !n.read).length
  const readCount = allNotifications.filter(n => n.read).length

  const handleMarkAllUnread = () => {
    if (typeof markAllNotificationsUnread === 'function') {
      markAllNotificationsUnread()
      return
    }

    const storedNotifications = JSON.parse(localStorage.getItem('guchub_notifications') || '[]')
    const updatedNotifications = storedNotifications.map(notification =>
      notification.userId === currentUser?.id
        ? { ...notification, read: false }
        : notification
    )

    localStorage.setItem('guchub_notifications', JSON.stringify(updatedNotifications))
    window.location.reload()
  }

  const handleNotificationClick = (notif) => {
    if (!notificationsEnabled) return
    markNotificationRead(notif.id)
    if (notif.type === 'invitation') {
      navigate('/student/invitations')
    } else if (notif.type === 'feedback' && notif.projectId) {
      navigate('/student/project/' + notif.projectId)
    } else if (notif.type === 'flag' && notif.projectId) {
      navigate('/student/projects')
    } else if (notif.type === 'rating' && notif.projectId) {
      navigate('/student/project/' + notif.projectId)
    } else if (notif.type === 'internship') {
      navigate('/student/internships')
    } else {
      navigate('/student/dashboard')
    }
  }

  const getTypeLabel = (type) => {
    if (type === 'invitation') return { label: 'Invitation', bg: '#E3F2FD', color: '#1565C0' }
    if (type === 'feedback') return { label: 'Feedback', bg: '#E8F5E9', color: '#2C7A4B' }
    if (type === 'flag') return { label: 'Flagged', bg: '#FFEBEE', color: '#C62828' }
    if (type === 'rating') return { label: 'Rating', bg: '#FFF8E1', color: '#F57F17' }
    if (type === 'internship') return { label: 'Internship', bg: '#FFF3E0', color: '#E65100' }
    if (type === 'message') return { label: 'Message', bg: '#EDE7F6', color: '#4527A0' }
    return { label: 'General', bg: colors.background, color: colors.secondaryText }
  }

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>

      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div style={{ marginLeft: sidebarOpen ? '240px' : '0px', flex: 1, padding: '30px 40px', transition: 'margin-left 0.3s' }}>

        {!sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px', backgroundColor: colors.primary, padding: '12px 20px', borderRadius: '10px' }}>
            <button onClick={() => setSidebarOpen(true)} style={{ backgroundColor: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px', padding: '0' }}>☰</button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h1 style={{ color: colors.primary, fontSize: '26px', margin: 0 }}>
              Notifications
            </h1>

          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={markAllNotificationsRead}
              disabled={!notificationsEnabled || unreadCount === 0}
              style={actionButtonStyle(!notificationsEnabled || unreadCount === 0)}
            >
              Mark all as read
            </button>

            <button
              onClick={handleMarkAllUnread}
              disabled={!notificationsEnabled || readCount === 0}
              style={actionButtonStyle(!notificationsEnabled || readCount === 0)}
            >
              Mark all as unread
            </button>

            {/* Toggle Switch */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: colors.card, padding: '8px 16px', borderRadius: '8px', border: '1px solid ' + colors.border }}>
              <span style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold' }}>Notifications</span>
              <div
                onClick={toggleNotifications}
                style={{
                  width: '44px',
                  height: '24px',
                  borderRadius: '12px',
                  backgroundColor: notificationsEnabled ? colors.accent : '#D0C8BF',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'background-color 0.25s',
                  flexShrink: 0,
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '3px',
                  left: notificationsEnabled ? '23px' : '3px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  transition: 'left 0.25s',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                }} />
              </div>
              <span style={{ color: notificationsEnabled ? colors.accent : colors.secondaryText, fontSize: '12px', fontWeight: 'bold', minWidth: '24px' }}>
                {notificationsEnabled ? 'ON' : 'OFF'}
              </span>
            </div>
          </div>
        </div>

        {/* Disabled Banner */}
        {!notificationsEnabled && (
          <div style={{
            backgroundColor: '#FFF3E0',
            border: '1px solid #FFE0B2',
            borderRadius: '10px',
            padding: '16px 20px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <span style={{ fontSize: '20px' }}>🔕</span>
            <div>
              <p style={{ color: '#E65100', fontWeight: 'bold', margin: '0 0 3px 0', fontSize: '14px' }}>
                Notifications are turned off
              </p>
              <p style={{ color: '#BF360C', margin: 0, fontSize: '13px' }}>
                You will not receive new notifications. Toggle the switch above to turn them back on.
              </p>
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {[
            { key: 'all', label: 'All' },
            { key: 'unread', label: 'Unread' },
            { key: 'invitations', label: 'Invitations' },
            { key: 'feedback', label: 'Feedback' },
            { key: 'flags', label: 'Flags' },
            { key: 'messages', label: 'Messages' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              style={{
                padding: '7px 16px',
                borderRadius: '20px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: filter === tab.key ? 'bold' : 'normal',
                backgroundColor: filter === tab.key ? colors.primary : colors.card,
                color: filter === tab.key ? 'white' : colors.secondaryText,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
          <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '50px', textAlign: 'center', color: colors.secondaryText }}>
            <p style={{ fontSize: '16px', margin: '0 0 8px 0' }}>No notifications found</p>
            <p style={{ fontSize: '13px', margin: 0 }}>You are all caught up!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredNotifications.map(notif => {
              const typeInfo = getTypeLabel(notif.type)
              return (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  style={{
                    backgroundColor: !notificationsEnabled ? colors.card : notif.read ? colors.card : '#FDFAF5',
                    borderRadius: '10px',
                    padding: '16px 20px',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                    borderLeft: !notificationsEnabled
                      ? '3px solid ' + colors.border
                      : notif.read ? '3px solid transparent' : '3px solid ' + colors.accent,
                    cursor: notificationsEnabled ? 'pointer' : 'default',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '15px',
                    opacity: notificationsEnabled ? 1 : 0.5,
                    transition: 'background-color 0.15s',
                  }}
                  onMouseEnter={e => { if (notificationsEnabled) e.currentTarget.style.backgroundColor = colors.background }}
                  onMouseLeave={e => { if (notificationsEnabled) e.currentTarget.style.backgroundColor = notif.read ? colors.card : '#FDFAF5' }}
                >
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', flex: 1 }}>
                    <div style={{ paddingTop: '4px', flexShrink: 0 }}>
                      {!notif.read && notificationsEnabled ? (
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: colors.accent }} />
                      ) : (
                        <div style={{ width: '8px', height: '8px' }} />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{
                        color: colors.text,
                        margin: '0 0 6px 0',
                        fontSize: '14px',
                        fontWeight: (!notificationsEnabled || notif.read) ? 'normal' : 'bold',
                      }}>
                        {notif.message}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ backgroundColor: typeInfo.bg, color: typeInfo.color, padding: '2px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                          {typeInfo.label}
                        </span>
                        <span style={{ color: colors.secondaryText, fontSize: '12px' }}>{notif.createdAt}</span>
                      </div>
                    </div>
                  </div>
                  {notificationsEnabled && (
                    <span style={{ color: colors.secondaryText, fontSize: '16px', flexShrink: 0 }}>›</span>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}


const actionButtonStyle = (disabled) => ({
  backgroundColor: colors.card,
  color: disabled ? colors.secondaryText : colors.primary,
  border: '1px solid ' + colors.border,
  padding: '9px 16px',
  borderRadius: '8px',
  cursor: disabled ? 'not-allowed' : 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  opacity: disabled ? 0.55 : 1,
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
})

export default NotificationsPage
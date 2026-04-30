import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../AuthContext'
import colors from '../colors'
import StudentSidebar from '../components/StudentSidebar'
import projects from '../data/projects'
import notifications from '../data/notifications'

function StudentDashboard() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const [notifs] = useState(notifications.filter(n => n.userId === 1))
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const myProjects = projects.filter(p => p.studentId === 1)
  const unreadCount = notifs.filter(n => !n.read).length

  const statsCards = [
    { label: 'Total Projects', value: myProjects.length, color: '#C17F3E' },
    { label: 'Public Projects', value: myProjects.filter(p => p.visibility === 'public').length, color: '#2C7A4B' },
    { label: 'Unread Notifications', value: unreadCount, color: '#C0392B' },
    { label: 'Collaborations', value: myProjects.filter(p => p.collaborators.length > 0).length, color: '#8E44AD' },
  ]

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>

      {/* Sidebar */}
      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div style={{
        marginLeft: sidebarOpen ? '240px' : '0px',
        flex: 1,
        padding: '30px 40px',
        transition: 'margin-left 0.3s',
      }}>

        {/* Top bar when sidebar is closed */}
        {!sidebarOpen && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            marginBottom: '25px',
            backgroundColor: colors.primary,
            padding: '12px 20px',
            borderRadius: '10px',
          }}>
            <button
              onClick={() => setSidebarOpen(true)}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontSize: '20px',
                padding: '0',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              ☰
            </button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        {/* Header */}
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ color: colors.primary, fontSize: '26px', margin: 0 }}>
            Welcome back, {currentUser?.firstName || 'Ahmed'} 👋
          </h1>
          <p style={{ color: colors.secondaryText, margin: '5px 0 0 0', fontSize: '14px' }}>
            Here's what's happening with your projects
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
          {statsCards.map((card, i) => (
            <div key={i} style={{
              backgroundColor: colors.card,
              borderRadius: '12px',
              padding: '20px 25px',
              flex: '1',
              minWidth: '150px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              borderLeft: `4px solid ${card.color}`,
            }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: colors.primary }}>{card.value}</div>
              <div style={{ fontSize: '13px', color: colors.secondaryText }}>{card.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ color: colors.primary, fontSize: '18px', marginBottom: '15px' }}>Quick Actions</h2>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            {[
              { label: 'Create New Project', path: '/student/create-project', bg: colors.primary },
              { label: 'View My Portfolio', path: '/student/portfolio', bg: colors.accent },
              { label: 'Browse Internships', path: '/student/internships', bg: '#2C7A4B' },
              { label: 'Search Projects', path: '/search-projects', bg: '#8E44AD' },
            ].map((btn, i) => (
              <button
                key={i}
                onClick={() => navigate(btn.path)}
                style={{
                  backgroundColor: btn.bg,
                  color: 'white',
                  border: 'none',
                  padding: '12px 20px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap' }}>

          {/* Recent Projects */}
          <div style={{ flex: 2, minWidth: '300px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h2 style={{ color: colors.primary, fontSize: '18px', margin: 0 }}>My Recent Projects</h2>
              <span
                onClick={() => navigate('/student/projects')}
                style={{ color: colors.accent, fontSize: '13px', cursor: 'pointer' }}
              >
                View All →
              </span>
            </div>
            {myProjects.slice(0, 3).map(project => (
              <div
                key={project.id}
                onClick={() => navigate(`/student/project/${project.id}`)}
                style={{
                  backgroundColor: colors.card,
                  borderRadius: '10px',
                  padding: '15px 20px',
                  marginBottom: '12px',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h3 style={{ color: colors.primary, margin: '0 0 5px 0', fontSize: '15px' }}>{project.title}</h3>
                  <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>{project.course}</p>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
                    {project.programmingLanguages.map((lang, i) => (
                      <span key={i} style={{
                        backgroundColor: colors.background,
                        color: colors.accent,
                        padding: '2px 8px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        border: `1px solid ${colors.border}`,
                      }}>
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
                <span style={{
                  backgroundColor: project.visibility === 'public' ? '#E8F5E9' : '#FFF3E0',
                  color: project.visibility === 'public' ? '#2C7A4B' : '#E65100',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}>
                  {project.visibility === 'public' ? 'Public' : 'Private'}
                </span>
              </div>
            ))}
          </div>

          {/* Notifications */}
          <div style={{ flex: 1, minWidth: '250px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h2 style={{ color: colors.primary, fontSize: '18px', margin: 0 }}>
                Notifications{' '}
                {unreadCount > 0 && (
                  <span style={{
                    backgroundColor: 'red',
                    color: 'white',
                    borderRadius: '50%',
                    padding: '2px 7px',
                    fontSize: '12px',
                    marginLeft: '5px',
                  }}>
                    {unreadCount}
                  </span>
                )}
              </h2>
              <span
                onClick={() => navigate('/student/notifications')}
                style={{ color: colors.accent, fontSize: '13px', cursor: 'pointer' }}
              >
                View All →
              </span>
            </div>
            {notifs.slice(0, 4).map(notif => (
              <div key={notif.id} style={{
                backgroundColor: notif.read ? colors.card : '#FFF8F0',
                borderRadius: '10px',
                padding: '12px 15px',
                marginBottom: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                borderLeft: notif.read ? 'none' : `3px solid ${colors.accent}`,
              }}>
                <p style={{ color: colors.text, margin: '0 0 5px 0', fontSize: '13px' }}>{notif.message}</p>
                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>{notif.createdAt}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
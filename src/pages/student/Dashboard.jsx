import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { useProjects } from '../../ProjectContext'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'

function StudentDashboard() {
  const navigate = useNavigate()
  const { currentUser, getUserNotifications, getUserInvitations } = useAuth()
  const { projects } = useProjects()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const photoStorageKey = 'student_photo_' + (currentUser?.email || 'default')
  const profilePicture = localStorage.getItem(photoStorageKey)

  const myProjects = projects.filter(p =>
    p.studentId === currentUser?.id ||
    p.collaborators.some(c => c.email === currentUser?.email && c.status === 'accepted')
  )
  const myOwnedProjects = projects.filter(p => p.studentId === currentUser?.id)
  const notifications = getUserNotifications(currentUser?.id)
  const invitations = getUserInvitations(currentUser?.id)
  const unreadNotifs = notifications.filter(n => !n.read).length
  const pendingInvitations = invitations.filter(i => i.status === 'pending').length
  const recentProjects = myProjects.slice(0, 3)
  const recentNotifs = notifications.slice(0, 4)

  const completedTasks = myOwnedProjects.reduce((sum, p) => sum + p.tasks.filter(t => t.status === 'completed').length, 0)
  const totalTasks = myOwnedProjects.reduce((sum, p) => sum + p.tasks.length, 0)
  const flaggedProjects = myOwnedProjects.filter(p => p.flagged).length

  const getNotifTypeLabel = (type) => {
    if (type === 'invitation') return { label: 'Invitation', color: '#1565C0' }
    if (type === 'feedback') return { label: 'Feedback', color: '#2C7A4B' }
    if (type === 'flag') return { label: 'Flagged', color: '#C62828' }
    if (type === 'rating') return { label: 'Rating', color: '#F57F17' }
    if (type === 'internship') return { label: 'Internship', color: '#E65100' }
    return { label: 'General', color: colors.secondaryText }
  }

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  const stats = [
    { label: 'Total Projects', value: myProjects.length, sub: myOwnedProjects.length + ' owned', color: colors.accent, onClick: () => navigate('/student/projects') },
    { label: 'Tasks Done', value: completedTasks + '/' + totalTasks, sub: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) + '% completion' : 'No tasks yet', color: '#2C7A4B', onClick: () => navigate('/student/projects') },
    { label: 'Notifications', value: unreadNotifs, sub: unreadNotifs > 0 ? 'unread notifications' : 'all caught up!', color: unreadNotifs > 0 ? '#C62828' : '#2C7A4B', onClick: () => navigate('/student/notifications') },
    { label: 'Invitations', value: pendingInvitations, sub: 'pending invitations', color: pendingInvitations > 0 ? '#1565C0' : '#2C7A4B', onClick: () => navigate('/student/invitations') },
  ]

  const quickActions = [
    { label: 'Create Project', color: colors.primary, path: '/student/create-project' },
    { label: 'My Portfolio', color: '#4527A0', path: '/student/portfolio' },
    { label: 'My Projects', color: '#2C7A4B', path: '/student/projects' },
    { label: 'Invitations', color: '#1565C0', path: '/student/invitations' },
    { label: 'Statistics', color: '#6A1B9A', path: '/student/statistics' },
  ]

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>
      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div style={{ marginLeft: sidebarOpen ? '240px' : '0px', flex: 1, transition: 'margin-left 0.3s' }}>

        {!sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', backgroundColor: colors.primary, padding: '12px 20px' }}>
            <button onClick={() => setSidebarOpen(true)} style={{ backgroundColor: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px', padding: '0' }}>☰</button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        {/* Hero Banner */}
        <div style={{
          background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
          padding: '40px 50px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {profilePicture ? (
              <img src={profilePicture} alt="Profile" style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', border: '3px solid ' + colors.accent }} />
            ) : (
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', backgroundColor: colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', fontWeight: 'bold', color: 'white', border: '3px solid rgba(255,255,255,0.3)' }}>
                {currentUser?.firstName?.[0]}{currentUser?.lastName?.[0]}
              </div>
            )}
            <div>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0 0 4px 0', fontSize: '14px' }}>{greeting},</p>
              <h1 style={{ color: 'white', margin: '0 0 4px 0', fontSize: '26px', fontWeight: 'bold' }}>
                {currentUser?.firstName} {currentUser?.lastName}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.6)', margin: 0, fontSize: '13px' }}>
                {currentUser?.major || 'GUC Student'} • {currentUser?.email}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/student/create-project')}
              style={{ backgroundColor: colors.accent, color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
            >
              + New Project
            </button>
            <button
              onClick={() => navigate('/student/portfolio')}
              style={{ backgroundColor: 'transparent', color: 'white', border: '1px solid rgba(255,255,255,0.4)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}
            >
              View Portfolio
            </button>
          </div>
        </div>

        <div style={{ padding: '30px 40px' }}>

          {/* Alert Banners */}
          {flaggedProjects > 0 && (
            <div style={{ backgroundColor: '#FFEBEE', border: '1px solid #FFCDD2', borderRadius: '10px', padding: '14px 20px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ color: '#C62828', margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                {flaggedProjects} of your project{flaggedProjects > 1 ? 's have' : ' has'} been flagged by an administrator
              </p>
              <button
                onClick={() => navigate('/student/projects')}
                style={{ backgroundColor: '#C62828', color: 'white', border: 'none', padding: '7px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
              >
                View Projects
              </button>
            </div>
          )}

          {pendingInvitations > 0 && (
            <div style={{ backgroundColor: '#E3F2FD', border: '1px solid #BBDEFB', borderRadius: '10px', padding: '14px 20px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ color: '#1565C0', margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                You have {pendingInvitations} pending project invitation{pendingInvitations > 1 ? 's' : ''}
              </p>
              <button
                onClick={() => navigate('/student/invitations')}
                style={{ backgroundColor: '#1565C0', color: 'white', border: 'none', padding: '7px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
              >
                View Invitations
              </button>
            </div>
          )}

          {/* Stats Row */}
          <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
            {stats.map((stat, i) => (
              <div
                key={i}
                onClick={stat.onClick}
                style={{
                  backgroundColor: colors.card,
                  borderRadius: '12px',
                  padding: '20px 25px',
                  flex: 1,
                  minWidth: '160px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  cursor: 'pointer',
                  borderTop: '3px solid ' + stat.color,
                  transition: 'transform 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
                  <span style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold' }}>{stat.value}</span>
                </div>
                <p style={{ color: colors.primary, margin: '0 0 3px 0', fontWeight: 'bold', fontSize: '14px' }}>{stat.label}</p>
                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Main Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' }}>

            {/* Recent Projects */}
            <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: colors.primary, fontSize: '16px', margin: 0 }}>Recent Projects</h2>
                <button
                  onClick={() => navigate('/student/projects')}
                  style={{ backgroundColor: 'transparent', color: colors.accent, border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                >
                  View All →
                </button>
              </div>

              {recentProjects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <p style={{ color: colors.secondaryText, fontSize: '14px', marginBottom: '15px' }}>No projects yet</p>
                  <button
                    onClick={() => navigate('/student/create-project')}
                    style={{ backgroundColor: colors.accent, color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                  >
                    Create First Project
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {recentProjects.map(project => {
                    const owner = project.studentId === currentUser?.id
                    const tasksDone = project.tasks.filter(t => t.status === 'completed').length
                    return (
                      <div
                        key={project.id}
                        onClick={() => navigate('/student/project/' + project.id)}
                        style={{
                          backgroundColor: colors.background,
                          borderRadius: '10px',
                          padding: '14px 16px',
                          cursor: 'pointer',
                          borderLeft: '3px solid ' + (project.flagged ? '#C62828' : colors.accent),
                          transition: 'opacity 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                          <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '14px' }}>{project.title}</p>
                          <div style={{ display: 'flex', gap: '5px', flexShrink: 0, marginLeft: '10px' }}>
                            <span style={{ backgroundColor: project.visibility === 'public' ? '#E8F5E9' : '#FFF3E0', color: project.visibility === 'public' ? '#2C7A4B' : '#E65100', padding: '1px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                              {project.visibility}
                            </span>
                            {!owner && (
                              <span style={{ backgroundColor: '#EDE7F6', color: '#4527A0', padding: '1px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                                Collab
                              </span>
                            )}
                            {project.flagged && (
                              <span style={{ backgroundColor: '#FFEBEE', color: '#C62828', padding: '1px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                                Flagged
                              </span>
                            )}
                          </div>
                        </div>
                        <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '12px' }}>{project.course}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ display: 'flex', gap: '12px' }}>
                            <span style={{ color: colors.secondaryText, fontSize: '12px' }}>{tasksDone}/{project.tasks.length} tasks done</span>
                            <span style={{ color: colors.secondaryText, fontSize: '12px' }}>{project.collaborators.filter(c => c.status === 'accepted').length} collaborators</span>
                          </div>
                          {project.rating > 0 && (
                            <span style={{ color: colors.accent, fontSize: '12px', fontWeight: 'bold' }}>{project.rating}/5</span>
                          )}
                        </div>
                        {project.tasks.length > 0 && (
                          <div style={{ backgroundColor: colors.border, borderRadius: '10px', height: '4px', marginTop: '8px', overflow: 'hidden' }}>
                            <div style={{ width: Math.round((tasksDone / project.tasks.length) * 100) + '%', height: '100%', backgroundColor: '#2C7A4B', borderRadius: '10px' }} />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Recent Notifications */}
            <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h2 style={{ color: colors.primary, fontSize: '16px', margin: 0 }}>Recent Notifications</h2>
                  {unreadNotifs > 0 && (
                    <span style={{ backgroundColor: colors.primary, color: 'white', borderRadius: '12px', padding: '1px 8px', fontSize: '12px', fontWeight: 'bold' }}>
                      {unreadNotifs}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => navigate('/student/notifications')}
                  style={{ backgroundColor: 'transparent', color: colors.accent, border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                >
                  View All →
                </button>
              </div>

              {recentNotifs.length === 0 ? (
                <p style={{ color: colors.secondaryText, textAlign: 'center', fontSize: '14px' }}>No notifications yet</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {recentNotifs.map(notif => {
                    const typeInfo = getNotifTypeLabel(notif.type)
                    return (
                      <div
                        key={notif.id}
                        onClick={() => navigate('/student/notifications')}
                        style={{
                          display: 'flex',
                          gap: '12px',
                          alignItems: 'flex-start',
                          backgroundColor: notif.read ? colors.background : '#FDFAF5',
                          borderRadius: '8px',
                          padding: '12px 14px',
                          cursor: 'pointer',
                          borderLeft: notif.read ? '3px solid transparent' : '3px solid ' + colors.accent,
                          transition: 'opacity 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                      >
                        <div style={{ paddingTop: '4px', flexShrink: 0 }}>
                          {!notif.read ? (
                            <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: colors.accent }} />
                          ) : (
                            <div style={{ width: '7px', height: '7px' }} />
                          )}
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ color: colors.text, margin: '0 0 5px 0', fontSize: '13px', fontWeight: notif.read ? 'normal' : 'bold' }}>
                            {notif.message}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: typeInfo.color, fontSize: '11px', fontWeight: 'bold' }}>
                              {typeInfo.label}
                            </span>
                            <span style={{ color: colors.secondaryText, fontSize: '11px' }}>{notif.createdAt}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

          </div>

          {/* Quick Actions */}
          <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <h2 style={{ color: colors.primary, fontSize: '16px', margin: '0 0 20px 0' }}>Quick Actions</h2>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {quickActions.map((action, i) => (
                <button
                  key={i}
                  onClick={() => navigate(action.path)}
                  style={{
                    backgroundColor: colors.background,
                    color: colors.text,
                    border: '1px solid ' + colors.border,
                    padding: '10px 20px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 'bold',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = action.color; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = action.color }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = colors.background; e.currentTarget.style.color = colors.text; e.currentTarget.style.borderColor = colors.border }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { useProjects } from '../../ProjectContext'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'

const EmptyInvitations = ({ filter, onBrowse }) => (
  <div style={{
    backgroundColor: colors.card,
    borderRadius: '12px',
    padding: '60px 40px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  }}>
    <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.5 }}>
      {filter === 'accepted' ? '✓' : filter === 'rejected' ? '✗' : '📬'}
    </div>
    <h3 style={{ color: colors.primary, margin: '0 0 8px 0', fontSize: '18px' }}>
      {filter === 'pending' ? 'No pending invitations'
        : filter === 'accepted' ? 'No accepted invitations yet'
        : filter === 'rejected' ? 'No rejected invitations'
        : 'No invitations yet'}
    </h3>
    <p style={{ color: colors.secondaryText, margin: '0 0 20px 0', fontSize: '14px', lineHeight: '1.6' }}>
      {filter === 'all' || filter === 'pending'
        ? 'When another student invites you to collaborate on a project, it will appear here.'
        : 'Invitations you\'ve responded to will appear here.'}
    </p>
    {(filter === 'all' || filter === 'pending') && (
      <button
        onClick={onBrowse}
        style={{
          backgroundColor: colors.primary,
          color: 'white',
          border: 'none',
          padding: '10px 24px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 'bold',
        }}
      >
        Browse Projects
      </button>
    )}
  </div>
)

function InvitationsPage() {
  const navigate = useNavigate()
  const { currentUser, getUserInvitations, acceptInvitation, rejectInvitation } = useAuth()
  const { updateProject, getProjectById } = useProjects()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [filter, setFilter] = useState('all')

  const allInvitations = getUserInvitations(currentUser?.id)

  const filteredInvitations = allInvitations.filter(inv => {
    if (filter === 'pending') return inv.status === 'pending'
    if (filter === 'accepted') return inv.status === 'accepted'
    if (filter === 'rejected') return inv.status === 'rejected'
    return true
  })

  const pendingCount = allInvitations.filter(inv => inv.status === 'pending').length

  const handleAccept = (inv) => {
    acceptInvitation(inv.id)
    const project = getProjectById(inv.projectId)
    if (project) {
      const updatedCollaborators = project.collaborators.map(c =>
        c.email === currentUser?.email ? { ...c, status: 'accepted' } : c
      )
      updateProject(inv.projectId, { collaborators: updatedCollaborators })
    }
  }

  const handleReject = (inv) => {
    rejectInvitation(inv.id)
    const project = getProjectById(inv.projectId)
    if (project) {
      const updatedCollaborators = project.collaborators.map(c =>
        c.email === currentUser?.email ? { ...c, status: 'rejected' } : c
      )
      updateProject(inv.projectId, { collaborators: updatedCollaborators })
    }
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
              Project Invitations
              {pendingCount > 0 && (
                <span style={{ backgroundColor: 'red', color: 'white', borderRadius: '50%', padding: '2px 8px', fontSize: '14px', marginLeft: '10px' }}>
                  {pendingCount}
                </span>
              )}
            </h1>

          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {[
            { key: 'all', label: 'All' },
            { key: 'pending', label: 'Pending' },
            { key: 'accepted', label: 'Accepted' },
            { key: 'rejected', label: 'Rejected' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              style={{
                padding: '8px 18px',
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

        {/* Invitations List */}
        {filteredInvitations.length === 0 ? (
          <EmptyInvitations filter={filter} onBrowse={() => navigate('/student/search')} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {filteredInvitations.map(inv => (
              <div key={inv.id} style={{
                backgroundColor: colors.card,
                borderRadius: '12px',
                padding: '20px 25px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                borderLeft: '4px solid ' + (inv.status === 'accepted' ? '#2C7A4B' : inv.status === 'rejected' ? '#C62828' : colors.accent),
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px' }}>
                  <div>
                    <h3 style={{ color: colors.primary, margin: '0 0 8px 0', fontSize: '16px' }}>
                      {inv.projectTitle}
                    </h3>
                    <p style={{ color: colors.secondaryText, margin: '0 0 5px 0', fontSize: '13px' }}>
                      Invited by: <strong>{inv.invitedBy}</strong> ({inv.invitedByEmail})
                    </p>
                    <p style={{ color: colors.secondaryText, margin: '0 0 10px 0', fontSize: '12px' }}>
                      Received: {inv.createdAt}
                    </p>
                    {inv.status === 'accepted' && (
                      <p style={{ color: '#2C7A4B', margin: 0, fontSize: '13px' }}>
                        You accepted this invitation — the project is now in your My Projects page
                      </p>
                    )}
                    {inv.status === 'rejected' && (
                      <p style={{ color: '#C62828', margin: 0, fontSize: '13px' }}>
                        You rejected this invitation
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    {inv.status === 'pending' ? (
                      <>
                        <button
                          onClick={() => handleAccept(inv)}
                          style={{ backgroundColor: '#2C7A4B', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleReject(inv)}
                          style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span style={{
                        backgroundColor: inv.status === 'accepted' ? '#E8F5E9' : '#FFEBEE',
                        color: inv.status === 'accepted' ? '#2C7A4B' : '#C62828',
                        padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold',
                      }}>
                        {inv.status === 'accepted' ? 'Accepted' : 'Rejected'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default InvitationsPage
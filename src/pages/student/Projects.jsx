import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { useProjects } from '../../ProjectContext'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'

function MyProjectsPage() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const { projects, deleteProject, updateProject } = useProjects()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [appealProject, setAppealProject] = useState(null)
  const [appealMessage, setAppealMessage] = useState('')
  const [appealError, setAppealError] = useState('')

  const myProjects = projects.filter(p =>
    p.studentId === currentUser?.id ||
    p.collaborators.some(c => c.email === currentUser?.email && c.status === 'accepted')
  )

  const filteredProjects = myProjects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || p.visibility === filter
    return matchesSearch && matchesFilter
  })

  const handleDelete = (id) => {
    deleteProject(id)
    setConfirmDelete(null)
  }

  const handleToggleVisibility = (project) => {
    const newVisibility = project.visibility === 'public' ? 'private' : 'public'
    updateProject(project.id, {
      visibility: newVisibility,
      showOnPortfolio: newVisibility === 'private' ? false : project.showOnPortfolio,
    })
  }

  const handleTogglePortfolio = (project) => {
    if (project.visibility === 'private') return
    updateProject(project.id, { showOnPortfolio: !project.showOnPortfolio })
  }

  const handleSubmitAppeal = () => {
    if (!appealMessage.trim()) {
      setAppealError('Please write a message explaining your appeal')
      return
    }
    if (appealMessage.trim().length < 20) {
      setAppealError('Appeal message must be at least 20 characters')
      return
    }
    updateProject(appealProject.id, { appeal: appealMessage.trim() })
    setAppealProject(null)
    setAppealMessage('')
    setAppealError('')
  }

  const isOwner = (project) => project.studentId === currentUser?.id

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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <div>
            <h1 style={{ color: colors.primary, fontSize: '26px', margin: 0 }}>My Projects</h1>
            <p style={{ color: colors.secondaryText, margin: '5px 0 0 0', fontSize: '14px' }}>
              Projects you created and projects you collaborate on
            </p>
          </div>
          <button
            onClick={() => navigate('/student/create-project')}
            style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
          >
            + Create New Project
          </button>
        </div>

        {/* Search and Filter */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search projects by title..."
            style={{ flex: 1, padding: '10px 15px', borderRadius: '8px', border: '1px solid ' + colors.border, backgroundColor: colors.card, color: colors.text, fontSize: '14px', outline: 'none', minWidth: '200px' }}
          />
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            style={{ padding: '10px 15px', borderRadius: '8px', border: '1px solid ' + colors.border, backgroundColor: colors.card, color: colors.text, fontSize: '14px', outline: 'none', cursor: 'pointer' }}
          >
            <option value="all">All Projects</option>
            <option value="public">Public Only</option>
            <option value="private">Private Only</option>
          </select>
        </div>

        {/* Projects List */}
        {filteredProjects.length === 0 ? (
          <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '50px', textAlign: 'center', color: colors.secondaryText }}>
            <p style={{ fontSize: '16px', marginBottom: '10px' }}>No projects found!</p>
            <button
              onClick={() => navigate('/student/create-project')}
              style={{ backgroundColor: colors.accent, color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}
            >
              Create Your First Project
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {filteredProjects.map(project => (
              <div key={project.id} style={{
                backgroundColor: colors.card,
                borderRadius: '12px',
                padding: '20px 25px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                borderLeft: project.flagged ? '4px solid #C62828' : '4px solid transparent',
              }}>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>

                  {/* Project Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px', flexWrap: 'wrap' }}>
                      <h3
                        onClick={() => navigate('/student/project/' + project.id)}
                        style={{ color: colors.primary, margin: 0, fontSize: '16px', cursor: 'pointer' }}
                      >
                        {project.title}
                      </h3>
                      <span style={{
                        backgroundColor: project.visibility === 'public' ? '#E8F5E9' : '#FFF3E0',
                        color: project.visibility === 'public' ? '#2C7A4B' : '#E65100',
                        padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold',
                      }}>
                        {project.visibility === 'public' ? 'Public' : 'Private'}
                      </span>
                      {!isOwner(project) && (
                        <span style={{ backgroundColor: '#EDE7F6', color: '#4527A0', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                          Collaborator
                        </span>
                      )}
                      {isOwner(project) && (
                        <span style={{ backgroundColor: '#E3F2FD', color: '#1565C0', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                          Owner
                        </span>
                      )}
                      {project.visibility === 'public' && isOwner(project) && (
                        <span style={{
                          backgroundColor: project.showOnPortfolio ? '#E3F2FD' : '#F5F5F5',
                          color: project.showOnPortfolio ? '#1565C0' : '#9E9E9E',
                          padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold',
                        }}>
                          {project.showOnPortfolio ? 'On Portfolio' : 'Not on Portfolio'}
                        </span>
                      )}
                      {project.isBachelorProject && (
                        <span style={{ backgroundColor: '#EDE7F6', color: '#4527A0', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                          Bachelor Project
                        </span>
                      )}
                      {project.flagged && (
                        <span style={{ backgroundColor: '#FFEBEE', color: '#C62828', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                          🚩 Flagged
                        </span>
                      )}
                    </div>
                    <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>
                      {project.course} • {project.createdAt} • by {project.studentName}
                    </p>
                    <p style={{ color: colors.text, margin: '0 0 10px 0', fontSize: '13px' }}>
                      {project.description}
                    </p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {project.programmingLanguages.map((lang, i) => (
                        <span key={i} style={{ backgroundColor: colors.background, color: colors.accent, padding: '2px 10px', borderRadius: '20px', fontSize: '12px', border: '1px solid ' + colors.border }}>
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
<div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>

  <button
    onClick={() => navigate('/student/project/' + project.id)}
    style={{ backgroundColor: 'transparent', color: colors.primary, border: '1px solid ' + colors.border, padding: '7px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}
  >
    View
  </button>

  {project.visibility === 'public' && (
    <button
      onClick={() => handleTogglePortfolio(project)}
      style={{
        backgroundColor: project.showOnPortfolio ? '#F5F5F5' : '#E3F2FD',
        color: project.showOnPortfolio ? '#9E9E9E' : '#1565C0',
        border: 'none',
        padding: '7px 14px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: 'bold',
      }}
    >
      {project.showOnPortfolio ? 'Remove from Portfolio' : 'Add to Portfolio'}
    </button>
  )}

  {isOwner(project) && (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <button
        onClick={() => navigate('/student/edit-project/' + project.id)}
        style={{ backgroundColor: 'transparent', color: colors.accent, border: '1px solid ' + colors.accent, padding: '7px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}
      >
        Edit
      </button>
      <button
        onClick={() => handleToggleVisibility(project)}
        style={{
          backgroundColor: project.visibility === 'public' ? '#FFF3E0' : '#E8F5E9',
          color: project.visibility === 'public' ? '#E65100' : '#2C7A4B',
          border: 'none',
          padding: '7px 14px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '13px',
          fontWeight: 'bold',
        }}
      >
        {project.visibility === 'public' ? 'Make Private' : 'Make Public'}
      </button>
      <button
        onClick={() => setConfirmDelete(project.id)}
        style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '7px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
      >
        Delete
      </button>
    </div>
  )}

</div>
                </div>

                {/* Stats Row */}
                <div style={{ display: 'flex', gap: '20px', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid ' + colors.border, flexWrap: 'wrap' }}>
                  <span style={{ color: colors.secondaryText, fontSize: '13px' }}>Tasks: {project.tasks.length}</span>
                  <span style={{ color: colors.secondaryText, fontSize: '13px' }}>Collaborators: {project.collaborators.length}</span>
                  {project.rating > 0 && (
                    <span style={{ color: colors.secondaryText, fontSize: '13px' }}>Rating: {project.rating}/5 ⭐</span>
                  )}
                </div>

                {/* Flagged Section */}
                {project.flagged && isOwner(project) && (
                  <div style={{ marginTop: '15px', backgroundColor: '#FFF5F5', borderRadius: '8px', padding: '15px 20px', border: '1px solid #FFCDD2' }}>
                    <p style={{ color: '#C62828', fontWeight: 'bold', margin: '0 0 8px 0', fontSize: '13px' }}>
                      🚩 Reason for flagging:
                    </p>
                    <p style={{ color: colors.text, margin: '0 0 15px 0', fontSize: '13px' }}>
                      {project.flagReason}
                    </p>
                    {project.appeal ? (
                      <div style={{ backgroundColor: '#E8F5E9', borderRadius: '8px', padding: '12px 15px' }}>
                        <p style={{ color: '#2C7A4B', fontWeight: 'bold', margin: '0 0 5px 0', fontSize: '13px' }}>
                          ✅ Appeal Submitted
                        </p>
                        <p style={{ color: colors.text, margin: 0, fontSize: '13px' }}>{project.appeal}</p>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setAppealProject(project); setAppealMessage(''); setAppealError('') }}
                        style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                      >
                        Send Appeal
                      </button>
                    )}
                  </div>
                )}

              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {confirmDelete && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '350px', textAlign: 'center' }}>
              <h3 style={{ color: colors.primary, marginBottom: '10px' }}>Delete Project?</h3>
              <p style={{ color: colors.secondaryText, marginBottom: '5px', fontSize: '14px' }}>This action cannot be undone.</p>
              <p style={{ color: colors.secondaryText, marginBottom: '20px', fontSize: '13px' }}>The project will also be removed from your portfolio.</p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={() => handleDelete(confirmDelete)} style={{ backgroundColor: '#C62828', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Yes, Delete</button>
                <button onClick={() => setConfirmDelete(null)} style={{ backgroundColor: 'transparent', color: colors.secondaryText, border: '1px solid ' + colors.border, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Appeal Modal */}
        {appealProject && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '480px' }}>
              <h3 style={{ color: colors.primary, marginBottom: '5px' }}>Send Appeal</h3>
              <p style={{ color: colors.secondaryText, fontSize: '13px', marginBottom: '20px' }}>
                Explain your point of view regarding the flagging of <strong>"{appealProject.title}"</strong>
              </p>
              <div style={{ backgroundColor: '#FFF5F5', borderRadius: '8px', padding: '12px 15px', marginBottom: '15px', border: '1px solid #FFCDD2' }}>
                <p style={{ color: '#C62828', fontWeight: 'bold', margin: '0 0 5px 0', fontSize: '12px' }}>Flagging Reason:</p>
                <p style={{ color: colors.text, margin: 0, fontSize: '13px' }}>{appealProject.flagReason}</p>
              </div>
              <textarea
                value={appealMessage}
                onChange={e => { setAppealMessage(e.target.value); setAppealError('') }}
                placeholder="e.g. This project was entirely created by our team. All code was written independently and we can provide our commit history as proof..."
                rows={4}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid ' + (appealError ? '#C62828' : colors.border),
                  fontSize: '14px',
                  outline: 'none',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                  marginBottom: '5px',
                  color: colors.text,
                }}
              />
              {appealError && (
                <p style={{ color: '#C62828', fontSize: '12px', margin: '0 0 10px 0' }}>{appealError}</p>
              )}
              <p style={{ color: colors.secondaryText, fontSize: '12px', margin: '0 0 15px 0' }}>
                Minimum 20 characters. Be clear and concise in your explanation.
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={handleSubmitAppeal}
                  style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', flex: 1 }}
                >
                  Submit Appeal
                </button>
                <button
                  onClick={() => { setAppealProject(null); setAppealMessage(''); setAppealError('') }}
                  style={{ backgroundColor: 'transparent', color: colors.secondaryText, border: '1px solid ' + colors.border, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', flex: 1 }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default MyProjectsPage
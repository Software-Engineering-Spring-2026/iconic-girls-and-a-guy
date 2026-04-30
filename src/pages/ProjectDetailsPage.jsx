import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { useProjects } from '../ProjectContext'
import colors from '../colors'
import StudentSidebar from '../components/StudentSidebar'

function ProjectDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { currentUser } = useAuth()
  const { getProjectById, addTask, updateTask, deleteTask, addCollaborator, removeCollaborator, updateProject } = useProjects()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('details')
  const [showAddTask, setShowAddTask] = useState(false)
  const [showAddCollaborator, setShowAddCollaborator] = useState(false)
  const [confirmDeleteTask, setConfirmDeleteTask] = useState(null)

  const project = getProjectById(id)

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    status: 'pending',
    deadline: '',
  })

  const [newCollaborator, setNewCollaborator] = useState({
    name: '',
    email: '',
  })

  if (!project) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Project not found</h2>
        <button onClick={() => navigate('/student/projects')}>Go Back</button>
      </div>
    )
  }

  const isOwner = project.studentId === currentUser?.id

  const handleAddTask = () => {
    if (!newTask.title) return
    addTask(project.id, newTask)
    setNewTask({ title: '', description: '', assignedTo: '', status: 'pending', deadline: '' })
    setShowAddTask(false)
  }

  const handleAddCollaborator = () => {
    if (!newCollaborator.name || !newCollaborator.email) return
    addCollaborator(project.id, {
      id: Date.now(),
      name: newCollaborator.name,
      email: newCollaborator.email,
      status: 'pending',
    })
    setNewCollaborator({ name: '', email: '' })
    setShowAddCollaborator(false)
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid ' + colors.border,
    backgroundColor: colors.background,
    color: colors.text,
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    marginBottom: '12px',
  }

  const tabStyle = (tab) => ({
    padding: '10px 20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: activeTab === tab ? 'bold' : 'normal',
    color: activeTab === tab ? colors.primary : colors.secondaryText,
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: activeTab === tab ? '2px solid ' + colors.primary : '2px solid transparent',
  })

  const statusColor = (status) => {
    if (status === 'completed') return { bg: '#E8F5E9', color: '#2C7A4B' }
    if (status === 'postponed') return { bg: '#FFF3E0', color: '#E65100' }
    return { bg: '#E3F2FD', color: '#1565C0' }
  }

  const tabs = ['details', 'tasks', 'collaborators']
  if (project.isBachelorProject) tabs.push('thesis')

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>

      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div style={{
        marginLeft: sidebarOpen ? '240px' : '0px',
        flex: 1,
        padding: '30px 40px',
        transition: 'margin-left 0.3s',
      }}>

        {!sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px', backgroundColor: colors.primary, padding: '12px 20px', borderRadius: '10px' }}>
            <button onClick={() => setSidebarOpen(true)} style={{ backgroundColor: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px', padding: '0' }}>☰</button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigate('/student/projects')}
          style={{ backgroundColor: 'transparent', border: 'none', color: colors.secondaryText, cursor: 'pointer', fontSize: '14px', marginBottom: '20px', padding: 0 }}
        >
          ← Back to My Projects
        </button>

        {/* Project Header */}
        <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <h1 style={{ color: colors.primary, margin: 0, fontSize: '24px' }}>{project.title}</h1>
                <span style={{
                  backgroundColor: project.visibility === 'public' ? '#E8F5E9' : '#FFF3E0',
                  color: project.visibility === 'public' ? '#2C7A4B' : '#E65100',
                  padding: '2px 10px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}>
                  {project.visibility === 'public' ? 'Public' : 'Private'}
                </span>
                {project.isBachelorProject && (
                  <span style={{ backgroundColor: '#EDE7F6', color: '#4527A0', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                    Bachelor Project
                  </span>
                )}
              </div>
              <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '14px' }}>
                {project.course} • Created {project.createdAt}
              </p>
              <p style={{ color: colors.text, margin: '0 0 12px 0', fontSize: '14px' }}>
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
            {isOwner && (
              <button
                onClick={() => navigate('/student/edit-project/' + project.id)}
                style={{ backgroundColor: colors.accent, color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
              >
                Edit Project
              </button>
            )}
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '15px', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid ' + colors.border }}>
            {project.githubLink && (
              <a href={project.githubLink} target="_blank" rel="noreferrer" style={{ color: colors.accent, fontSize: '13px' }}>
                GitHub Repository
              </a>
            )}
            {project.demoVideo && (
              <a href={project.demoVideo} target="_blank" rel="noreferrer" style={{ color: colors.accent, fontSize: '13px' }}>
                Demo Video
              </a>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid ' + colors.border, marginBottom: '20px' }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={tabStyle(tab)}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Details Tab */}
        {activeTab === 'details' && (
          <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            {project.rating > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ color: colors.primary, marginBottom: '8px' }}>Rating</h3>
                <span style={{ fontSize: '24px', fontWeight: 'bold', color: colors.accent }}>{project.rating}/5</span>
              </div>
            )}
            {project.comments.length > 0 && (
              <div>
                <h3 style={{ color: colors.primary, marginBottom: '15px' }}>Instructor Comments</h3>
                {project.comments.map(comment => (
                  <div key={comment.id} style={{ backgroundColor: colors.background, borderRadius: '8px', padding: '15px', marginBottom: '10px', borderLeft: '3px solid ' + colors.accent }}>
                    <p style={{ color: colors.primary, margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '14px' }}>{comment.instructorName}</p>
                    <p style={{ color: colors.text, margin: '0 0 5px 0', fontSize: '14px' }}>{comment.text}</p>
                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>{comment.createdAt}</p>
                  </div>
                ))}
              </div>
            )}
            {project.comments.length === 0 && project.rating === 0 && (
              <p style={{ color: colors.secondaryText, textAlign: 'center' }}>No comments or ratings yet</p>
            )}
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3 style={{ color: colors.primary, margin: 0 }}>Tasks ({project.tasks.length})</h3>
              {isOwner && (
                <button
                  onClick={() => setShowAddTask(true)}
                  style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                >
                  + Add Task
                </button>
              )}
            </div>

            {project.tasks.length === 0 ? (
              <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '30px', textAlign: 'center', color: colors.secondaryText }}>
                No tasks yet — click "Add Task" to create your first task
              </div>
            ) : (
              project.tasks.map(task => (
                <div key={task.id} style={{ backgroundColor: colors.card, borderRadius: '10px', padding: '15px 20px', marginBottom: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <h4 style={{ color: colors.primary, margin: '0 0 4px 0', fontSize: '14px' }}>{task.title}</h4>
                    <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '13px' }}>{task.description}</p>
                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                      Assigned to: {task.assignedTo} • Deadline: {task.deadline || 'No deadline set'}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <select
                      value={task.status}
                      onChange={e => updateTask(project.id, task.id, { status: e.target.value })}
                      style={{ padding: '5px 10px', borderRadius: '6px', border: '1px solid ' + colors.border, backgroundColor: statusColor(task.status).bg, color: statusColor(task.status).color, fontSize: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                      <option value="pending">Pending</option>
                      <option value="postponed">Postponed</option>
                      <option value="completed">Completed</option>
                    </select>
                    {isOwner && (
                      <button
                        onClick={() => setConfirmDeleteTask(task.id)}
                        style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}

            {/* Add Task Modal */}
            {showAddTask && (
              <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '420px' }}>
                  <h3 style={{ color: colors.primary, marginBottom: '20px' }}>Add New Task</h3>
                  <input value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} placeholder="Task title e.g. Design Login Page *" style={inputStyle} />
                  <input value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} placeholder="Short description e.g. Create wireframes for the login screen" style={inputStyle} />
                  <input value={newTask.assignedTo} onChange={e => setNewTask({ ...newTask, assignedTo: e.target.value })} placeholder="Assigned to e.g. Ahmed Ali" style={inputStyle} />
                  <label style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Deadline</label>
                  <input type="date" value={newTask.deadline} onChange={e => setNewTask({ ...newTask, deadline: e.target.value })} style={inputStyle} />
                  <label style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Status</label>
                  <select value={newTask.status} onChange={e => setNewTask({ ...newTask, status: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                    <option value="pending">Pending</option>
                    <option value="postponed">Postponed</option>
                    <option value="completed">Completed</option>
                  </select>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button onClick={handleAddTask} style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', flex: 1 }}>Add Task</button>
                    <button onClick={() => setShowAddTask(false)} style={{ backgroundColor: 'transparent', color: colors.secondaryText, border: '1px solid ' + colors.border, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', flex: 1 }}>Cancel</button>
                  </div>
                </div>
              </div>
            )}

            {/* Delete Task Confirmation */}
            {confirmDeleteTask && (
              <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '350px', textAlign: 'center' }}>
                  <h3 style={{ color: colors.primary, marginBottom: '10px' }}>Delete Task?</h3>
                  <p style={{ color: colors.secondaryText, marginBottom: '20px', fontSize: '14px' }}>This action cannot be undone.</p>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button onClick={() => { deleteTask(project.id, confirmDeleteTask); setConfirmDeleteTask(null) }} style={{ backgroundColor: '#C62828', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
                    <button onClick={() => setConfirmDeleteTask(null)} style={{ backgroundColor: 'transparent', color: colors.secondaryText, border: '1px solid ' + colors.border, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Collaborators Tab */}
        {activeTab === 'collaborators' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3 style={{ color: colors.primary, margin: 0 }}>Collaborators ({project.collaborators.length})</h3>
              {isOwner && (
                <button
                  onClick={() => setShowAddCollaborator(true)}
                  style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                >
                  + Invite Collaborator
                </button>
              )}
            </div>

            {project.collaborators.length === 0 ? (
              <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '30px', textAlign: 'center', color: colors.secondaryText }}>
                No collaborators yet — invite teammates to work on this project together
              </div>
            ) : (
              project.collaborators.map(collab => (
                <div key={collab.id} style={{ backgroundColor: colors.card, borderRadius: '10px', padding: '15px 20px', marginBottom: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ color: colors.primary, margin: '0 0 4px 0', fontWeight: 'bold', fontSize: '14px' }}>{collab.name}</p>
                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>{collab.email}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{
                      backgroundColor: collab.status === 'accepted' ? '#E8F5E9' : collab.status === 'rejected' ? '#FFEBEE' : '#FFF3E0',
                      color: collab.status === 'accepted' ? '#2C7A4B' : collab.status === 'rejected' ? '#C62828' : '#E65100',
                      padding: '3px 10px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                    }}>
                      {collab.status}
                    </span>
                    {isOwner && (
                      <button
                        onClick={() => removeCollaborator(project.id, collab.id)}
                        style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}

            {/* Add Collaborator Modal */}
            {showAddCollaborator && (
              <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '420px' }}>
                  <h3 style={{ color: colors.primary, marginBottom: '5px' }}>Invite Collaborator</h3>
                  <p style={{ color: colors.secondaryText, fontSize: '13px', marginBottom: '20px' }}>
                    Enter your teammate's details to send them an invitation
                  </p>
                  <input value={newCollaborator.name} onChange={e => setNewCollaborator({ ...newCollaborator, name: e.target.value })} placeholder="Full name e.g. Sara Mohamed" style={inputStyle} />
                  <input value={newCollaborator.email} onChange={e => setNewCollaborator({ ...newCollaborator, email: e.target.value })} placeholder="GUC email e.g. sara@student.guc.edu.eg" style={inputStyle} />
                  <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button onClick={handleAddCollaborator} style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', flex: 1 }}>Send Invite</button>
                    <button onClick={() => setShowAddCollaborator(false)} style={{ backgroundColor: 'transparent', color: colors.secondaryText, border: '1px solid ' + colors.border, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', flex: 1 }}>Cancel</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Thesis Tab */}
        {activeTab === 'thesis' && project.isBachelorProject && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <div>
                <h3 style={{ color: colors.primary, margin: 0 }}>Thesis Drafts</h3>
                <p style={{ color: colors.secondaryText, fontSize: '13px', margin: '5px 0 0 0' }}>
                  Upload your thesis drafts. Once you set a Final Draft, all other drafts will become private automatically.
                </p>
              </div>
              <label style={{ backgroundColor: colors.primary, color: 'white', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                + Upload Draft
                <input
                  type="file"
                  accept=".pdf"
                  style={{ display: 'none' }}
                  onChange={e => {
                    const file = e.target.files[0]
                    if (!file) return
                    if (!file.name.endsWith('.pdf')) {
                      alert('Only PDF files are accepted for thesis drafts')
                      return
                    }
                    const newThesis = [...project.thesis, {
                      id: Date.now(),
                      name: file.name,
                      isFinal: false,
                      isPrivate: false,
                      uploadedAt: new Date().toISOString().split('T')[0],
                    }]
                    updateProject(project.id, { thesis: newThesis })
                  }}
                />
              </label>
            </div>

            {project.thesis.length === 0 ? (
              <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '40px', textAlign: 'center', color: colors.secondaryText, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <p style={{ fontSize: '16px', marginBottom: '8px' }}>No thesis drafts uploaded yet</p>
                <p style={{ fontSize: '13px' }}>Upload your first draft using the button above. Only PDF files are accepted.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {project.thesis.map(draft => (
                  <div key={draft.id} style={{
                    backgroundColor: colors.card,
                    borderRadius: '10px',
                    padding: '15px 20px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderLeft: draft.isFinal ? '4px solid ' + colors.accent : '4px solid transparent',
                  }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                          {draft.name}
                        </p>
                        {draft.isFinal && (
                          <span style={{ backgroundColor: '#E8F5E9', color: '#2C7A4B', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold' }}>
                            Final Draft
                          </span>
                        )}
                        {!draft.isFinal && draft.isPrivate && (
                          <span style={{ backgroundColor: '#FFF3E0', color: '#E65100', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold' }}>
                            Private
                          </span>
                        )}
                      </div>
                      <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                        Uploaded: {draft.uploadedAt}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      {!draft.isFinal && isOwner && (
                        <button
                          onClick={() => {
                            const updatedThesis = project.thesis.map(t => ({
                              ...t,
                              isFinal: t.id === draft.id,
                              isPrivate: t.id !== draft.id,
                            }))
                            updateProject(project.id, { thesis: updatedThesis })
                          }}
                          style={{ backgroundColor: colors.accent, color: 'white', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                        >
                          Set as Final
                        </button>
                      )}
                      {isOwner && (
                        <button
                          onClick={() => {
                            const updatedThesis = project.thesis.filter(t => t.id !== draft.id)
                            updateProject(project.id, { thesis: updatedThesis })
                          }}
                          style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}

export default ProjectDetailsPage
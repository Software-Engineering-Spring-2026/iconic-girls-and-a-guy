import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { useProjects } from '../../ProjectContext'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'

function ProjectDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { currentUser, users } = useAuth()
  const { getProjectById, addTask, updateTask, deleteTask, addCollaborator, removeCollaborator, updateProject } = useProjects()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('details')
  const [showAddTask, setShowAddTask] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [confirmDeleteTask, setConfirmDeleteTask] = useState(null)

  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [actionFeedback, setActionFeedback] = useState('')

  const showActionFeedback = (message) => {
    if (!message) return
    setActionFeedback(message)
    setTimeout(() => setActionFeedback(''), 3000)
  }

  const openDeleteConfirm = ({ title, message, note, confirmText = 'Yes, Delete', onConfirm }) => {
    setDeleteConfirm({ title, message, note, confirmText, onConfirm })
  }

  const closeDeleteConfirm = () => {
    setDeleteConfirm(null)
  }

  const confirmDeleteAction = () => {
    if (deleteConfirm?.onConfirm) deleteConfirm.onConfirm()
    showActionFeedback(deleteConfirm?.feedbackMessage || 'Action completed successfully.')
    setDeleteConfirm(null)
  }
  const [collaboratorSearch, setCollaboratorSearch] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchPerformed, setSearchPerformed] = useState(false)
  const [expandedTaskComments, setExpandedTaskComments] = useState({})

  const project = getProjectById(id)

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    status: 'pending',
    deadline: '',
  })

  const [editTask, setEditTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    status: 'pending',
    deadline: '',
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
  const isCollaborator = project.collaborators.some(
    c => c.email === currentUser?.email && c.status === 'accepted'
  )

  const canSeeComments = isOwner || isCollaborator

  const handleAddTask = () => {
    if (!newTask.title) return
    const taskWithComments = { ...newTask, comments: [] }
    addTask(project.id, taskWithComments)
    setNewTask({ title: '', description: '', assignedTo: '', status: 'pending', deadline: '' })
    setShowAddTask(false)
  }

  const handleEditTask = () => {
    if (!editTask.title) return
    updateTask(project.id, editingTask.id, editTask)
    setEditingTask(null)
  }

  const handleMoveTask = (index, direction) => {
    const tasks = [...project.tasks]
    const newIndex = index + direction
    if (newIndex < 0 || newIndex >= tasks.length) return
    const temp = tasks[index]
    tasks[index] = tasks[newIndex]
    tasks[newIndex] = temp
    updateProject(project.id, { tasks })
  }

  const handleSearchCollaborators = () => {
    if (!collaboratorSearch.trim()) return
    const query = collaboratorSearch.toLowerCase()
    const results = users.filter(u => {
      if (u.id === currentUser?.id) return false
      if (u.role === 'admin' || u.role === 'employer') return false
      if (u.role === 'instructor') {
        const linkedCourses = u.linkedCourses || []
        if (!linkedCourses.includes(project.course)) return false
      }
      const fullName = ((u.firstName || '') + ' ' + (u.lastName || '')).toLowerCase()
      const email = (u.email || '').toLowerCase()
      return fullName.includes(query) || email.includes(query)
    })
    setSearchResults(results)
    setSearchPerformed(true)
  }

  const handleSendInvitation = (user) => {
    const alreadyInvited = project.collaborators.find(c => c.email === user.email)
    if (alreadyInvited) return
    addCollaborator(project.id, {
      id: Date.now(),
      name: user.firstName + ' ' + user.lastName,
      email: user.email,
      role: user.role,
      status: 'no reply',
    })
    setSearchResults(searchResults.filter(u => u.email !== user.email))
  }

  const handleCancelInvitation = (collaboratorId) => {
    openDeleteConfirm({
      title: 'Remove Collaborator?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Remove',
      onConfirm: () => removeCollaborator(project.id, collaboratorId),
    })
  }

  const toggleTaskComments = (taskId) => {
    setExpandedTaskComments(prev => ({ ...prev, [taskId]: !prev[taskId] }))
  }

  const canChangeTaskStatus = (task) => {
    if (isOwner) return true
    if (isCollaborator && task.assignedTo === currentUser?.firstName + ' ' + currentUser?.lastName) return true
    return false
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


  const backButtonStyle = {
    backgroundColor: colors.card,
    color: colors.primary,
    border: '1px solid ' + colors.border,
    padding: '9px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    transition: 'all 0.2s ease',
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
    <>

    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>

      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div style={{ marginLeft: sidebarOpen ? '240px' : '0px', flex: 1, padding: '30px 40px', transition: 'margin-left 0.3s' }}>

        {!sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px', backgroundColor: colors.primary, padding: '12px 20px', borderRadius: '10px' }}>
            <button onClick={() => setSidebarOpen(true)} style={{ backgroundColor: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px', padding: '0' }}>☰</button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        <button
          onClick={() => navigate('/student/projects')}
          style={backButtonStyle}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = colors.primary
            e.currentTarget.style.color = 'white'
            e.currentTarget.style.borderColor = colors.primary
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = colors.card
            e.currentTarget.style.color = colors.primary
            e.currentTarget.style.borderColor = colors.border
          }}
        >
          ← Back to My Projects
        </button>

        {/* Project Header */}
        <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <h1 style={{ color: colors.primary, margin: 0, fontSize: '24px' }}>{project.title}</h1>
                <span style={{
                  backgroundColor: project.visibility === 'public' ? '#E8F5E9' : '#FFF3E0',
                  color: project.visibility === 'public' ? '#2C7A4B' : '#E65100',
                  padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold',
                }}>
                  {project.visibility === 'public' ? 'Public' : 'Private'}
                </span>
                {project.isBachelorProject && (
                  <span style={{ backgroundColor: '#EDE7F6', color: '#4527A0', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                    Bachelor Project
                  </span>
                )}
                {!isOwner && isCollaborator && (
                  <span style={{ backgroundColor: '#E3F2FD', color: '#1565C0', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                    You are a Collaborator
                  </span>
                )}
              </div>
              <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '14px' }}>
                {project.course} • Created {project.createdAt} • by {project.studentName}
              </p>
              <p style={{ color: colors.text, margin: '0 0 12px 0', fontSize: '14px' }}>{project.description}</p>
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
          <div style={{ display: 'flex', gap: '15px', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid ' + colors.border }}>
            {project.githubLink && (
              <a href={project.githubLink} target="_blank" rel="noreferrer" style={{ color: colors.accent, fontSize: '13px' }}>GitHub Repository</a>
            )}
            {project.demoVideo && (
              <a href={project.demoVideo} target="_blank" rel="noreferrer" style={{ color: colors.accent, fontSize: '13px' }}>Demo Video</a>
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
              <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid ' + colors.border }}>
                <h3 style={{ color: colors.primary, marginBottom: '8px' }}>Project Rating</h3>
                <span style={{ fontSize: '28px', fontWeight: 'bold', color: colors.accent }}>{project.rating}/5 ⭐</span>
              </div>
            )}

            {canSeeComments && project.comments.length > 0 && (
              <div>
                <h3 style={{ color: colors.primary, marginBottom: '15px' }}>Instructor Comments on Project</h3>
                {project.comments.map(comment => (
                  <div key={comment.id} style={{ backgroundColor: colors.background, borderRadius: '8px', padding: '15px', marginBottom: '10px', borderLeft: '3px solid ' + colors.accent }}>
                    <p style={{ color: colors.primary, margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '14px' }}>{comment.instructorName}</p>
                    <p style={{ color: colors.text, margin: '0 0 5px 0', fontSize: '14px' }}>{comment.text}</p>
                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>{comment.createdAt}</p>
                  </div>
                ))}
              </div>
            )}

            {(!canSeeComments || project.comments.length === 0) && project.rating === 0 && (
              <p style={{ color: colors.secondaryText, textAlign: 'center' }}>No comments or ratings yet</p>
            )}
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <div>
                <h3 style={{ color: colors.primary, margin: '0 0 5px 0' }}>Tasks ({project.tasks.length})</h3>
                {!isOwner && isCollaborator && (
                  <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>
                    You can only change the status of tasks assigned to you
                  </p>
                )}
                {isOwner && (
                  <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>
                    Use the arrows to reorder tasks by importance
                  </p>
                )}
              </div>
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
              project.tasks.map((task, index) => (
                <div key={task.id} style={{ backgroundColor: colors.card, borderRadius: '10px', marginBottom: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>

                  {/* Task Main Row */}
                  <div style={{ padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>

                    {/* Reorder Buttons */}
                    {isOwner && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginRight: '5px' }}>
                        <button
                          onClick={() => handleMoveTask(index, -1)}
                          disabled={index === 0}
                          style={{ backgroundColor: index === 0 ? '#F5F5F5' : colors.background, border: '1px solid ' + colors.border, borderRadius: '4px', cursor: index === 0 ? 'not-allowed' : 'pointer', padding: '2px 6px', fontSize: '11px', color: index === 0 ? '#ccc' : colors.primary }}
                        >▲</button>
                        <button
                          onClick={() => handleMoveTask(index, 1)}
                          disabled={index === project.tasks.length - 1}
                          style={{ backgroundColor: index === project.tasks.length - 1 ? '#F5F5F5' : colors.background, border: '1px solid ' + colors.border, borderRadius: '4px', cursor: index === project.tasks.length - 1 ? 'not-allowed' : 'pointer', padding: '2px 6px', fontSize: '11px', color: index === project.tasks.length - 1 ? '#ccc' : colors.primary }}
                        >▼</button>
                      </div>
                    )}

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                        <span style={{ backgroundColor: colors.background, color: colors.secondaryText, padding: '1px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' }}>
                          #{index + 1}
                        </span>
                        <h4 style={{ color: colors.primary, margin: 0, fontSize: '14px' }}>{task.title}</h4>
                        {task.comments && task.comments.length > 0 && canSeeComments && (
                          <span style={{ backgroundColor: '#E3F2FD', color: '#1565C0', padding: '1px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                            {task.comments.length} instructor comment{task.comments.length > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                      <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '13px' }}>{task.description}</p>
                      <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                        Assigned to: <strong>{task.assignedTo}</strong> • Deadline: {task.deadline || 'No deadline set'}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                      {canChangeTaskStatus(task) ? (
                        <select
                          value={task.status}
                          onChange={e => updateTask(project.id, task.id, { status: e.target.value })}
                          style={{ padding: '5px 10px', borderRadius: '6px', border: '1px solid ' + colors.border, backgroundColor: statusColor(task.status).bg, color: statusColor(task.status).color, fontSize: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          <option value="pending">Pending</option>
                          <option value="postponed">Postponed</option>
                          <option value="completed">Completed</option>
                        </select>
                      ) : (
                        <span style={{ padding: '5px 10px', borderRadius: '6px', backgroundColor: statusColor(task.status).bg, color: statusColor(task.status).color, fontSize: '12px', fontWeight: 'bold' }}>
                          {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                        </span>
                      )}

                      {canSeeComments && task.comments && task.comments.length > 0 && (
                        <button
                          onClick={() => toggleTaskComments(task.id)}
                          style={{ backgroundColor: '#E3F2FD', color: '#1565C0', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                        >
                          {expandedTaskComments[task.id] ? 'Hide Comments' : 'View Comments'}
                        </button>
                      )}

                      {isOwner && (
                        <>
                          <button
                            onClick={() => { setEditingTask(task); setEditTask({ title: task.title, description: task.description, assignedTo: task.assignedTo, status: task.status, deadline: task.deadline }) }}
                            style={{ backgroundColor: 'transparent', color: colors.accent, border: '1px solid ' + colors.accent, padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => setConfirmDeleteTask(task.id)}
                            style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Task Comments Section */}
                  {expandedTaskComments[task.id] && canSeeComments && task.comments && task.comments.length > 0 && (
                    <div style={{ backgroundColor: '#F0F7FF', borderTop: '1px solid #BBDEFB', padding: '15px 20px' }}>
                      <h5 style={{ color: '#1565C0', margin: '0 0 12px 0', fontSize: '13px' }}>Instructor Comments on this Task:</h5>
                      {task.comments.map(comment => (
                        <div key={comment.id} style={{ backgroundColor: 'white', borderRadius: '8px', padding: '12px 15px', marginBottom: '8px', borderLeft: '3px solid ' + colors.accent }}>
                          <p style={{ color: colors.primary, margin: '0 0 4px 0', fontWeight: 'bold', fontSize: '13px' }}>{comment.instructorName}</p>
                          <p style={{ color: colors.text, margin: '0 0 4px 0', fontSize: '13px' }}>{comment.text}</p>
                          <p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>{comment.createdAt}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}

            {/* Add Task Modal */}
            {showAddTask && (
              <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '420px' }}>
                  <h3 style={{ color: colors.primary, marginBottom: '20px' }}>Add New Task</h3>
                  <input value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} placeholder="Task title e.g. Design Login Page *" style={inputStyle} />
                  <input value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} placeholder="Short one-line description" style={inputStyle} />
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

            {/* Edit Task Modal */}
            {editingTask && (
              <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '420px' }}>
                  <h3 style={{ color: colors.primary, marginBottom: '20px' }}>Edit Task</h3>
                  <input value={editTask.title} onChange={e => setEditTask({ ...editTask, title: e.target.value })} placeholder="Task title *" style={inputStyle} />
                  <input value={editTask.description} onChange={e => setEditTask({ ...editTask, description: e.target.value })} placeholder="Short one-line description" style={inputStyle} />
                  <input value={editTask.assignedTo} onChange={e => setEditTask({ ...editTask, assignedTo: e.target.value })} placeholder="Assigned to" style={inputStyle} />
                  <label style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Deadline</label>
                  <input type="date" value={editTask.deadline} onChange={e => setEditTask({ ...editTask, deadline: e.target.value })} style={inputStyle} />
                  <label style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Status</label>
                  <select value={editTask.status} onChange={e => setEditTask({ ...editTask, status: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                    <option value="pending">Pending</option>
                    <option value="postponed">Postponed</option>
                    <option value="completed">Completed</option>
                  </select>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button onClick={handleEditTask} style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', flex: 1 }}>Save Changes</button>
                    <button onClick={() => setEditingTask(null)} style={{ backgroundColor: 'transparent', color: colors.secondaryText, border: '1px solid ' + colors.border, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', flex: 1 }}>Cancel</button>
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
                    <button onClick={() => { deleteTask(project.id, confirmDeleteTask); showActionFeedback('Task deleted successfully'); setConfirmDeleteTask(null) }} style={{ backgroundColor: '#C62828', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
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
            {isOwner && !project.isBachelorProject && (
              <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '20px 25px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <h3 style={{ color: colors.primary, margin: '0 0 5px 0' }}>Invite Collaborators or Instructors</h3>
                <p style={{ color: colors.secondaryText, fontSize: '13px', margin: '0 0 15px 0' }}>
                  Search by first name, last name, or email address
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    value={collaboratorSearch}
                    onChange={e => { setCollaboratorSearch(e.target.value); setSearchResults([]); setSearchPerformed(false) }}
                    onKeyDown={e => e.key === 'Enter' && handleSearchCollaborators()}
                    placeholder="e.g. Sara, Mohamed, sara@student.guc.edu.eg"
                    style={{ flex: 1, padding: '10px 14px', borderRadius: '8px', border: '1px solid ' + colors.border, backgroundColor: colors.background, color: colors.text, fontSize: '14px', outline: 'none' }}
                  />
                  <button onClick={handleSearchCollaborators} style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}>
                    Search
                  </button>
                </div>

                {searchResults.length > 0 && (
                  <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {searchResults.map(user => {
                      const alreadyInvited = project.collaborators.find(c => c.email === user.email)
                      return (
                        <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 15px', backgroundColor: colors.background, borderRadius: '8px', border: '1px solid ' + colors.border }}>
                          <div>
                            <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '14px' }}>{user.firstName} {user.lastName}</p>
                            <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>{user.email} • {user.role === 'instructor' ? 'Instructor' : 'Student'}</p>
                          </div>
                          {alreadyInvited ? (
                            <span style={{ color: colors.secondaryText, fontSize: '13px', fontStyle: 'italic' }}>Already invited</span>
                          ) : (
                            <button onClick={() => handleSendInvitation(user)} style={{ backgroundColor: colors.accent, color: 'white', border: 'none', padding: '7px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                              Send Invitation
                            </button>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}

                {searchPerformed && collaboratorSearch && searchResults.length === 0 && (
                  <p style={{ color: colors.secondaryText, fontSize: '13px', marginTop: '10px', textAlign: 'center' }}>
                    No users found matching your search
                  </p>
                )}
              </div>
            )}

            {project.isBachelorProject && (
              <div style={{ backgroundColor: '#FFF8F0', borderRadius: '10px', padding: '15px 20px', marginBottom: '20px', border: '1px solid ' + colors.border }}>
                <p style={{ color: colors.accent, margin: 0, fontSize: '14px', fontWeight: 'bold' }}>
                  Bachelor Projects do not have student collaborators. Only the project creator and assigned instructors work on this project.
                </p>
              </div>
            )}

            <div>
              <h3 style={{ color: colors.primary, margin: '0 0 15px 0' }}>
                Invited Collaborators & Instructors ({project.collaborators.length})
              </h3>
              {project.collaborators.length === 0 ? (
                <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '30px', textAlign: 'center', color: colors.secondaryText }}>
                  No invitations sent yet
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {project.collaborators.map(collab => (
                    <div key={collab.id} style={{ backgroundColor: colors.card, borderRadius: '10px', padding: '15px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ color: colors.primary, margin: '0 0 4px 0', fontWeight: 'bold', fontSize: '14px' }}>{collab.name}</p>
                        <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '13px' }}>{collab.email}</p>
                        <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                          {collab.role === 'instructor' ? 'Course Instructor' : 'Student Collaborator'}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{
                          backgroundColor: collab.status === 'accepted' ? '#E8F5E9' : collab.status === 'rejected' ? '#FFEBEE' : '#FFF3E0',
                          color: collab.status === 'accepted' ? '#2C7A4B' : collab.status === 'rejected' ? '#C62828' : '#E65100',
                          padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold',
                        }}>
                          {collab.status === 'accepted' ? 'Accepted' : collab.status === 'rejected' ? 'Rejected' : 'No Reply'}
                        </span>
                        {isOwner && collab.status !== 'accepted' && (
                          <button onClick={() => handleCancelInvitation(collab.id)} style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '5px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                            Cancel Invite
                          </button>
                        )}
                        {isOwner && collab.status === 'accepted' && (
                          <button onClick={() => { removeCollaborator(project.id, collab.id); showActionFeedback('Collaborator removed successfully') }} style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '5px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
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
              {isOwner && (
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
                        alert('Only PDF files are accepted')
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
                      showActionFeedback('Thesis draft uploaded successfully')
                    }}
                  />
                </label>
              )}
            </div>

            {project.thesis.length === 0 ? (
              <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '40px', textAlign: 'center', color: colors.secondaryText }}>
                <p style={{ fontSize: '16px', marginBottom: '8px' }}>No thesis drafts uploaded yet</p>
                <p style={{ fontSize: '13px' }}>Upload your first draft using the button above. Only PDF files are accepted.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {project.thesis.map(draft => (
                  <div key={draft.id} style={{
                    backgroundColor: colors.card, borderRadius: '10px', padding: '15px 20px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    borderLeft: '4px solid ' + (draft.isFinal ? colors.accent : colors.border),
                  }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '14px' }}>📄 {draft.name}</p>
                        {draft.isFinal && <span style={{ backgroundColor: '#E8F5E9', color: '#2C7A4B', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold' }}>Final Draft</span>}
                        {!draft.isFinal && draft.isPrivate && <span style={{ backgroundColor: '#FFF3E0', color: '#E65100', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold' }}>Private</span>}
                      </div>
                      <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>Uploaded: {draft.uploadedAt}</p>
                    </div>
                    {isOwner && (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {!draft.isFinal && (
                          <button
                            onClick={() => updateProject(project.id, { thesis: project.thesis.map(t => ({ ...t, isFinal: t.id === draft.id, isPrivate: t.id !== draft.id })) })}
                            style={{ backgroundColor: colors.accent, color: 'white', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                          >
                            Set as Final
                          </button>
                        )}
                        <button
                          onClick={() => {
                            openDeleteConfirm({
                              title: 'Delete Thesis Draft?',
                              message: 'This action cannot be undone.',
                              note: `${draft.name} will be deleted from this project.`,
                              confirmText: 'Yes, Delete',
                              onConfirm: () => {
                                updateProject(project.id, { thesis: project.thesis.filter(t => t.id !== draft.id) })
                                showActionFeedback('Thesis draft deleted successfully')
                              },
                            })
                          }}
                          style={{ backgroundColor: '#FFEBEE', color: '#C62828', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  
      {actionFeedback && <ActionFeedback message={actionFeedback} />}

      {deleteConfirm && (
        <ConfirmDeleteModal
          title={deleteConfirm.title}
          message={deleteConfirm.message}
          note={deleteConfirm.note}
          confirmText={deleteConfirm.confirmText}
          onConfirm={confirmDeleteAction}
          onCancel={closeDeleteConfirm}
        />
      )}
    </>
  )
}



const ActionFeedback = ({ message }) => (
  <div style={actionFeedbackStyle}>
    ✓ {message}
  </div>
)

const actionFeedbackStyle = {
  position: 'fixed',
  top: '24px',
  right: '28px',
  zIndex: 10001,
  backgroundColor: '#E8F5E9',
  color: '#2C7A4B',
  border: '1px solid #B9E0C0',
  borderRadius: '10px',
  padding: '12px 18px',
  fontSize: '14px',
  fontWeight: 'bold',
  boxShadow: '0 8px 22px rgba(0,0,0,0.12)',
}

const ConfirmDeleteModal = ({ title, message, note, confirmText = 'Yes, Delete', onConfirm, onCancel }) => (
  <div style={confirmOverlayStyle}>
    <div style={confirmBoxStyle}>
      <h2 style={confirmTitleStyle}>{title}</h2>
      <p style={confirmMessageStyle}>{message}</p>
      {note && <p style={confirmNoteStyle}>{note}</p>}
      <div style={confirmButtonRowStyle}>
        <button type="button" onClick={onConfirm} style={confirmDangerButtonStyle}>
          {confirmText}
        </button>
        <button type="button" onClick={onCancel} style={confirmCancelButtonStyle}>
          Cancel
        </button>
      </div>
    </div>
  </div>
)

const confirmOverlayStyle = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.55)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 10000,
}

const confirmBoxStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  width: '100%',
  maxWidth: '420px',
  padding: '36px 34px 30px',
  textAlign: 'center',
  boxShadow: '0 16px 45px rgba(0,0,0,0.22)',
  border: '1px solid #E0D5C5',
}

const confirmTitleStyle = {
  color: colors.primary,
  margin: '0 0 14px 0',
  fontSize: '21px',
  fontWeight: 'bold',
}

const confirmMessageStyle = {
  color: colors.secondaryText,
  margin: '0 0 12px 0',
  fontSize: '14px',
  lineHeight: '1.6',
}

const confirmNoteStyle = {
  color: colors.secondaryText,
  margin: '0 0 22px 0',
  fontSize: '13px',
  lineHeight: '1.6',
}

const confirmButtonRowStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '10px',
  marginTop: '22px',
}

const confirmDangerButtonStyle = {
  backgroundColor: '#D32F2F',
  color: '#FFFFFF',
  border: 'none',
  borderRadius: '8px',
  padding: '11px 20px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
}

const confirmCancelButtonStyle = {
  backgroundColor: '#FFFFFF',
  color: colors.secondaryText,
  border: '1px solid #E0D5C5',
  borderRadius: '8px',
  padding: '11px 20px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
}

export default ProjectDetailsPage
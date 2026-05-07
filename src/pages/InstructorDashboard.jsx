import { useState } from 'react'
import { useAuth } from '../AuthContext'
import colors from '../colors'

function InstructorDashboard() {
  const { currentUser } = useAuth()

  const [activeTab, setActiveTab] = useState('home')

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('instructor_profile')
    return saved
      ? JSON.parse(saved)
      : {
          biography: 'Experienced instructor specializing in software engineering and student project supervision.',
          researchInterests: 'Web Development, Artificial Intelligence, Databases, Human Computer Interaction',
          educationBackground: 'PhD in Computer Science, German University in Cairo',
        }
  })

  const [showPhotoMenu, setShowPhotoMenu] = useState(false)

  const [profileImage, setProfileImage] = useState(() => {
    return localStorage.getItem('instructor_profile_image') || ''
  })

  const [isEditing, setIsEditing] = useState(false)

  const [profileWarning, setProfileWarning] = useState('')

  const [courses, setCourses] = useState([
    { id: 1, name: 'Bachelor Project', linked: true, required: true },
    { id: 2, name: 'Software Engineering', linked: true, required: false },
    { id: 3, name: 'Database Systems', linked: false, required: false },
  ])

  const [newCourse, setNewCourse] = useState('')

  const [notifications, setNotifications] = useState([
    { id: 1, text: 'You are linked to Bachelor Project.', date: '2026-04-30', read: false },
    { id: 2, text: 'Complete your profile for better visibility.', date: '2026-04-29', read: false },
    { id: 3, text: 'New student project submitted for review.', date: '2026-04-28', read: true },
    { id: 4, text: 'A student portfolio is waiting for feedback.', date: '2026-04-27', read: true },
  ])

  const [studentProjects, setStudentProjects] = useState([
    {
      id: 1,
      title: 'AI Study Planner',
      student: 'Ahmed Ali',
      description: 'A web app that helps students organize lectures, deadlines, exams, and study sessions.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      course: 'Software Engineering',
      status: 'Submitted',
      comment: '',
      rating: '',
      flagged: false,
      flagReason: '',
      tasks: [
        { id: 1, title: 'UI Design', description: 'Create the dashboard interface', feedback: '' },
        { id: 2, title: 'Login Feature', description: 'Build login and registration pages', feedback: 'Good validation, but add error messages for weak passwords.' },
      ],
    },
    {
      id: 2,
      title: 'GUC Lost & Found System',
      student: 'Mariam Hassan',
      description: 'A campus platform where students can report lost and found items and contact each other.',
      technologies: ['React', 'Firebase'],
      course: 'Database Systems',
      status: 'Reviewed',
      comment: 'Good idea and clean interface. Add better search filters and item categories.',
      rating: '4',
      flagged: false,
      flagReason: '',
      tasks: [
        { id: 1, title: 'Database Schema', description: 'Design tables for lost and found items', feedback: '' },
        { id: 2, title: 'Search Filters', description: 'Add search by item type and location', feedback: 'Filters are useful. Add category and date filters too.' },
      ],
    },
    {
      id: 3,
      title: 'Internship Tracker',
      student: 'Omar Khaled',
      description: 'A dashboard that allows students to track internship applications and company responses.',
      technologies: ['JavaScript', 'Express', 'SQL'],
      course: 'Bachelor Project',
      status: 'Submitted',
      comment: '',
      rating: '',
      flagged: false,
      flagReason: '',
      tasks: [
        { id: 1, title: 'Application Dashboard', description: 'Show internship application status', feedback: '' },
        { id: 2, title: 'Company Response Tracker', description: 'Track company replies and deadlines', feedback: '' },
      ],
    },
  ])

  const [editingProjectId, setEditingProjectId] = useState(null)

  const [projectReviewForm, setProjectReviewForm] = useState({
    comment: '',
    rating: '',
  })

  const [flaggingProjectId, setFlaggingProjectId] = useState(null)
  const [flagReason, setFlagReason] = useState('')

  const [newTaskForms, setNewTaskForms] = useState({})
  const [editingTask, setEditingTask] = useState(null)
  const [editTaskForm, setEditTaskForm] = useState({ title: '', description: '' })
  const [editingTaskFeedback, setEditingTaskFeedback] = useState(null)
  const [taskFeedbackForm, setTaskFeedbackForm] = useState('')

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    })
  }

  const handleSave = () => {
    if (!profile.biography.trim() || !profile.researchInterests.trim() || !profile.educationBackground.trim()) {
      setProfileWarning('Please add Biography, Research Interests, and Education Background before saving.')
      return
    }

    localStorage.setItem('instructor_profile', JSON.stringify(profile))
    setProfileWarning('')
    setIsEditing(false)
  }

  const handleEdit = () => {
    setProfileWarning('')
    setIsEditing(true)
  }

  const handleRemove = () => {
    localStorage.removeItem('instructor_profile')
    setProfile({
      biography: '',
      researchInterests: '',
      educationBackground: '',
    })
    setProfileWarning('Profile information was deleted. Biography, Research Interests, and Education Background must be added again.')
    setIsEditing(true)
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()

    reader.onloadend = () => {
      localStorage.setItem('instructor_profile_image', reader.result)
      setProfileImage(reader.result)
      setShowPhotoMenu(false)
    }

    reader.readAsDataURL(file)
  }

  const viewPhoto = () => {
    if (!profileImage) return alert('No photo uploaded')
    window.open(profileImage, '_blank')
  }

  const deletePhoto = () => {
    localStorage.removeItem('instructor_profile_image')
    setProfileImage('')
    setShowPhotoMenu(false)
  }

  const toggleReadStatus = (id) => {
    const updated = notifications.map(n =>
      n.id === id ? { ...n, read: !n.read } : n
    )
    setNotifications(updated)
  }

  const toggleCourseLink = (id) => {
    const updated = courses.map(c =>
      c.id === id ? { ...c, linked: !c.linked } : c
    )
    setCourses(updated)
  }

  const addCourse = () => {
    if (!newCourse.trim()) return

    setCourses([
      ...courses,
      { id: Date.now(), name: newCourse, linked: true, required: false },
    ])

    setNewCourse('')
  }

  const startReview = (project) => {
    setEditingProjectId(project.id)
    setProjectReviewForm({
      comment: project.comment || '',
      rating: project.rating || '',
    })
  }

  const saveProjectReview = (projectId) => {
    if (!projectReviewForm.comment.trim() || !projectReviewForm.rating) {
      alert('Please add both a comment and a rating')
      return
    }

    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            comment: projectReviewForm.comment,
            rating: projectReviewForm.rating,
            status: project.flagged ? 'Flagged' : 'Reviewed',
          }
        : project
    )

    setStudentProjects(updated)
    setEditingProjectId(null)
    setProjectReviewForm({ comment: '', rating: '' })
  }

  const removeProjectReview = (projectId) => {
    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            comment: '',
            rating: '',
            status: project.flagged ? 'Flagged' : 'Submitted',
          }
        : project
    )

    setStudentProjects(updated)
    setEditingProjectId(null)
    setProjectReviewForm({ comment: '', rating: '' })
  }

  const startFlagProject = (project) => {
    setFlaggingProjectId(project.id)
    setFlagReason(project.flagReason || '')
  }

  const saveProjectFlag = (projectId) => {
    if (!flagReason.trim()) {
      alert('Please write why this project violates university rules')
      return
    }

    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            flagged: true,
            flagReason: flagReason,
            status: 'Flagged',
          }
        : project
    )

    setStudentProjects(updated)
    setFlaggingProjectId(null)
    setFlagReason('')
  }

  const removeProjectFlag = (projectId) => {
    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            flagged: false,
            flagReason: '',
            status: project.comment ? 'Reviewed' : 'Submitted',
          }
        : project
    )

    setStudentProjects(updated)
    setFlaggingProjectId(null)
    setFlagReason('')
  }


  const handleTaskInputChange = (projectId, field, value) => {
    setNewTaskForms({
      ...newTaskForms,
      [projectId]: {
        ...(newTaskForms[projectId] || { title: '', description: '' }),
        [field]: value,
      },
    })
  }

  const addTask = (projectId) => {
    const form = newTaskForms[projectId] || { title: '', description: '' }

    if (!form.title.trim()) {
      alert('Please enter a task title')
      return
    }

    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            tasks: [
              ...(project.tasks || []),
              {
                id: Date.now(),
                title: form.title,
                description: form.description,
                feedback: '',
              },
            ],
          }
        : project
    )

    setStudentProjects(updated)
    setNewTaskForms({
      ...newTaskForms,
      [projectId]: { title: '', description: '' },
    })
  }

  const deleteTask = (projectId, taskId) => {
    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            tasks: (project.tasks || []).filter(task => task.id !== taskId),
          }
        : project
    )

    setStudentProjects(updated)

    if (editingTask?.projectId === projectId && editingTask?.taskId === taskId) {
      setEditingTask(null)
      setEditTaskForm({ title: '', description: '' })
    }

    if (editingTaskFeedback?.projectId === projectId && editingTaskFeedback?.taskId === taskId) {
      setEditingTaskFeedback(null)
      setTaskFeedbackForm('')
    }
  }

  const startEditTask = (projectId, task) => {
    setEditingTask({ projectId, taskId: task.id })
    setEditTaskForm({
      title: task.title || '',
      description: task.description || '',
    })
  }

  const saveEditedTask = (projectId, taskId) => {
    if (!editTaskForm.title.trim()) {
      alert('Please enter a task title')
      return
    }

    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            tasks: (project.tasks || []).map(task =>
              task.id === taskId
                ? {
                    ...task,
                    title: editTaskForm.title,
                    description: editTaskForm.description,
                  }
                : task
            ),
          }
        : project
    )

    setStudentProjects(updated)
    setEditingTask(null)
    setEditTaskForm({ title: '', description: '' })
  }

  const startTaskFeedback = (projectId, task) => {
    setEditingTaskFeedback({ projectId, taskId: task.id })
    setTaskFeedbackForm(task.feedback || '')
  }

  const saveTaskFeedback = (projectId, taskId) => {
    if (!taskFeedbackForm.trim()) {
      alert('Please write feedback before saving')
      return
    }

    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            tasks: (project.tasks || []).map(task =>
              task.id === taskId
                ? { ...task, feedback: taskFeedbackForm }
                : task
            ),
          }
        : project
    )

    setStudentProjects(updated)
    setEditingTaskFeedback(null)
    setTaskFeedbackForm('')
  }

  const removeTaskFeedback = (projectId, taskId) => {
    const updated = studentProjects.map(project =>
      project.id === projectId
        ? {
            ...project,
            tasks: (project.tasks || []).map(task =>
              task.id === taskId
                ? { ...task, feedback: '' }
                : task
            ),
          }
        : project
    )

    setStudentProjects(updated)
    setEditingTaskFeedback(null)
    setTaskFeedbackForm('')
  }

  const totalCourses = courses.length
  const linkedCourses = courses.filter(c => c.linked).length
  const unreadNotifications = notifications.filter(n => !n.read).length
  const completedProfileFields = Object.values(profile).filter(value => value.trim() !== '').length

  const menuItems = [
    { key: 'home', label: 'Home' },
    { key: 'profile', label: 'My Profile' },
    { key: 'courses', label: 'My Courses' },
    { key: 'student-projects', label: 'Student Projects' },
    { key: 'student-portfolios', label: 'Student Portfolios' },
    { key: 'messages', label: 'Messages' },
    { key: 'notifications', label: 'Notifications' },
    { key: 'settings', label: 'Settings' },
  ]

  const sidebarItem = {
    width: '100%',
    padding: '13px 16px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    color: colors.white,
    fontSize: '15px',
    background: 'transparent',
    border: 'none',
    textAlign: 'left',
  }

  const activeSidebarItem = {
    ...sidebarItem,
    backgroundColor: 'rgba(255,255,255,0.14)',
  }

  const statCard = {
    backgroundColor: colors.white,
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
    borderLeft: `5px solid ${colors.accent}`,
  }

  const inputStyle = {
    width: '100%',
    padding: '13px',
    borderRadius: '8px',
    border: `1px solid ${colors.border}`,
    marginBottom: '14px',
    boxSizing: 'border-box',
    backgroundColor: colors.white,
    outline: 'none',
  }

  const buttonStyle = {
    backgroundColor: colors.accent,
    color: colors.white,
    border: 'none',
    borderRadius: '8px',
    padding: '9px 16px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginRight: '8px',
  }

  const secondaryButtonStyle = {
    backgroundColor: colors.primary,
    color: colors.white,
    border: 'none',
    borderRadius: '8px',
    padding: '9px 16px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginRight: '8px',
  }

  const dangerButtonStyle = {
    backgroundColor: '#8B0000',
    color: colors.white,
    border: 'none',
    borderRadius: '8px',
    padding: '9px 16px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginRight: '8px',
  }

  const sectionCardStyle = {
    backgroundColor: colors.white,
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
    marginBottom: '20px',
  }

  const renderProfileSection = () => (
    <div style={sectionCardStyle}>
      <h2 style={{ color: colors.primary, fontSize: '28px', marginTop: 0 }}>
        Instructor Profile
      </h2>

      {profileWarning && (
        <div style={{
          backgroundColor: '#fff3cd',
          color: '#7a4b00',
          border: '1px solid #f0c36d',
          borderRadius: '10px',
          padding: '14px 16px',
          marginBottom: '16px',
          fontWeight: 'bold',
        }}>
          ⚠ {profileWarning}
        </div>
      )}

      {isEditing ? (
        <>
          <textarea
            name="biography"
            value={profile.biography}
            onChange={handleChange}
            placeholder="Biography"
            style={inputStyle}
          />

          <textarea
            name="researchInterests"
            value={profile.researchInterests}
            onChange={handleChange}
            placeholder="Research Interests"
            style={inputStyle}
          />

          <textarea
            name="educationBackground"
            value={profile.educationBackground}
            onChange={handleChange}
            placeholder="Education Background"
            style={inputStyle}
          />

          <button onClick={handleSave} style={buttonStyle}>Save</button>
          <button onClick={() => { setProfileWarning(''); setIsEditing(false) }} style={secondaryButtonStyle}>Cancel</button>
        </>
      ) : (
        <>
          <div style={{
            backgroundColor: colors.background,
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '18px',
            borderLeft: `5px solid ${colors.accent}`,
          }}>
            <h3 style={{ color: colors.primary, marginTop: 0, fontSize: '23px' }}>
              {currentUser?.firstName || 'Sara'} {currentUser?.lastName || 'Mohamed'}
            </h3>

            <p style={{ color: colors.secondaryText, marginBottom: '10px' }}>
              <b>Role:</b> Instructor
            </p>

            <p style={{ color: colors.text, lineHeight: '1.6' }}>
              <b>Biography:</b> {profile.biography || 'No biography added.'}
            </p>

            <p style={{ color: colors.text, lineHeight: '1.6' }}>
              <b>Research Interests:</b> {profile.researchInterests || 'No research interests added.'}
            </p>

            <p style={{ color: colors.text, lineHeight: '1.6', marginBottom: 0 }}>
              <b>Education Background:</b> {profile.educationBackground || 'No education background added.'}
            </p>
          </div>

          <button onClick={handleEdit} style={buttonStyle}>Edit</button>
          <button onClick={handleRemove} style={dangerButtonStyle}>Delete</button>
        </>
      )}
    </div>
  )

  const renderCoursesSection = () => (
    <div>
      <h2 style={{ color: colors.primary, fontSize: '30px', marginTop: 0 }}>
        My Courses
      </h2>

      <div style={sectionCardStyle}>
        <input
          value={newCourse}
          onChange={(e) => setNewCourse(e.target.value)}
          placeholder="New course"
          style={inputStyle}
        />

        <button onClick={addCourse} style={buttonStyle}>
          Add Course
        </button>
      </div>

      {courses.map(c => (
        <div
          key={c.id}
          style={{
            backgroundColor: colors.white,
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
            marginBottom: '15px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <h3 style={{ margin: '0 0 8px', color: colors.primary }}>
              {c.name}
            </h3>

            <p style={{ margin: 0, color: colors.secondaryText, fontSize: '14px' }}>
              Course
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <button
              onClick={() => toggleCourseLink(c.id)}
              style={{
                backgroundColor: c.linked ? '#eaf7ea' : '#ffecec',
                color: c.linked ? 'green' : 'red',
                border: c.linked ? '1px solid green' : '1px solid red',
                borderRadius: '8px',
                padding: '8px 14px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              {c.linked ? 'Linked' : 'Unlinked'}
            </button>

            <p style={{
              margin: '8px 0 0',
              color: colors.secondaryText,
              fontSize: '12px',
            }}>
              Click to {c.linked ? 'unlink' : 'link'}
            </p>
          </div>
        </div>
      ))}
    </div>
  )

  const renderNotificationsSection = () => (
    <div>
      <h2 style={{ color: colors.primary, fontSize: '30px', marginTop: 0 }}>
        Notifications
      </h2>

      {notifications.map(n => (
        <div
          key={n.id}
          onClick={() => toggleReadStatus(n.id)}
          style={{
            backgroundColor: colors.white,
            borderRadius: '12px',
            padding: '18px',
            marginBottom: '14px',
            boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
            cursor: 'pointer',
            borderLeft: n.read ? '5px solid #aaa' : `5px solid ${colors.accent}`,
          }}
        >
          <p style={{
            margin: '0 0 8px 0',
            color: colors.text,
            fontWeight: n.read ? 'normal' : 'bold',
          }}>
            {n.text}
          </p>

          <p style={{ margin: '0 0 6px 0', color: colors.secondaryText, fontSize: '13px' }}>
            {n.date}
          </p>

          <p style={{
            margin: 0,
            color: n.read ? colors.secondaryText : colors.accent,
            fontSize: '13px',
            fontWeight: 'bold',
          }}>
            {n.read ? 'Read' : 'Unread'}
          </p>
        </div>
      ))}
    </div>
  )

  const renderStudentProjectsSection = () => (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '15px',
      }}>
        <h2 style={{
          color: colors.primary,
          fontSize: '30px',
          margin: 0,
        }}>
          Student Projects
        </h2>

        <span style={{ color: colors.secondaryText, fontSize: '14px' }}>
          {studentProjects.length} Projects
        </span>
      </div>

      {studentProjects.map(project => (
        <div
          key={project.id}
          style={{
            backgroundColor: colors.white,
            borderRadius: '12px',
            padding: '22px',
            boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
            marginBottom: '18px',
            borderLeft: project.flagged
              ? '5px solid red'
              : project.status === 'Reviewed'
                ? '5px solid #69A87D'
                : `5px solid ${colors.accent}`,
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '20px',
          }}>
            <div>
              <h3 style={{
                margin: '0 0 8px',
                color: colors.primary,
                fontSize: '23px',
              }}>
                {project.title}
              </h3>

              <p style={{
                margin: '0 0 6px',
                color: colors.text,
                fontWeight: 'bold',
              }}>
                Student: {project.student}
              </p>

              <p style={{
                margin: '0 0 10px',
                color: colors.secondaryText,
                fontSize: '14px',
              }}>
                Course: {project.course}
              </p>

              <p style={{
                margin: '0 0 12px',
                color: colors.secondaryText,
                lineHeight: '1.5',
              }}>
                {project.description}
              </p>

              <div style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: '12px',
              }}>
                {project.technologies.map(tech => (
                  <span
                    key={tech}
                    style={{
                      backgroundColor: colors.background,
                      color: colors.secondaryText,
                      padding: '6px 12px',
                      borderRadius: '15px',
                      fontSize: '12px',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{
                backgroundColor: colors.background,
                borderRadius: '12px',
                padding: '16px',
                marginTop: '16px',
                marginBottom: '12px',
              }}>
                <h4 style={{
                  margin: '0 0 12px',
                  color: colors.primary,
                  fontSize: '18px',
                }}>
                  Project Tasks
                </h4>

                <p style={{ color: colors.secondaryText, fontSize: '13px', margin: '0 0 12px' }}>
                  These are dummy tasks uploaded by students. The instructor can add, edit, or remove feedback for each task.
                </p>

                {(project.tasks || []).length === 0 ? (
                  <p style={{ color: colors.secondaryText, margin: '0 0 12px' }}>
                    No student tasks uploaded yet.
                  </p>
                ) : (
                  (project.tasks || []).map(task => {
                    const isEditingTask = editingTask?.projectId === project.id && editingTask?.taskId === task.id
                    const isEditingFeedback = editingTaskFeedback?.projectId === project.id && editingTaskFeedback?.taskId === task.id

                    return (
                      <div
                        key={task.id}
                        style={{
                          backgroundColor: colors.white,
                          borderRadius: '10px',
                          padding: '14px',
                          marginBottom: '12px',
                          borderLeft: `4px solid ${colors.accent}`,
                        }}
                      >
                        {isEditingTask ? (
                          <div>
                            <input
                              value={editTaskForm.title}
                              onChange={(e) => setEditTaskForm({ ...editTaskForm, title: e.target.value })}
                              placeholder="Task title"
                              style={{
                                ...inputStyle,
                                marginBottom: '10px',
                              }}
                            />

                            <textarea
                              value={editTaskForm.description}
                              onChange={(e) => setEditTaskForm({ ...editTaskForm, description: e.target.value })}
                              placeholder="Task description"
                              style={{
                                ...inputStyle,
                                minHeight: '70px',
                              }}
                            />

                            <button onClick={() => saveEditedTask(project.id, task.id)} style={buttonStyle}>
                              Save Task
                            </button>

                            <button
                              onClick={() => {
                                setEditingTask(null)
                                setEditTaskForm({ title: '', description: '' })
                              }}
                              style={secondaryButtonStyle}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <>
                            <div style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'flex-start',
                              gap: '15px',
                            }}>
                              <div>
                                <p style={{
                                  margin: '0 0 6px',
                                  color: colors.primary,
                                  fontWeight: 'bold',
                                }}>
                                  {task.title}
                                </p>

                                <p style={{
                                  margin: '0 0 8px',
                                  color: colors.secondaryText,
                                  fontSize: '14px',
                                  lineHeight: '1.5',
                                }}>
                                  {task.description || 'No description added.'}
                                </p>

                                <p style={{
                                  margin: 0,
                                  color: colors.accent,
                                  fontSize: '12px',
                                  fontWeight: 'bold',
                                }}>
                                  Uploaded by student
                                </p>
                              </div>

                              <div style={{ display: 'flex', gap: '8px', whiteSpace: 'nowrap' }}>
                                <button
                                  onClick={() => startEditTask(project.id, task)}
                                  style={{
                                    ...secondaryButtonStyle,
                                    padding: '7px 12px',
                                    fontSize: '13px',
                                    marginRight: 0,
                                  }}
                                >
                                  Edit Task
                                </button>

                                <button
                                  onClick={() => deleteTask(project.id, task.id)}
                                  style={{
                                    ...dangerButtonStyle,
                                    padding: '7px 12px',
                                    fontSize: '13px',
                                    marginRight: 0,
                                  }}
                                >
                                  Delete Task
                                </button>
                              </div>
                            </div>

                            <div style={{
                              backgroundColor: colors.background,
                              borderRadius: '10px',
                              padding: '12px',
                              marginTop: '12px',
                            }}>
                              <p style={{
                                margin: '0 0 8px',
                                color: colors.primary,
                                fontWeight: 'bold',
                              }}>
                                Instructor Feedback
                              </p>

                              {isEditingFeedback ? (
                                <div>
                                  <textarea
                                    value={taskFeedbackForm}
                                    onChange={(e) => setTaskFeedbackForm(e.target.value)}
                                    placeholder="Write feedback for this task"
                                    style={{
                                      ...inputStyle,
                                      minHeight: '80px',
                                      marginBottom: '10px',
                                    }}
                                  />

                                  <button onClick={() => saveTaskFeedback(project.id, task.id)} style={buttonStyle}>
                                    Save Feedback
                                  </button>

                                  <button
                                    onClick={() => {
                                      setEditingTaskFeedback(null)
                                      setTaskFeedbackForm('')
                                    }}
                                    style={secondaryButtonStyle}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <>
                                  <p style={{
                                    margin: '0 0 10px',
                                    color: task.feedback ? colors.text : colors.secondaryText,
                                    fontSize: '14px',
                                    lineHeight: '1.5',
                                  }}>
                                    {task.feedback || 'No feedback added yet.'}
                                  </p>

                                  <button
                                    onClick={() => startTaskFeedback(project.id, task)}
                                    style={buttonStyle}
                                  >
                                    {task.feedback ? 'Edit Feedback' : 'Add Feedback'}
                                  </button>

                                  {task.feedback && (
                                    <button
                                      onClick={() => removeTaskFeedback(project.id, task.id)}
                                      style={secondaryButtonStyle}
                                    >
                                      Remove Feedback
                                    </button>
                                  )}
                                </>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    )
                  })
                )}

                <div style={{ marginTop: '14px' }}>
                  <input
                    value={(newTaskForms[project.id]?.title) || ''}
                    onChange={(e) => handleTaskInputChange(project.id, 'title', e.target.value)}
                    placeholder="Student task title"
                    style={{
                      ...inputStyle,
                      marginBottom: '10px',
                    }}
                  />

                  <textarea
                    value={(newTaskForms[project.id]?.description) || ''}
                    onChange={(e) => handleTaskInputChange(project.id, 'description', e.target.value)}
                    placeholder="Task description"
                    style={{
                      ...inputStyle,
                      minHeight: '70px',
                    }}
                  />

                  <button onClick={() => addTask(project.id)} style={buttonStyle}>
                    Add Student Task
                  </button>
                </div>
              </div>
            </div>

            <span style={{
              color: project.flagged
                ? 'red'
                : project.status === 'Reviewed'
                  ? 'green'
                  : colors.accent,
              fontWeight: 'bold',
              whiteSpace: 'nowrap',
            }}>
              {project.status}
            </span>
          </div>

          {project.flagged && flaggingProjectId !== project.id && (
            <div style={{
              backgroundColor: '#ffecec',
              padding: '16px',
              borderRadius: '10px',
              marginTop: '15px',
              borderLeft: '5px solid red',
            }}>
              <p style={{ margin: '0 0 8px', color: 'red', fontWeight: 'bold' }}>
                ⚠ Flagged for University Rules Violation
              </p>

              <p style={{ margin: '0 0 12px', color: colors.text }}>
                <b>Reason:</b> {project.flagReason}
              </p>

              <button onClick={() => startFlagProject(project)} style={buttonStyle}>
                Edit Flag
              </button>

              <button onClick={() => removeProjectFlag(project.id)} style={secondaryButtonStyle}>
                Remove Flag
              </button>
            </div>
          )}

          {flaggingProjectId === project.id && (
            <div style={{
              backgroundColor: '#fff5f5',
              padding: '16px',
              borderRadius: '10px',
              marginTop: '15px',
              borderLeft: '5px solid red',
            }}>
              <h4 style={{ marginTop: 0, color: 'red' }}>
                Flag Project
              </h4>

              <p style={{ color: colors.secondaryText, fontSize: '14px' }}>
                Flag this project if it violates university rules, such as plagiarism or inappropriate content.
              </p>

              <textarea
                placeholder="Write the reason for flagging this project"
                value={flagReason}
                onChange={(e) => setFlagReason(e.target.value)}
                style={{
                  ...inputStyle,
                  minHeight: '90px',
                }}
              />

              <button
                onClick={() => saveProjectFlag(project.id)}
                style={{
                  ...dangerButtonStyle,
                  backgroundColor: 'red',
                }}
              >
                Save Flag
              </button>

              <button
                onClick={() => {
                  setFlaggingProjectId(null)
                  setFlagReason('')
                }}
                style={secondaryButtonStyle}
              >
                Cancel
              </button>
            </div>
          )}

          {project.comment && editingProjectId !== project.id && (
            <div style={{
              backgroundColor: colors.background,
              padding: '16px',
              borderRadius: '10px',
              marginTop: '15px',
            }}>
              <p style={{ margin: '0 0 8px', color: colors.text }}>
                <b>Instructor Comment:</b> {project.comment}
              </p>

              <p style={{ margin: '0 0 12px', color: colors.text }}>
                <b>Rating:</b> {project.rating}/5 ⭐
              </p>

              <button onClick={() => startReview(project)} style={buttonStyle}>
                Edit Comment
              </button>

              <button onClick={() => removeProjectReview(project.id)} style={secondaryButtonStyle}>
                Remove Comment
              </button>
            </div>
          )}

          {editingProjectId === project.id && (
            <div style={{ marginTop: '15px' }}>
              <textarea
                placeholder="Write your comment about this project"
                value={projectReviewForm.comment}
                onChange={(e) =>
                  setProjectReviewForm({
                    ...projectReviewForm,
                    comment: e.target.value,
                  })
                }
                style={{
                  ...inputStyle,
                  minHeight: '90px',
                }}
              />

              <select
                value={projectReviewForm.rating}
                onChange={(e) =>
                  setProjectReviewForm({
                    ...projectReviewForm,
                    rating: e.target.value,
                  })
                }
                style={inputStyle}
              >
                <option value="">Select Rating</option>
                <option value="1">1 / 5</option>
                <option value="2">2 / 5</option>
                <option value="3">3 / 5</option>
                <option value="4">4 / 5</option>
                <option value="5">5 / 5</option>
              </select>

              <button onClick={() => saveProjectReview(project.id)} style={buttonStyle}>
                Save Review
              </button>

              <button
                onClick={() => {
                  setEditingProjectId(null)
                  setProjectReviewForm({ comment: '', rating: '' })
                }}
                style={secondaryButtonStyle}
              >
                Cancel
              </button>
            </div>
          )}

          <div style={{ marginTop: '15px' }}>
            {!project.comment && editingProjectId !== project.id && (
              <button onClick={() => startReview(project)} style={buttonStyle}>
                Add Comment & Rating
              </button>
            )}

            {!project.flagged && flaggingProjectId !== project.id && (
              <button onClick={() => startFlagProject(project)} style={dangerButtonStyle}>
                Flag Project
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )

  const renderPlaceholderSection = (title, text) => (
    <div style={sectionCardStyle}>
      <h2 style={{ color: colors.primary, marginTop: 0 }}>{title}</h2>
      <p style={{ color: colors.secondaryText }}>{text}</p>
    </div>
  )

  const renderHomeContent = () => (
    <>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '35px',
      }}>
        <div style={statCard}>
          <h2 style={{ margin: 0, fontSize: '34px', color: colors.primary }}>{totalCourses}</h2>
          <p style={{ margin: '8px 0 0', color: colors.secondaryText }}>Total Courses</p>
        </div>

        <div style={{ ...statCard, borderLeft: '5px solid #69A87D' }}>
          <h2 style={{ margin: 0, fontSize: '34px', color: colors.primary }}>{linkedCourses}</h2>
          <p style={{ margin: '8px 0 0', color: colors.secondaryText }}>Linked Courses</p>
        </div>

        <div style={statCard}>
          <h2 style={{ margin: 0, fontSize: '34px', color: colors.primary }}>{unreadNotifications}</h2>
          <p style={{ margin: '8px 0 0', color: colors.secondaryText }}>Unread Notifications</p>
        </div>

        <div style={{ ...statCard, borderLeft: '5px solid #9A7BC2' }}>
          <h2 style={{ margin: 0, fontSize: '34px', color: colors.primary }}>{completedProfileFields}/3</h2>
          <p style={{ margin: '8px 0 0', color: colors.secondaryText }}>Profile Completed</p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '25px',
        alignItems: 'start',
      }}>
        <div>
          {renderProfileSection()}

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '15px',
          }}>
            <h2 style={{
              color: colors.primary,
              fontSize: '30px',
              margin: 0,
            }}>
              My Courses
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span
                onClick={() => setActiveTab('courses')}
                style={{
                  color: colors.secondaryText,
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                View All →
              </span>

              <button
                onClick={() => setActiveTab('courses')}
                style={{
                  backgroundColor: colors.accent,
                  color: colors.white,
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 14px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '13px',
                }}
              >
                Edit
              </button>
            </div>
          </div>

          {courses.map(c => (
            <div
              key={c.id}
              style={{
                backgroundColor: colors.white,
                borderRadius: '12px',
                padding: '20px',
                boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
                marginBottom: '15px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 8px', color: colors.primary }}>
                  {c.name}
                </h3>

                <p style={{ margin: 0, color: colors.secondaryText, fontSize: '14px' }}>
                  Course
                </p>
              </div>

              <p style={{
                color: c.linked ? 'green' : 'red',
                fontWeight: 'bold',
                margin: 0,
              }}>
                {c.linked ? 'Linked' : 'Unlinked'}
              </p>
            </div>
          ))}
        </div>

        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '15px',
          }}>
            <h2 style={{
              color: colors.primary,
              fontSize: '30px',
              margin: 0,
            }}>
              Notifications
            </h2>

            <span
              onClick={() => setActiveTab('notifications')}
              style={{
                color: colors.secondaryText,
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              View All →
            </span>
          </div>

          {notifications.map(n => (
            <div
              key={n.id}
              onClick={() => toggleReadStatus(n.id)}
              style={{
                backgroundColor: colors.white,
                borderRadius: '12px',
                padding: '18px',
                marginBottom: '14px',
                boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                borderLeft: n.read ? '5px solid #aaa' : `5px solid ${colors.accent}`,
              }}
            >
              <p style={{
                margin: '0 0 8px 0',
                color: colors.text,
                fontWeight: n.read ? 'normal' : 'bold',
              }}>
                {n.text}
              </p>

              <p style={{ margin: '0 0 6px 0', color: colors.secondaryText, fontSize: '13px' }}>
                {n.date}
              </p>

              <p style={{
                margin: 0,
                color: n.read ? colors.secondaryText : colors.accent,
                fontSize: '13px',
                fontWeight: 'bold',
              }}>
                {n.read ? 'Read' : 'Unread'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  )

  const renderMainContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHomeContent()
      case 'profile':
        return renderProfileSection()
      case 'courses':
        return renderCoursesSection()
      case 'notifications':
        return renderNotificationsSection()
      case 'student-projects':
        return renderStudentProjectsSection()
      case 'student-portfolios':
        return renderPlaceholderSection('Student Portfolios', 'This section is clickable now. You can later add the student portfolios content here.')
      case 'messages':
        return renderPlaceholderSection('Messages', 'This section is clickable now. You can later add the messages content here.')
      case 'settings':
        return renderPlaceholderSection('Settings', 'This section is clickable now. You can later add the settings content here.')
      default:
        return renderHomeContent()
    }
  }

  const getPageTitle = () => {
    switch (activeTab) {
      case 'home':
        return 'Instructor Dashboard'
      case 'profile':
        return 'My Profile'
      case 'courses':
        return 'My Courses'
      case 'student-projects':
        return 'Student Projects'
      case 'student-portfolios':
        return 'Student Portfolios'
      case 'messages':
        return 'Messages'
      case 'notifications':
        return 'Notifications'
      case 'settings':
        return 'Settings'
      default:
        return 'Instructor Dashboard'
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: colors.background }}>
      {/* TOP NAVBAR */}
      <div style={{
        height: '75px',
        backgroundColor: colors.primary,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 45px',
        color: colors.white,
      }}>
        <h2 style={{ color: colors.accent, margin: 0, fontSize: '28px' }}>
          GUCHub
        </h2>

        <div style={{ display: 'flex', gap: '35px', fontWeight: 'bold' }}>
          <span>Projects</span>
          <span>Portfolios</span>
          <span>Internships</span>
        </div>

        <button style={{
          backgroundColor: colors.accent,
          color: colors.white,
          border: 'none',
          padding: '10px 24px',
          borderRadius: '7px',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}>
          Login
        </button>
      </div>

      <div style={{ display: 'flex' }}>
        {/* LEFT SIDEBAR */}
        <aside style={{
          width: '280px',
          minHeight: 'calc(100vh - 75px)',
          backgroundColor: colors.primary,
          color: colors.white,
          padding: '35px 25px',
          boxSizing: 'border-box',
        }}>
          <h1 style={{
            color: colors.accent,
            fontSize: '38px',
            marginBottom: '30px',
          }}>
            GUCHub
          </h1>

          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.12)',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            padding: '18px 0',
            marginBottom: '25px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ position: 'relative' }}>
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    style={{
                      width: '62px',
                      height: '62px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div style={{
                    width: '62px',
                    height: '62px',
                    borderRadius: '50%',
                    backgroundColor: colors.accent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '25px',
                  }}>
                    👨‍🏫
                  </div>
                )}

                <button
                  onClick={() => setShowPhotoMenu(!showPhotoMenu)}
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: '2px solid white',
                    backgroundColor: colors.white,
                    cursor: 'pointer',
                    fontSize: '11px',
                  }}
                >
                  ✎
                </button>

                {showPhotoMenu && (
                  <div style={{
                    position: 'absolute',
                    top: '70px',
                    left: 0,
                    background: colors.white,
                    color: colors.text,
                    padding: '12px',
                    borderRadius: '8px',
                    width: '170px',
                    zIndex: 20,
                    boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                  }}>
                    <label style={{ display: 'block', padding: '8px', cursor: 'pointer' }}>
                      Upload Photo
                      <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
                    </label>

                    <label style={{ display: 'block', padding: '8px', cursor: 'pointer' }}>
                      Take Photo
                      <input type="file" accept="image/*" capture="user" onChange={handleImageUpload} hidden />
                    </label>

                    <div onClick={viewPhoto} style={{ padding: '8px', cursor: 'pointer' }}>
                      View Photo
                    </div>

                    <div onClick={deletePhoto} style={{ padding: '8px', cursor: 'pointer', color: 'red' }}>
                      Delete Photo
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h3 style={{ margin: 0, fontSize: '18px' }}>
                  {currentUser?.firstName || 'Instructor'}
                </h3>
                <p style={{ margin: 0, fontSize: '14px' }}>Instructor</p>
              </div>
            </div>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {menuItems.map(item => (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                style={activeTab === item.key ? activeSidebarItem : sidebarItem}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main style={{
          flex: 1,
          padding: '28px 35px',
          boxSizing: 'border-box',
        }}>
          <div style={{
            height: '18px',
            backgroundColor: '#555',
            borderRadius: '6px',
            marginBottom: '25px',
          }} />

          <h1 style={{
            color: colors.primary,
            fontSize: '36px',
            margin: '0 0 6px 0',
          }}>
            {getPageTitle()}
          </h1>

          <p style={{ color: colors.secondaryText, marginBottom: '25px' }}>
            Welcome {currentUser?.firstName || 'Instructor'}
          </p>

          {renderMainContent()}
        </main>
      </div>
    </div>
  )
}

export default InstructorDashboard
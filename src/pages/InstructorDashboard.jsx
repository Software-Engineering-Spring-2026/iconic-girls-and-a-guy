import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import colors from '../colors'
import MessagesPage from './MessagesPage'
import { allProjects, allPortfolios, allInstructors, allCourses, allMajors } from '../data/searchDummyData'

const renderStars = (rating) => '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))

const allSkills = [
  'React', 'Node.js', 'MongoDB', 'Python', 'Java', 'MySQL',
  'TensorFlow', 'Flask', 'C++', 'Arduino', 'IoT', 'Vue.js',
  'Firebase', 'Solidity', 'Web3.js', 'Spring Boot', 'NLP', 'UI/UX Design'
]

const avatarColors = ['#C17F3E', '#2C7A4B', '#3F51B5', '#8E44AD', '#C0392B', '#16A085']

const getInitials = (name) =>
  name
    .replace('Dr. ', '')
    .replace('Eng. ', '')
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

const COURSE_CATALOG = [
  { code: 'CSEN401', name: 'Software Engineering', department: 'Computer Science', type: 'Course' },
  { code: 'CSEN501', name: 'Database Systems', department: 'Computer Science', type: 'Course' },
  { code: 'CSEN603', name: 'Computer Networks', department: 'Computer Science', type: 'Course' },
  { code: 'CSEN701', name: 'Operating Systems', department: 'Computer Science', type: 'Course' },
  { code: 'CSEN702', name: 'Machine Learning', department: 'Computer Science', type: 'Course' },
  { code: 'CSEN703', name: 'Artificial Intelligence', department: 'Computer Science', type: 'Course' },
  { code: 'DMET502', name: 'Internet Applications', department: 'Media Engineering', type: 'Course' },
  { code: 'DMET604', name: 'Computer Graphics', department: 'Media Engineering', type: 'Course' },
  { code: 'BP401', name: 'Bachelor Project', department: 'Faculty-wide', type: 'Bachelor Project' },
]

function InstructorDashboard() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(true)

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

  const [searchActiveTab, setSearchActiveTab] = useState('projects')
  const [projectQuery, setProjectQuery] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedInstructor, setSelectedInstructor] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [projectSort, setProjectSort] = useState('date_desc')
  const [selectedSearchProject, setSelectedSearchProject] = useState(null)

  const [portfolioQuery, setPortfolioQuery] = useState('')
  const [selectedMajor, setSelectedMajor] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('')
  const [portfolioSort, setPortfolioSort] = useState('projects_desc')
  const [selectedPortfolio, setSelectedPortfolio] = useState(null)

  const [instructorQuery, setInstructorQuery] = useState('')
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('')
  const [selectedInstructorDetail, setSelectedInstructorDetail] = useState(null)
  const [selectedRecommendedProject, setSelectedRecommendedProject] = useState(null)
  const [messageStartChatWith, setMessageStartChatWith] = useState(null)

  const [savedRecommendedProjectIds, setSavedRecommendedProjectIds] = useState(() => {
    return JSON.parse(localStorage.getItem('instructor_saved_recommended_projects') || '[]')
  })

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

  const [showSidebarPhotoMenu, setShowSidebarPhotoMenu] = useState(false)
  const [showProfilePhotoMenu, setShowProfilePhotoMenu] = useState(false)

  const [profileImage, setProfileImage] = useState(() => {
    return localStorage.getItem('instructor_profile_image') || ''
  })

  const [showPhotoModal, setShowPhotoModal] = useState(false)
  const [viewingPhoto, setViewingPhoto] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [cameraStream, setCameraStream] = useState(null)
  const cameraVideoRef = useRef(null)

  const [isEditing, setIsEditing] = useState(false)
  const [profileWarning, setProfileWarning] = useState('')

  const [courses, setCourses] = useState([
    { id: 1, code: 'BP401', name: 'Bachelor Project', linked: true, required: true },
    { id: 2, code: 'CSEN401', name: 'Software Engineering', linked: true, required: false },
    { id: 3, code: 'CSEN501', name: 'Database Systems', linked: false, required: false },
  ])

  const [courseCatalogQuery, setCourseCatalogQuery] = useState('')
  const [invitationFilter, setInvitationFilter] = useState('all')

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'invitation',
      message: 'Ahmed Ali sent you a project invitation for "AI Study Planner".',
      createdAt: '2026-04-30',
      read: false,
      target: 'invitations',
    },
    {
      id: 2,
      type: 'message',
      message: 'Omar Khaled sent you a private message about his bachelor project.',
      createdAt: '2026-04-29',
      read: false,
      target: 'messages',
      chatUser: {
        id: 3,
        name: 'Omar Khaled',
        email: 'omar.khaled@student.guc.edu.eg',
        role: 'Student',
        avatar: 'OK',
        firstMessage: 'Good morning Dr. Sara, I wanted to ask about the next step for my bachelor project review.',
      },
    },
    {
      id: 3,
      type: 'invitation',
      message: 'Mariam Hassan invited you to review "GUC Lost & Found System".',
      createdAt: '2026-04-27',
      read: true,
      target: 'invitations',
    },
    {
      id: 4,
      type: 'message',
      message: 'Dr. Khaled Nour sent you a private message.',
      createdAt: '2026-04-26',
      read: true,
      target: 'messages',
      chatUser: {
        id: 7,
        name: 'Dr. Khaled Nour',
        email: 'khaled.nour@guc.edu.eg',
        role: 'Course Instructor',
        avatar: 'KN',
        firstMessage: 'Hi Sara, can we coordinate on the bachelor project evaluation this week?',
      },
    },
  ])

  const [notificationFilter, setNotificationFilter] = useState('all')

  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem('instructor_notifications_enabled_' + (currentUser?.id || 'default'))
    return saved === null ? true : saved === 'true'
  })

  const [instructorInvitations, setInstructorInvitations] = useState([
    {
      id: 1,
      projectTitle: 'AI Study Planner',
      studentName: 'Ahmed Ali',
      studentEmail: 'ahmed.ali@student.guc.edu.eg',
      course: 'Software Engineering',
      message: 'I would like to invite you to supervise and review my course project.',
      createdAt: '2026-04-30',
      status: 'pending',
    },
    {
      id: 2,
      projectTitle: 'Internship Tracker',
      studentName: 'Omar Khaled',
      studentEmail: 'omar.khaled@student.guc.edu.eg',
      course: 'Bachelor Project',
      message: 'Can you please join as my bachelor project supervisor?',
      createdAt: '2026-04-28',
      status: 'pending',
    },
    {
      id: 3,
      projectTitle: 'GUC Lost & Found System',
      studentName: 'Mariam Hassan',
      studentEmail: 'mariam.hassan@student.guc.edu.eg',
      course: 'Database Systems',
      message: 'I invited you to review my database systems project.',
      createdAt: '2026-04-25',
      status: 'accepted',
    },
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
        {
          id: 1,
          title: 'UI Design',
          description: 'Create the dashboard interface',
          feedback: '',
        },
        {
          id: 2,
          title: 'Login Feature',
          description: 'Build login and registration pages',
          feedback: 'Good validation, but add error messages for weak passwords.',
        },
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
        {
          id: 1,
          title: 'Database Schema',
          description: 'Design tables for lost and found items',
          feedback: '',
        },
        {
          id: 2,
          title: 'Search Filters',
          description: 'Add search by item type and location',
          feedback: 'Filters are useful. Add category and date filters too.',
        },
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
        {
          id: 1,
          title: 'Application Dashboard',
          description: 'Show internship application status',
          feedback: '',
        },
        {
          id: 2,
          title: 'Company Response Tracker',
          description: 'Track company replies and deadlines',
          feedback: '',
        },
      ],
    },
  ])

  const [editingProjectId, setEditingProjectId] = useState(null)
  const [projectReviewForm, setProjectReviewForm] = useState({ comment: '', rating: '' })

  const [flaggingProjectId, setFlaggingProjectId] = useState(null)
  const [flagReason, setFlagReason] = useState('')

  const [newTaskForms, setNewTaskForms] = useState({})
  const [editingTask, setEditingTask] = useState(null)
  const [editTaskForm, setEditTaskForm] = useState({ title: '', description: '' })

  const [editingTaskFeedback, setEditingTaskFeedback] = useState(null)
  const [taskFeedbackForm, setTaskFeedbackForm] = useState('')
  const [selectedTaskProjectId, setSelectedTaskProjectId] = useState(null)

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

  const totalCourses = COURSE_CATALOG.length
  const linkedCourses = courses.filter(c => c.linked).length
  const unreadNotifications = notifications.filter(n => !n.read).length
  const pendingInvitations = instructorInvitations.filter(inv => inv.status === 'pending').length
  const completedProfileFields = Object.values(profile).filter(v => String(v).trim() !== '').length

  const recommendedProjects = [...allProjects]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)


  const instructorNames = allInstructors.map(i => i.name)

  const filteredProjects = allProjects
    .filter(p => {
      const matchesSearch =
        projectQuery === '' ||
        p.title.toLowerCase().includes(projectQuery.toLowerCase())

      const matchesCourse = selectedCourse === '' || p.course === selectedCourse
      const matchesInstructor = selectedInstructor === '' || p.instructor === selectedInstructor
      const matchesFrom = dateFrom === '' || p.createdAt >= dateFrom
      const matchesTo = dateTo === '' || p.createdAt <= dateTo

      return matchesSearch && matchesCourse && matchesInstructor && matchesFrom && matchesTo
    })
    .sort((a, b) => {
      if (projectSort === 'date_desc') return new Date(b.createdAt) - new Date(a.createdAt)
      if (projectSort === 'date_asc') return new Date(a.createdAt) - new Date(b.createdAt)
      if (projectSort === 'rating_desc') return b.rating - a.rating
      if (projectSort === 'rating_asc') return a.rating - b.rating
      return 0
    })

  const filteredPortfolios = allPortfolios
    .filter(p => {
      const matchesSearch =
        portfolioQuery === '' ||
        p.studentName.toLowerCase().includes(portfolioQuery.toLowerCase()) ||
        p.email.toLowerCase().includes(portfolioQuery.toLowerCase())

      const matchesMajor = selectedMajor === '' || p.major === selectedMajor
      const matchesSkill = selectedSkill === '' || p.skills.includes(selectedSkill)

      return matchesSearch && matchesMajor && matchesSkill
    })
    .sort((a, b) =>
      portfolioSort === 'projects_desc'
        ? b.projectCount - a.projectCount
        : a.projectCount - b.projectCount
    )

  const filteredInstructors = allInstructors.filter(inst => {
    const query = instructorQuery.trim().toLowerCase()

    const matchesSearch =
      query === '' ||
      inst.name.toLowerCase().includes(query) ||
      inst.email.toLowerCase().includes(query) ||
      inst.courses.some(course => course.toLowerCase().includes(query))

    const matchesCourse =
      selectedCourseFilter === '' ||
      inst.courses.includes(selectedCourseFilter)

    return matchesSearch && matchesCourse
  })

  const linkedCourseCodes = new Set(
    courses.filter(course => course.linked).map(course => course.code)
  )

  const filteredCourseCatalog = COURSE_CATALOG.filter(course => {
    const query = courseCatalogQuery.trim().toLowerCase()

    if (!query) return true

    return (
      course.name.toLowerCase().includes(query) ||
      course.code.toLowerCase().includes(query) ||
      course.department.toLowerCase().includes(query)
    )
  })

  const getCourseCatalogStatus = (course) => {
    return linkedCourseCodes.has(course.code) ? 'linked' : 'available'
  }

  const toggleSavedRecommendedProject = (id) => {
    const updated = savedRecommendedProjectIds.includes(id)
      ? savedRecommendedProjectIds.filter(projectId => projectId !== id)
      : [...savedRecommendedProjectIds, id]

    setSavedRecommendedProjectIds(updated)
    localStorage.setItem('instructor_saved_recommended_projects', JSON.stringify(updated))
  }

  const instructorName =
    `${currentUser?.firstName || 'Sara'} ${currentUser?.lastName || 'Mohamed'}`.trim()

  const instructorInitials =
    `${currentUser?.firstName?.[0] || 'S'}${currentUser?.lastName?.[0] || 'M'}`.toUpperCase()

  useEffect(() => {
    if (profileWarning) {
      showActionFeedback(profileWarning)
    }
  }, [profileWarning])

  const handleLogout = () => {
    logout?.()
    navigate('/login')
  }

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }

  const handleSaveProfile = () => {
    if (
      !profile.biography.trim() ||
      !profile.researchInterests.trim() ||
      !profile.educationBackground.trim()
    ) {
      setProfileWarning('Please add Biography, Research Interests, and Education Background before saving.')
      return
    }

    localStorage.setItem('instructor_profile', JSON.stringify(profile))
    setProfileWarning('')
    setIsEditing(false)
  }

  const handleEditProfile = () => {
    setProfileWarning('')
    setIsEditing(true)
  }

  const handleRemoveProfile = () => {
    openDeleteConfirm({
      title: 'Remove Profile Information?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Remove',
      onConfirm: () => {
        localStorage.removeItem('instructor_profile')
        setProfile({
          biography: '',
          researchInterests: '',
          educationBackground: '',
        })
        setProfileWarning('Profile information was deleted. Please add it again before saving.')
        showActionFeedback('Profile information deleted successfully')
        setIsEditing(true)
      },
    })
  }

  const saveProfileImage = (imageData) => {
    localStorage.setItem('instructor_profile_image', imageData)
    setProfileImage(imageData)
    setShowSidebarPhotoMenu(false)
    setShowProfilePhotoMenu(false)
    setShowPhotoModal(false)
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      e.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      saveProfileImage(reader.result)
      e.target.value = ''
    }

    reader.readAsDataURL(file)
  }

  const viewPhoto = () => {
    if (!profileImage) return
    setShowPhotoModal(false)
    setViewingPhoto(true)
  }

  const deletePhoto = () => {
    openDeleteConfirm({
      title: 'Remove Profile Photo?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Remove',
      onConfirm: () => {
        localStorage.removeItem('instructor_profile_image')
        setProfileImage('')
        setShowSidebarPhotoMenu(false)
        setShowProfilePhotoMenu(false)
        setShowPhotoModal(false)
        setViewingPhoto(false)
      },
    })
  }

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      setCameraStream(stream)
      setShowPhotoModal(false)
      setShowCamera(true)

      setTimeout(() => {
        if (cameraVideoRef.current) cameraVideoRef.current.srcObject = stream
      }, 100)
    } catch (error) {
      alert('Camera access was denied or is not available.')
    }
  }

  const closeCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop())
    }

    if (cameraVideoRef.current) cameraVideoRef.current.srcObject = null
    setCameraStream(null)
    setShowCamera(false)
  }

  const capturePhoto = () => {
    const video = cameraVideoRef.current
    if (!video) return

    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const context = canvas.getContext('2d')
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    const imageData = canvas.toDataURL('image/png')
    saveProfileImage(imageData)
    closeCamera()
  }

  const toggleReadStatus = (id) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ))
    showActionFeedback('Notification marked as read')
  }

  const markAllNotificationsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
    showActionFeedback('All notifications marked as read')
  }

  const markAllNotificationsUnread = () => {
    setNotifications(notifications.map(n => ({ ...n, read: false })))
    showActionFeedback('All notifications marked as unread')
  }

  const toggleAllNotificationsReadStatus = () => {
    const unreadCount = notifications.filter(n => !n.read).length

    if (unreadCount > 0) {
      markAllNotificationsRead()
    } else {
      markAllNotificationsUnread()
    }
  }

  const toggleNotifications = () => {
    const updated = !notificationsEnabled
    setNotificationsEnabled(updated)
    localStorage.setItem('instructor_notifications_enabled_' + (currentUser?.id || 'default'), String(updated))
    showActionFeedback(updated ? 'Notifications turned on' : 'Notifications turned off')
  }

  const getChatId = (user) => {
    if (!user) return null
    if (user.email) return `email-${user.email}`
    return `user-${user.id}`
  }

  const ensurePrivateMessageExists = (chatUser) => {
    if (!chatUser) return

    const storageUserKey = currentUser?.id || 'guest'
    const contactsStorageKey = `guchub_message_contacts_${storageUserKey}`
    const messagesStorageKey = `guchub_message_threads_${storageUserKey}`
    const chatId = getChatId(chatUser)

    const savedContacts = JSON.parse(localStorage.getItem(contactsStorageKey) || '[]')
    const savedMessages = JSON.parse(localStorage.getItem(messagesStorageKey) || '{}')

    const contactExists = savedContacts.some(contact =>
      contact.id === chatId ||
      contact.email === chatUser.email ||
      contact.name === chatUser.name
    )

    const contact = {
      id: chatId,
      name: chatUser.name,
      email: chatUser.email || '',
      role: chatUser.role || 'Student',
      avatar: chatUser.avatar || getInitials(chatUser.name),
      lastMessage: chatUser.firstMessage || 'Private message opened from notifications.',
      time: 'From notification',
      unread: 0,
    }

    const updatedContacts = contactExists
      ? savedContacts.map(existing =>
          existing.id === chatId || existing.email === chatUser.email || existing.name === chatUser.name
            ? { ...existing, ...contact, unread: 0 }
            : existing
        )
      : [contact, ...savedContacts]

    const existingMessages = savedMessages[chatId] || []
    const updatedMessages = existingMessages.length > 0
      ? existingMessages
      : [
          {
            id: Date.now(),
            from: 'them',
            text: chatUser.firstMessage || 'Hello Dr. Sara, I sent you a private message.',
            time: 'From notification',
          },
        ]

    localStorage.setItem(contactsStorageKey, JSON.stringify(updatedContacts))
    localStorage.setItem(messagesStorageKey, JSON.stringify({
      ...savedMessages,
      [chatId]: updatedMessages,
    }))
  }

  const startPrivateMessage = (user) => {
    if (!user) return

    const chatUser = {
      id: user.id || user.email || Date.now(),
      name: user.studentName || user.name || 'Platform User',
      email: user.email || '',
      role: user.role || (user.studentName ? 'Student' : 'Course Instructor'),
      avatar: user.avatar || getInitials(user.studentName || user.name || 'Platform User'),
      firstMessage: user.firstMessage || '',
    }

    ensurePrivateMessageExists(chatUser)
    setMessageStartChatWith(chatUser)
    setActiveTab('messages')
  }

  const handleNotificationClick = (notif) => {
    if (!notificationsEnabled) return

    toggleReadStatus(notif.id)

    if (notif.type === 'invitation') {
      setActiveTab('invitations')
      return
    }

    if (notif.type === 'message') {
      const chatUser = notif.chatUser || {
        id: 'message-user',
        name: 'Private Message Sender',
        email: 'message.sender@guc.edu.eg',
        role: 'Platform User',
        avatar: 'PM',
        firstMessage: notif.message || 'You received a private message.',
      }

      ensurePrivateMessageExists(chatUser)
      setMessageStartChatWith(chatUser)
      setActiveTab('messages')
    }
  }

  const getNotificationTypeInfo = (type) => {
    if (type === 'invitation') return { label: 'Invitation', bg: '#E3F2FD', color: '#1565C0' }
    if (type === 'message') return { label: 'Message', bg: '#EDE7F6', color: '#4527A0' }
    return { label: 'General', bg: colors.background, color: colors.secondaryText }
  }

  const handleAcceptInvitation = (id) => {
    setInstructorInvitations(instructorInvitations.map(inv =>
      inv.id === id ? { ...inv, status: 'accepted' } : inv
    ))
    showActionFeedback('Invitation accepted successfully')

    setNotifications([
      {
        id: Date.now(),
        text: 'You accepted a student project invitation.',
        date: new Date().toISOString().split('T')[0],
        read: false,
      },
      ...notifications,
    ])
  }

  const handleRejectInvitation = (id) => {
    setInstructorInvitations(instructorInvitations.map(inv =>
      inv.id === id ? { ...inv, status: 'rejected' } : inv
    ))
    showActionFeedback('Invitation rejected successfully')
  }

  const toggleCourseLink = (course) => {
    const existingCourse = courses.find(c => c.code === course.code)

    if (existingCourse) {
      setCourses(courses.map(c =>
        c.code === course.code ? { ...c, linked: !c.linked } : c
      ))
      return
    }

    setCourses([
      ...courses,
      {
        id: Date.now(),
        code: course.code,
        name: course.name,
        linked: true,
        required: false,
      },
    ])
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

    setStudentProjects(studentProjects.map(p =>
      p.id === projectId
        ? {
            ...p,
            comment: projectReviewForm.comment,
            rating: projectReviewForm.rating,
            status: p.flagged ? 'Flagged' : 'Reviewed',
          }
        : p
    ))

    setEditingProjectId(null)
    setProjectReviewForm({ comment: '', rating: '' })
  }

  const removeProjectReview = (projectId) => {
    openDeleteConfirm({
      title: 'Remove Project Review?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Remove',
      onConfirm: () => {
        setStudentProjects(studentProjects.map(p =>
          p.id === projectId
            ? {
                ...p,
                comment: '',
                rating: '',
                status: p.flagged ? 'Flagged' : 'Submitted',
              }
            : p
        ))

        setEditingProjectId(null)
        setProjectReviewForm({ comment: '', rating: '' })
      },
    })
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

    setStudentProjects(studentProjects.map(p =>
      p.id === projectId
        ? {
            ...p,
            flagged: true,
            flagReason,
            status: 'Flagged',
          }
        : p
    ))

    setFlaggingProjectId(null)
    setFlagReason('')
  }

  const removeProjectFlag = (projectId) => {
    openDeleteConfirm({
      title: 'Remove Project Flag?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Remove',
      onConfirm: () => {
        setStudentProjects(studentProjects.map(p =>
          p.id === projectId
            ? {
                ...p,
                flagged: false,
                flagReason: '',
                status: p.comment ? 'Reviewed' : 'Submitted',
              }
            : p
        ))

        setFlaggingProjectId(null)
        setFlagReason('')
      },
    })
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

    setStudentProjects(studentProjects.map(p =>
      p.id === projectId
        ? {
            ...p,
            tasks: [
              ...(p.tasks || []),
              {
                id: Date.now(),
                title: form.title,
                description: form.description,
                feedback: '',
              },
            ],
          }
        : p
    ))

    setNewTaskForms({
      ...newTaskForms,
      [projectId]: { title: '', description: '' },
    })
  }

  const deleteTask = (projectId, taskId) => {
    openDeleteConfirm({
      title: 'Delete Task?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Delete',
      onConfirm: () => {
        setStudentProjects(studentProjects.map(p =>
          p.id === projectId
            ? {
                ...p,
                tasks: (p.tasks || []).filter(t => t.id !== taskId),
              }
            : p
        ))

        if (editingTask?.projectId === projectId && editingTask?.taskId === taskId) {
          setEditingTask(null)
          setEditTaskForm({ title: '', description: '' })
        }

        if (editingTaskFeedback?.projectId === projectId && editingTaskFeedback?.taskId === taskId) {
          setEditingTaskFeedback(null)
          setTaskFeedbackForm('')
        }
      },
    })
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

    setStudentProjects(studentProjects.map(p =>
      p.id === projectId
        ? {
            ...p,
            tasks: (p.tasks || []).map(t =>
              t.id === taskId
                ? {
                    ...t,
                    title: editTaskForm.title,
                    description: editTaskForm.description,
                  }
                : t
            ),
          }
        : p
    ))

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

    setStudentProjects(studentProjects.map(p =>
      p.id === projectId
        ? {
            ...p,
            tasks: (p.tasks || []).map(t =>
              t.id === taskId
                ? { ...t, feedback: taskFeedbackForm }
                : t
            ),
          }
        : p
    ))

    setEditingTaskFeedback(null)
    setTaskFeedbackForm('')
  }

  const removeTaskFeedback = (projectId, taskId) => {
    setStudentProjects(studentProjects.map(p =>
      p.id === projectId
        ? {
            ...p,
            tasks: (p.tasks || []).map(t =>
              t.id === taskId
                ? { ...t, feedback: '' }
                : t
            ),
          }
        : p
    ))

    setEditingTaskFeedback(null)
    setTaskFeedbackForm('')
  }

  const getPageTitle = () => {
    if (activeTab === 'home') return 'Instructor Dashboard'
    if (activeTab === 'profile') return 'My Profile'
    if (activeTab === 'courses') return 'Courses'
    if (activeTab === 'student-projects') return 'Student Projects'
    if (activeTab === 'recommended') return selectedRecommendedProject ? 'Project Details' : 'Recommended Projects'
    if (activeTab === 'messages') return 'Messages'
    if (activeTab === 'notifications') return 'Notifications'
    if (activeTab === 'invitations') return 'Invitations'
    if (activeTab === 'search') {
      if (selectedSearchProject || selectedPortfolio || selectedInstructorDetail) return 'Search Details'
      return 'Search'
    }
    return 'Instructor Dashboard'
  }

  const getPageSubtitle = () => {
    if (activeTab === 'home') return `Welcome ${currentUser?.firstName || 'Instructor'}`
    if (activeTab === 'profile') return 'Manage your public instructor profile'
    if (activeTab === 'courses') return 'Manage your linked courses'
    if (activeTab === 'recommended') return selectedRecommendedProject ? 'View recommended project details' : 'Top-rated public projects from GUC students'
    if (activeTab === 'messages') return 'Chat with students and platform users'
    if (activeTab === 'notifications') return 'Project invitation and private message alerts'
    if (activeTab === 'invitations') return 'Accept or reject student project invitations'
    if (activeTab === 'search') return 'Discover projects, portfolios, and instructors across GUC'
    return `Welcome ${currentUser?.firstName || 'Instructor'}`
  }

  const renderHomeSection = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

    const recentStudentProjects = studentProjects.slice(0, 3)
    const recentNotifs = notifications.slice(0, 4)
    const reviewedProjects = studentProjects.filter(p => p.status === 'Reviewed').length
    const flaggedProjects = studentProjects.filter(p => p.flagged).length

    const stats = [
      {
        label: 'Linked Courses',
        value: linkedCourses,
        sub: linkedCourses === 1 ? 'course linked' : 'courses linked',
        color: colors.accent,
        onClick: () => setActiveTab('courses'),
      },
      {
        label: 'Projects Reviewed',
        value: reviewedProjects + '/' + studentProjects.length,
        sub: studentProjects.length > 0 ? Math.round((reviewedProjects / studentProjects.length) * 100) + '% reviewed' : 'No projects yet',
        color: '#2C7A4B',
        onClick: () => setActiveTab('student-projects'),
      },
      {
        label: 'Notifications',
        value: notificationsEnabled ? unreadNotifications : 'Off',
        sub: notificationsEnabled ? (unreadNotifications > 0 ? 'unread notifications' : 'all caught up!') : 'notifications disabled',
        color: !notificationsEnabled ? '#8A7B6F' : unreadNotifications > 0 ? '#C62828' : '#2C7A4B',
        onClick: () => setActiveTab('notifications'),
      },
      {
        label: 'Invitations',
        value: pendingInvitations,
        sub: pendingInvitations === 1 ? 'pending invitation' : 'pending invitations',
        color: pendingInvitations > 0 ? '#1565C0' : '#2C7A4B',
        onClick: () => setActiveTab('invitations'),
      },
    ]

    const quickActions = [
      { label: 'My Courses', color: colors.primary, onClick: () => setActiveTab('courses') },
      { label: 'Review Projects', color: '#2C7A4B', onClick: () => setActiveTab('student-projects') },
      { label: 'Recommended', color: '#4527A0', onClick: () => setActiveTab('recommended') },
      { label: 'Invitations', color: '#1565C0', onClick: () => setActiveTab('invitations') },
      { label: 'Messages', color: '#6A1B9A', onClick: () => setActiveTab('messages') },
      { label: 'Search', color: colors.accent, onClick: () => setActiveTab('search') },
    ]

    return (
      <div style={{ margin: 0 }}>
        <div style={homeHeroStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {profileImage ? (
              <img
                src={profileImage}
                alt="Instructor"
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid ' + colors.accent,
                }}
              />
            ) : (
              <div style={homeHeroAvatar}>
                {instructorInitials}
              </div>
            )}

            <div>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0 0 4px 0', fontSize: '14px' }}>
                {greeting},
              </p>

              <h1 style={{ color: 'white', margin: '0 0 4px 0', fontSize: '26px', fontWeight: 'bold' }}>
                {instructorName}
              </h1>

              <p style={{ color: 'rgba(255,255,255,0.6)', margin: 0, fontSize: '13px' }}>
                Course Instructor • {currentUser?.email || 'instructor@guc.edu.eg'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('student-projects')}
              style={homeHeroPrimaryBtn}
            >
              Review Projects
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              style={homeHeroOutlineBtn}
            >
              View Profile
            </button>
          </div>
        </div>

        <div style={{ padding: '30px 40px' }}>
          {flaggedProjects > 0 && (
            <div style={homeDangerBanner}>
              <p style={{ color: '#C62828', margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                {flaggedProjects} student project{flaggedProjects > 1 ? 's are' : ' is'} currently flagged and may need follow-up
              </p>

              <button
                onClick={() => setActiveTab('student-projects')}
                style={homeDangerButton}
              >
                View Projects
              </button>
            </div>
          )}

          {pendingInvitations > 0 && (
            <div style={homeInfoBanner}>
              <p style={{ color: '#1565C0', margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                You have {pendingInvitations} pending project invitation{pendingInvitations > 1 ? 's' : ''}
              </p>

              <button
                onClick={() => setActiveTab('invitations')}
                style={homeInfoButton}
              >
                View Invitations
              </button>
            </div>
          )}

          <div style={homeStatsRow}>
            {stats.map((stat, i) => (
              <div
                key={i}
                onClick={stat.onClick}
                style={{ ...homeStatCard, borderTop: '3px solid ' + stat.color }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
                  <span style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold' }}>{stat.value}</span>
                </div>

                <p style={{ color: colors.primary, margin: '0 0 3px 0', fontWeight: 'bold', fontSize: '14px' }}>
                  {stat.label}
                </p>

                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>

          <div style={homeMainGrid}>
            <div style={homePanelCard}>
              <div style={homePanelHeader}>
                <h2 style={homePanelTitle}>Recent Student Projects</h2>

                <button
                  onClick={() => setActiveTab('student-projects')}
                  style={homeViewAllBtn}
                >
                  View All →
                </button>
              </div>

              {recentStudentProjects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <p style={{ color: colors.secondaryText, fontSize: '14px', marginBottom: '15px' }}>No student projects yet</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {recentStudentProjects.map(project => {
                    const feedbackCount = (project.tasks || []).filter(t => t.feedback && t.feedback.trim()).length
                    const totalTaskCount = (project.tasks || []).length

                    return (
                      <div
                        key={project.id}
                        onClick={() => setActiveTab('student-projects')}
                        style={{
                          ...homeProjectItem,
                          borderLeft: '3px solid ' + (project.flagged ? '#C62828' : colors.accent),
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                          <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                            {project.title}
                          </p>

                          <div style={{ display: 'flex', gap: '5px', flexShrink: 0, marginLeft: '10px' }}>
                            <span style={homeStatusBadge(project.status)}>
                              {project.status}
                            </span>

                            {project.flagged && (
                              <span style={{ backgroundColor: '#FFEBEE', color: '#C62828', padding: '1px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                                Flagged
                              </span>
                            )}
                          </div>
                        </div>

                        <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '12px' }}>
                          {project.course} • {project.student}
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ display: 'flex', gap: '12px' }}>
                            <span style={{ color: colors.secondaryText, fontSize: '12px' }}>
                              {feedbackCount}/{totalTaskCount} task feedback
                            </span>

                            {project.rating && (
                              <span style={{ color: colors.accent, fontSize: '12px', fontWeight: 'bold' }}>
                                {project.rating}/5
                              </span>
                            )}
                          </div>
                        </div>

                        {totalTaskCount > 0 && (
                          <div style={{ backgroundColor: colors.border, borderRadius: '10px', height: '4px', marginTop: '8px', overflow: 'hidden' }}>
                            <div style={{ width: Math.round((feedbackCount / totalTaskCount) * 100) + '%', height: '100%', backgroundColor: '#2C7A4B', borderRadius: '10px' }} />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div style={homePanelCard}>
              <div style={homePanelHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h2 style={homePanelTitle}>Recent Notifications</h2>

                  {notificationsEnabled && unreadNotifications > 0 && (
                    <span style={homeUnreadBadge}>
                      {unreadNotifications}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setActiveTab('notifications')}
                  style={homeViewAllBtn}
                >
                  View All →
                </button>
              </div>

              {recentNotifs.length === 0 ? (
                <p style={{ color: colors.secondaryText, textAlign: 'center', fontSize: '14px' }}>No notifications yet</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {recentNotifs.map(notif => {
                    const typeInfo = getNotificationTypeInfo(notif.type)

                    return (
                      <div
                        key={notif.id}
                        onClick={() => handleNotificationClick(notif)}
                        style={{
                          ...homeNotifItem,
                          backgroundColor: notif.read ? colors.background : '#FDFAF5',
                          borderLeft: notif.read ? '3px solid transparent' : '3px solid ' + colors.accent,
                          cursor: notificationsEnabled ? 'pointer' : 'default',
                          opacity: notificationsEnabled ? 1 : 0.55,
                        }}
                        onMouseEnter={e => { if (notificationsEnabled) e.currentTarget.style.opacity = '0.8' }}
                        onMouseLeave={e => { if (notificationsEnabled) e.currentTarget.style.opacity = '1' }}
                      >
                        <div style={{ paddingTop: '4px', flexShrink: 0 }}>
                          {!notif.read && notificationsEnabled ? (
                            <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: colors.accent }} />
                          ) : (
                            <div style={{ width: '7px', height: '7px' }} />
                          )}
                        </div>

                        <div style={{ flex: 1 }}>
                          <p style={{ color: colors.text, margin: '0 0 5px 0', fontSize: '13px', fontWeight: notif.read || !notificationsEnabled ? 'normal' : 'bold' }}>
                            {notif.message}
                          </p>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: typeInfo.color, fontSize: '11px', fontWeight: 'bold' }}>
                              {typeInfo.label}
                            </span>

                            <span style={{ color: colors.secondaryText, fontSize: '11px' }}>
                              {notif.createdAt}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div style={homePanelCard}>
            <h2 style={{ color: colors.primary, fontSize: '16px', margin: '0 0 20px 0' }}>
              Quick Actions
            </h2>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {quickActions.map((action, i) => (
                <button
                  key={i}
                  onClick={action.onClick}
                  style={homeQuickActionBtn}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = action.color
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.borderColor = action.color
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = colors.background
                    e.currentTarget.style.color = colors.text
                    e.currentTarget.style.borderColor = colors.border
                  }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderProfileSection = () => {
    const linkedCoursesList = courses.filter(course => course.linked)

    return (
      <div style={{ maxWidth: '900px' }}>
        {profileWarning && (
          <div style={warningBox}>
            {profileWarning}
          </div>
        )}

        <div style={{ ...profileCard, padding: 0, overflow: 'visible' }}>
          <div
            style={{
              height: '130px',
              borderRadius: '12px 12px 0 0',
              background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
            }}
          />

          <div style={{ padding: '0 30px 25px', position: 'relative' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginBottom: '16px',
              }}
            >
              <div style={{ position: 'relative', marginTop: '-45px' }}>
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Instructor"
                    style={{
                      width: '90px',
                      height: '90px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '4px solid ' + colors.white,
                      backgroundColor: colors.accent,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '90px',
                      height: '90px',
                      borderRadius: '50%',
                      backgroundColor: colors.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '32px',
                      fontWeight: 'bold',
                      color: colors.white,
                      border: '4px solid ' + colors.white,
                    }}
                  >
                    {instructorInitials}
                  </div>
                )}

                <button
                  onClick={() => setShowPhotoModal(true)}
                  style={profilePhotoEditButton}
                  title="Edit profile photo"
                >
                  ✎
                </button>
              </div>

              {!isEditing ? (
                <button onClick={handleEditProfile} style={outlineActionButton}>
                  Edit Profile
                </button>
              ) : (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={handleSaveProfile} style={saveButton}>
                    Save
                  </button>

                  <button
                    onClick={() => {
                      setProfileWarning('')
                      setIsEditing(false)
                    }}
                    style={cancelButton}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <h2 style={{ color: colors.primary, margin: '0 0 3px 0', fontSize: '24px', fontWeight: 'bold' }}>
              {instructorName}
            </h2>

            <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '14px', fontWeight: '500' }}>
              Course Instructor
            </p>

            <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>
              {currentUser?.email || 'instructor@guc.edu.eg'} • German University in Cairo
            </p>
          </div>
        </div>

        <div style={profileCard}>
          <h3 style={profileSectionTitle}>Biography</h3>

          {isEditing ? (
            <textarea
              name="biography"
              value={profile.biography}
              onChange={handleChange}
              placeholder="Write a short biography about your teaching experience, supervision style, and academic background..."
              style={profileTextarea}
            />
          ) : (
            <p
              style={{
                color: profile.biography ? colors.text : colors.secondaryText,
                margin: 0,
                fontSize: '14px',
                lineHeight: '1.7',
                fontStyle: profile.biography ? 'normal' : 'italic',
              }}
            >
              {profile.biography || 'Add a biography to tell students about your teaching and supervision experience'}
            </p>
          )}
        </div>

        <div style={profileCard}>
          <h3 style={profileSectionTitle}>Research Interests</h3>

          {isEditing ? (
            <textarea
              name="researchInterests"
              value={profile.researchInterests}
              onChange={handleChange}
              placeholder="e.g. Artificial Intelligence, Software Architecture, Databases, Human Computer Interaction"
              style={profileTextarea}
            />
          ) : (
            <>
              {profile.researchInterests ? (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {profile.researchInterests.split(',').map((interest, index) => (
                    <span key={index} style={profileTag}>
                      {interest.trim()}
                    </span>
                  ))}
                </div>
              ) : (
                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>
                  No research interests added yet
                </p>
              )}
            </>
          )}
        </div>

        <div style={profileCard}>
          <h3 style={profileSectionTitle}>Education Background</h3>

          {isEditing ? (
            <textarea
              name="educationBackground"
              value={profile.educationBackground}
              onChange={handleChange}
              placeholder="e.g. PhD in Computer Science, German University in Cairo"
              style={profileTextarea}
            />
          ) : (
            <p
              style={{
                color: profile.educationBackground ? colors.text : colors.secondaryText,
                margin: 0,
                fontSize: '14px',
                lineHeight: '1.7',
                fontStyle: profile.educationBackground ? 'normal' : 'italic',
              }}
            >
              {profile.educationBackground || 'No education background added yet'}
            </p>
          )}
        </div>

        <div style={profileCard}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '18px',
            }}
          >
            <h3 style={{ ...profileSectionTitle, margin: 0 }}>
              Linked Courses
              <span style={{ color: colors.secondaryText, fontWeight: 'normal', fontSize: '14px', marginLeft: '8px' }}>
                ({linkedCoursesList.length})
              </span>
            </h3>

            <button
              onClick={() => setActiveTab('courses')}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: colors.accent,
                fontSize: '13px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              Manage Courses →
            </button>
          </div>

          {linkedCoursesList.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '25px 0', borderTop: '1px solid ' + colors.border }}>
              <p style={{ color: colors.secondaryText, fontSize: '14px', margin: '0 0 12px 0' }}>
                No linked courses yet
              </p>

              <button onClick={() => setActiveTab('courses')} style={saveButton}>
                Go to My Courses
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {linkedCoursesList.map((course) => (
                <div
                  key={course.id}
                  style={{
                    padding: '16px 0',
                    borderTop: '1px solid ' + colors.border,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '20px',
                  }}
                >
                  <div>
                    <h4 style={{ color: colors.primary, margin: '0 0 5px 0', fontSize: '15px', fontWeight: 'bold' }}>
                      {course.name}
                    </h4>

                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                      Course instructor / supervisor
                    </p>
                  </div>

                  <span
                    style={{
                      backgroundColor: '#EAF6EA',
                      color: '#2C7A4B',
                      padding: '5px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      border: '1px solid #B9E0C0',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Linked
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  const renderCoursesSection = () => {
  const linkedCoursesList = COURSE_CATALOG.filter(course =>
    linkedCourseCodes.has(course.code)
  )

  return (
    <div>
      {/* Table 1: My Linked Courses */}
      <div style={catalogCard}>
        <div style={catalogHeader}>
          <div>
            <h3 style={{ ...courseSectionTitle, margin: '0 0 6px 0' }}>
              My Linked Courses
            </h3>
          </div>

          <span style={courseCountBadge}>
            {linkedCoursesList.length} linked
          </span>
        </div>

        <div style={courseTableWrapper}>
          <div style={courseTableHeader}>
            <div>Course Code</div>
            <div>Course Name</div>
            <div>Department</div>
            <div>Status</div>
            <div style={{ textAlign: 'right' }}>Action</div>
          </div>

          {linkedCoursesList.length === 0 ? (
            <div style={emptyCoursesState}>
              You are not linked to any courses yet.
            </div>
          ) : (
            linkedCoursesList.map(course => (
              <div key={course.code} style={courseTableRow}>
                <div>
                  <span style={courseCodePill}>{course.code}</span>
                </div>

                <div>
                  <p style={{ color: colors.primary, margin: '0 0 4px 0', fontWeight: 'bold', fontSize: '14px' }}>
                    {course.name}
                  </p>

                  <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                    {course.type}
                  </p>
                </div>

                <div style={{ color: colors.secondaryText, fontSize: '13px' }}>
                  {course.department}
                </div>

                <div>
                  <span style={courseStatusBadge('linked')}>
                    Linked
                  </span>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <button
                    onClick={() => toggleCourseLink(course)}
                    style={catalogSecondaryButton}
                  >
                    Unlink
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Table 2: All Courses */}
      <div style={{ ...catalogCard, marginTop: '25px' }}>
        <div style={catalogHeader}>
          <div>
            <h3 style={{ ...courseSectionTitle, margin: '0 0 6px 0' }}>
              All Courses
            </h3>
          </div>

          <span style={courseCountBadge}>
            {COURSE_CATALOG.length} courses
          </span>
        </div>

        <input
          value={courseCatalogQuery}
          onChange={(e) => setCourseCatalogQuery(e.target.value)}
          placeholder="Search by course name, course code, or department..."
          style={catalogSearchInput}
        />

        <div style={courseTableWrapper}>
          <div style={courseTableHeader}>
            <div>Course Code</div>
            <div>Course Name</div>
            <div>Department</div>
            <div>Status</div>
            <div style={{ textAlign: 'right' }}>Action</div>
          </div>

          {filteredCourseCatalog.length === 0 ? (
            <div style={emptyCoursesState}>
              No courses found. Try another search.
            </div>
          ) : (
            filteredCourseCatalog.map(course => {
              const isLinked = linkedCourseCodes.has(course.code)

              return (
                <div key={course.code} style={courseTableRow}>
                  <div>
                    <span style={courseCodePill}>{course.code}</span>
                  </div>

                  <div>
                    <p style={{ color: colors.primary, margin: '0 0 4px 0', fontWeight: 'bold', fontSize: '14px' }}>
                      {course.name}
                    </p>

                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                      {course.type}
                    </p>
                  </div>

                  <div style={{ color: colors.secondaryText, fontSize: '13px' }}>
                    {course.department}
                  </div>

                  <div>
                    <span style={courseStatusBadge(isLinked ? 'linked' : 'available')}>
                      {isLinked ? 'Linked' : 'Not Linked'}
                    </span>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <button
                      onClick={() => toggleCourseLink(course)}
                      style={isLinked ? catalogSecondaryButton : catalogPrimaryButton}
                    >
                      {isLinked ? 'Unlink' : 'Link'}
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

  const renderStudentProjectsSection = () => {
    const selectedTaskProject = studentProjects.find(project => project.id === selectedTaskProjectId)

    const backButtonEvents = {
      onMouseEnter: e => {
        e.currentTarget.style.backgroundColor = colors.primary
        e.currentTarget.style.color = 'white'
        e.currentTarget.style.borderColor = colors.primary
      },
      onMouseLeave: e => {
        e.currentTarget.style.backgroundColor = colors.white
        e.currentTarget.style.color = colors.primary
        e.currentTarget.style.borderColor = colors.border
      },
    }

    if (selectedTaskProject) {
      return (
        <div>
          <button
            onClick={() => {
              setSelectedTaskProjectId(null)
              setEditingTaskFeedback(null)
              setTaskFeedbackForm('')
            }}
            style={studentProjectsBackButton}
            {...backButtonEvents}
          >
            ← Back to Student Projects
          </button>

          <div style={taskPageHeaderCard}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                <h2 style={{ color: colors.primary, margin: 0, fontSize: '24px' }}>
                  {selectedTaskProject.title}
                </h2>

                <span style={projectStatusBadge(selectedTaskProject)}>
                  {selectedTaskProject.flagged ? 'Flagged' : selectedTaskProject.status}
                </span>
              </div>

              <p style={{ color: colors.secondaryText, margin: '0 0 6px', fontSize: '14px' }}>
                {selectedTaskProject.course} • {selectedTaskProject.student}
              </p>

              <p style={{ color: colors.text, margin: 0, fontSize: '14px', lineHeight: '1.6' }}>
                Review each submitted task and add, edit, or remove task-level feedback.
              </p>
            </div>

            <div style={taskPageSummaryBox}>
              <span style={{ color: colors.accent, fontSize: '26px', fontWeight: 'bold' }}>
                {(selectedTaskProject.tasks || []).length}
              </span>
              <span style={{ color: colors.secondaryText, fontSize: '12px', fontWeight: 'bold' }}>
                Tasks
              </span>
            </div>
          </div>

          {(selectedTaskProject.tasks || []).length === 0 ? (
            <div style={emptyStudentProjectsBox}>
              <p style={{ color: colors.primary, fontSize: '16px', fontWeight: 'bold', margin: '0 0 6px' }}>
                No tasks submitted yet
              </p>
              <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
                Tasks will appear here once the student adds them to the project.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {selectedTaskProject.tasks.map((task, index) => {
                const isEditingThisFeedback =
                  editingTaskFeedback?.projectId === selectedTaskProject.id &&
                  editingTaskFeedback?.taskId === task.id

                return (
                  <div key={task.id} style={taskReviewCard}>
                    <div style={taskReviewTopRow}>
                      <div style={taskNumberBadge}>{index + 1}</div>

                      <div style={{ flex: 1 }}>
                        <h3 style={{ color: colors.primary, margin: '0 0 6px', fontSize: '17px' }}>
                          {task.title}
                        </h3>

                        <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', lineHeight: '1.6' }}>
                          {task.description || 'No task description added.'}
                        </p>
                      </div>
                    </div>

                    <div style={taskFeedbackPanel}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                        <h4 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>
                          Instructor Feedback
                        </h4>

                        {task.feedback && !isEditingThisFeedback && (
                          <span style={feedbackAddedBadge}>Feedback Added</span>
                        )}
                      </div>

                      {isEditingThisFeedback ? (
                        <>
                          <textarea
                            value={taskFeedbackForm}
                            onChange={(e) => setTaskFeedbackForm(e.target.value)}
                            placeholder="Write clear feedback for this task"
                            style={textareaStyle}
                          />

                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <button
                              onClick={() => saveTaskFeedback(selectedTaskProject.id, task.id)}
                              style={buttonStyle}
                            >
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
                        </>
                      ) : (
                        <>
                          <p
                            style={{
                              color: task.feedback ? colors.text : colors.secondaryText,
                              margin: '0 0 12px',
                              fontSize: '14px',
                              lineHeight: '1.6',
                              fontStyle: task.feedback ? 'normal' : 'italic',
                            }}
                          >
                            {task.feedback || 'No feedback added yet.'}
                          </p>

                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <button
                              onClick={() => startTaskFeedback(selectedTaskProject.id, task)}
                              style={buttonStyle}
                            >
                              {task.feedback ? 'Edit Feedback' : 'Add Feedback'}
                            </button>

                            {task.feedback && (
                              <button
                                onClick={() => removeTaskFeedback(selectedTaskProject.id, task.id)}
                                style={secondaryButtonStyle}
                              >
                                Remove Feedback
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )
    }

    return (
      <div>
        <div style={studentProjectsTopBar}>
          <span style={studentProjectsCountBadge}>
            {studentProjects.length} Projects
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {studentProjects.map(project => {
            const isReviewing = editingProjectId === project.id
            const isFlagging = flaggingProjectId === project.id
            const feedbackCount = (project.tasks || []).filter(task => task.feedback).length
            const taskCount = (project.tasks || []).length

            return (
              <div
                key={project.id}
                style={{
                  ...studentProjectListCard,
                  borderLeft: project.flagged
                    ? '5px solid #C62828'
                    : project.status === 'Reviewed'
                      ? '5px solid #2C7A4B'
                      : `5px solid ${colors.accent}`,
                }}
              >
                <div style={studentProjectCardHeader}>
                  <div style={{ flex: 1, minWidth: '260px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                      <h3 style={{ color: colors.primary, margin: 0, fontSize: '20px' }}>
                        {project.title}
                      </h3>

                      <span style={projectStatusBadge(project)}>
                        {project.flagged ? 'Flagged' : project.status}
                      </span>
                    </div>

                    <p style={projectMetaLine}>
                      <strong>Student:</strong> {project.student}
                    </p>

                    <p style={projectMetaLine}>
                      <strong>Course:</strong> {project.course}
                    </p>
                  </div>

                  <div style={projectMetricsGrid}>
                    <div style={projectMetricBox}>
                      <span style={projectMetricValue}>{taskCount}</span>
                      <span style={projectMetricLabel}>Tasks</span>
                    </div>

                    <div style={projectMetricBox}>
                      <span style={projectMetricValue}>{feedbackCount}/{taskCount || 0}</span>
                      <span style={projectMetricLabel}>Feedback</span>
                    </div>

                    <div style={projectMetricBox}>
                      <span style={projectMetricValue}>{project.rating || '—'}</span>
                      <span style={projectMetricLabel}>Rating</span>
                    </div>
                  </div>
                </div>

                <p style={projectDescriptionStyle}>
                  {project.description}
                </p>

                <div style={tagRow}>
                  {project.technologies.map(tech => (
                    <span key={tech} style={tagStyle}>
                      {tech}
                    </span>
                  ))}
                </div>

                {project.comment && (
                  <div style={feedbackBox}>
                    <p style={{ margin: '0 0 6px', color: colors.primary, fontWeight: 'bold' }}>
                      Project Review
                    </p>

                    <p style={{ margin: '0 0 4px', color: colors.text }}>
                      {project.comment}
                    </p>

                    <p style={{ margin: 0, color: colors.accent, fontWeight: 'bold' }}>
                      Rating: {project.rating}/5
                    </p>
                  </div>
                )}

                {project.flagged && (
                  <div style={flagBox}>
                    <p style={{ margin: '0 0 6px', color: '#C62828', fontWeight: 'bold' }}>
                      Flagged for University Rules Violation
                    </p>

                    <p style={{ margin: 0, color: colors.text }}>
                      <b>Reason:</b> {project.flagReason}
                    </p>
                  </div>
                )}

                {isReviewing && (
                  <div style={reviewBox}>
                    <h4 style={{ color: colors.primary, marginTop: 0 }}>
                      Review Project
                    </h4>

                    <textarea
                      value={projectReviewForm.comment}
                      onChange={(e) =>
                        setProjectReviewForm({ ...projectReviewForm, comment: e.target.value })
                      }
                      placeholder="Write your overall review comment for the project"
                      style={textareaStyle}
                    />

                    <select
                      value={projectReviewForm.rating}
                      onChange={(e) =>
                        setProjectReviewForm({ ...projectReviewForm, rating: e.target.value })
                      }
                      style={inputStyle}
                    >
                      <option value="">Select rating</option>
                      <option value="1">1/5</option>
                      <option value="2">2/5</option>
                      <option value="3">3/5</option>
                      <option value="4">4/5</option>
                      <option value="5">5/5</option>
                    </select>

                    <button
                      onClick={() => saveProjectReview(project.id)}
                      style={buttonStyle}
                    >
                      Save Review
                    </button>

                    <button
                      onClick={() => setEditingProjectId(null)}
                      style={secondaryButtonStyle}
                    >
                      Cancel
                    </button>
                  </div>
                )}

                {isFlagging && (
                  <div style={flagFormBox}>
                    <h4 style={{ marginTop: 0, color: '#C62828' }}>
                      Flag Project
                    </h4>

                    <textarea
                      placeholder="Write the reason for flagging this project"
                      value={flagReason}
                      onChange={(e) => setFlagReason(e.target.value)}
                      style={textareaStyle}
                    />

                    <button
                      onClick={() => saveProjectFlag(project.id)}
                      style={dangerButtonStyle}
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

                <div style={studentProjectActionsRow}>
                  <button
                    onClick={() => setSelectedTaskProjectId(project.id)}
                    style={viewTasksButton}
                  >
                    View Tasks
                  </button>

                  {!isReviewing && (
                    <button
                      onClick={() => startReview(project)}
                      style={buttonStyle}
                    >
                      {project.comment ? 'Edit Review' : 'Review Project'}
                    </button>
                  )}

                  {project.comment && (
                    <button
                      onClick={() => removeProjectReview(project.id)}
                      style={secondaryButtonStyle}
                    >
                      Remove Review
                    </button>
                  )}

                  {!isFlagging && (
                    <button
                      onClick={() => startFlagProject(project)}
                      style={dangerButtonStyle}
                    >
                      {project.flagged ? 'Edit Flag' : 'Flag Project'}
                    </button>
                  )}

                  {project.flagged && (
                    <button
                      onClick={() => removeProjectFlag(project.id)}
                      style={secondaryButtonStyle}
                    >
                      Remove Flag
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const renderNotificationsSection = () => {
    const unreadCount = notifications.filter(n => !n.read).length
    const allNotificationsRead = unreadCount === 0
    const allNotificationsUnread = unreadCount === notifications.length

    const filteredNotifications = notifications.filter(n => {
      if (notificationFilter === 'unread') return !n.read
      if (notificationFilter === 'invitations') return n.type === 'invitation'
      if (notificationFilter === 'messages') return n.type === 'message'
      return true
    })

    return (
      <div>
        <div style={notificationActionsRow}>
  <button
  onClick={markAllNotificationsRead}
  disabled={!notificationsEnabled || notifications.length === 0 || allNotificationsRead}
  style={{
    ...notificationNormalActionButton,
    opacity: !notificationsEnabled || notifications.length === 0 || allNotificationsRead ? 0.45 : 1,
    cursor: !notificationsEnabled || notifications.length === 0 || allNotificationsRead ? 'not-allowed' : 'pointer',
    backgroundColor: allNotificationsRead ? '#F5F0E8' : colors.card,
    color: allNotificationsRead ? colors.secondaryText : colors.primary,
  }}
>
  Mark all as read
</button>

<button
  onClick={markAllNotificationsUnread}
  disabled={!notificationsEnabled || notifications.length === 0 || allNotificationsUnread}
  style={{
    ...notificationNormalActionButton,
    opacity: !notificationsEnabled || notifications.length === 0 || allNotificationsUnread ? 0.45 : 1,
    cursor: !notificationsEnabled || notifications.length === 0 || allNotificationsUnread ? 'not-allowed' : 'pointer',
    backgroundColor: allNotificationsUnread ? '#F5F0E8' : colors.card,
    color: allNotificationsUnread ? colors.secondaryText : colors.primary,
  }}
>
  Mark all as unread
</button>

  <div style={notificationToggleCard}>
    <span style={notificationToggleLabel}>Notifications</span>

    <div
      onClick={toggleNotifications}
      style={{
        ...notificationSwitch,
        backgroundColor: notificationsEnabled ? colors.accent : '#D0C8BF',
      }}
    >
      <div
        style={{
          ...notificationSwitchKnob,
          left: notificationsEnabled ? '23px' : '3px',
        }}
      />
    </div>

    <span
      style={{
        color: notificationsEnabled ? colors.accent : colors.secondaryText,
        fontSize: '12px',
        fontWeight: 'bold',
        minWidth: '24px',
      }}
    >
      {notificationsEnabled ? 'ON' : 'OFF'}
    </span>
  </div>
</div>

        {!notificationsEnabled && (
          <div style={notificationsOffBanner}>
            <span style={{ fontSize: '20px' }}>🔕</span>

            <div>
              <p style={{ color: '#E65100', fontWeight: 'bold', margin: '0 0 3px 0', fontSize: '14px' }}>
                Notifications are turned off
              </p>

              <p style={{ color: '#BF360C', margin: 0, fontSize: '13px' }}>
                You will not receive project invitation or private message notifications until you turn them back on.
              </p>
            </div>
          </div>
        )}

        <div style={notificationFilterTabsRow}>
          {[
            { key: 'all', label: 'All' },
            { key: 'unread', label: 'Unread' },
            { key: 'invitations', label: 'Invitations' },
            { key: 'messages', label: 'Messages' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setNotificationFilter(tab.key)}
              style={notificationFilter === tab.key ? activeNotificationFilterTab : notificationFilterTab}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredNotifications.length === 0 ? (
          <div style={emptyNotificationsBox}>
            <p style={{ fontSize: '16px', margin: '0 0 8px 0', color: colors.primary, fontWeight: 'bold' }}>
              No notifications found
            </p>

            <p style={{ fontSize: '13px', margin: 0, color: colors.secondaryText }}>
              You are all caught up.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredNotifications.map(notif => {
              const typeInfo = getNotificationTypeInfo(notif.type)

              return (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  style={{
                    backgroundColor: !notificationsEnabled ? colors.white : notif.read ? colors.white : '#FDFAF5',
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
                  onMouseEnter={e => {
                    if (notificationsEnabled) e.currentTarget.style.backgroundColor = colors.background
                  }}
                  onMouseLeave={e => {
                    if (notificationsEnabled) e.currentTarget.style.backgroundColor = notif.read ? colors.white : '#FDFAF5'
                  }}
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
                      <p
                        style={{
                          color: colors.text,
                          margin: '0 0 6px 0',
                          fontSize: '14px',
                          fontWeight: (!notificationsEnabled || notif.read) ? 'normal' : 'bold',
                        }}
                      >
                        {notif.message || notif.text || notif.title}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ backgroundColor: typeInfo.bg, color: typeInfo.color, padding: '2px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                          {typeInfo.label}
                        </span>

                        <span style={{ color: colors.secondaryText, fontSize: '12px' }}>
                          {notif.createdAt || notif.date}
                        </span>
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
    )
  }

  const renderInvitationsSection = () => {
    const filteredInvitations = instructorInvitations.filter(inv => {
      if (invitationFilter === 'pending') return inv.status === 'pending'
      if (invitationFilter === 'accepted') return inv.status === 'accepted'
      if (invitationFilter === 'rejected') return inv.status === 'rejected'
      return true
    })

    return (
      <div>
        <div style={filterTabsRow}>
          {[
            { key: 'all', label: 'All' },
            { key: 'pending', label: 'Pending' },
            { key: 'accepted', label: 'Accepted' },
            { key: 'rejected', label: 'Rejected' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setInvitationFilter(tab.key)}
              style={invitationFilter === tab.key ? activeFilterTab : filterTab}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredInvitations.length === 0 ? (
          <div style={emptyInvitationBox}>
            <p style={{ fontSize: '16px', margin: '0 0 6px', color: colors.primary, fontWeight: 'bold' }}>
              No invitations found
            </p>

            <p style={{ fontSize: '13px', margin: 0, color: colors.secondaryText }}>
              Student project invitations will appear here when students invite you.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {filteredInvitations.map(inv => (
              <div
                key={inv.id}
                style={{
                  ...invitationCard,
                  borderLeft: '5px solid ' + (
                    inv.status === 'accepted'
                      ? '#2C7A4B'
                      : inv.status === 'rejected'
                        ? '#C62828'
                        : colors.accent
                  ),
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                  <div style={{ flex: 1, minWidth: '260px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                      <h3 style={{ color: colors.primary, margin: 0, fontSize: '18px' }}>
                        {inv.projectTitle}
                      </h3>

                      <span style={invitationStatusBadge(inv.status)}>
                        {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                      </span>
                    </div>

                    <p style={invitationMeta}>
                      Student: <strong>{inv.studentName}</strong> ({inv.studentEmail})
                    </p>

                    <p style={invitationMeta}>
                      Course: <strong>{inv.course}</strong>
                    </p>

                    <p style={invitationMeta}>
                      Received: {inv.createdAt}
                    </p>

                    <p style={invitationMessage}>
                      “{inv.message}”
                    </p>

                    {inv.status === 'accepted' && (
                      <p style={{ color: '#2C7A4B', margin: '10px 0 0', fontSize: '13px', fontWeight: 'bold' }}>
                        You accepted this invitation. The student can now see that you are linked to this project.
                      </p>
                    )}

                    {inv.status === 'rejected' && (
                      <p style={{ color: '#C62828', margin: '10px 0 0', fontSize: '13px', fontWeight: 'bold' }}>
                        You rejected this invitation.
                      </p>
                    )}
                  </div>

                  {inv.status === 'pending' ? (
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <button
                        onClick={() => handleAcceptInvitation(inv.id)}
                        style={acceptButton}
                      >
                        Accept
                      </button>

                      <button
                        onClick={() => handleRejectInvitation(inv.id)}
                        style={rejectButton}
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span style={invitationStatusBadge(inv.status)}>
                      {inv.status === 'accepted' ? 'Accepted' : 'Rejected'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }


  const renderRecommendedSection = () => {
    const backButtonEvents = {
      onMouseEnter: e => {
        e.currentTarget.style.backgroundColor = colors.primary
        e.currentTarget.style.color = 'white'
        e.currentTarget.style.borderColor = colors.primary
      },
      onMouseLeave: e => {
        e.currentTarget.style.backgroundColor = colors.white
        e.currentTarget.style.color = colors.primary
        e.currentTarget.style.borderColor = colors.border
      },
    }

    if (selectedRecommendedProject) {
      return (
        <>
          <button
            onClick={() => setSelectedRecommendedProject(null)}
            style={recommendedBackButton}
            {...backButtonEvents}
          >
            ← Back to Recommended
          </button>

          <div style={recommendedDetailCard}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '20px',
              }}
            >
              <div>
                <h1
                  style={{
                    color: colors.primary,
                    fontSize: '24px',
                    margin: '0 0 8px 0',
                  }}
                >
                  {selectedRecommendedProject.title}
                </h1>

                <span style={recommendedTypeBadge(selectedRecommendedProject.type)}>
                  {selectedRecommendedProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  gap: '8px',
                }}
              >
                <div style={{ color: '#F5A623', fontSize: '20px' }}>
                  {renderStars(selectedRecommendedProject.rating)}
                </div>

                <div style={{ color: colors.secondaryText, fontSize: '13px' }}>
                  {selectedRecommendedProject.rating}/5
                </div>

                <button
                  onClick={() => toggleSavedRecommendedProject(selectedRecommendedProject.id)}
                  style={{
                    ...recommendedFavButton,
                    backgroundColor: savedRecommendedProjectIds.includes(selectedRecommendedProject.id) ? '#FFF3E0' : colors.background,
                    color: savedRecommendedProjectIds.includes(selectedRecommendedProject.id) ? '#E65100' : colors.secondaryText,
                  }}
                >
                  {savedRecommendedProjectIds.includes(selectedRecommendedProject.id) ? '♥ Saved' : '♡ Save Project'}
                </button>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                marginBottom: '20px',
              }}
            >
              {[
                ['Course', selectedRecommendedProject.course],
                ['Instructor', selectedRecommendedProject.instructor],
                ['Student', selectedRecommendedProject.studentName],
                ['Created', selectedRecommendedProject.createdAt],
              ].map(([label, value], i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: colors.background,
                    borderRadius: '8px',
                    padding: '12px',
                  }}
                >
                  <div
                    style={{
                      color: colors.secondaryText,
                      fontSize: '11px',
                      marginBottom: '4px',
                    }}
                  >
                    {label}
                  </div>

                  <div
                    style={{
                      color: colors.primary,
                      fontWeight: 'bold',
                      fontSize: '13px',
                    }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <p
              style={{
                color: colors.text,
                fontSize: '14px',
                lineHeight: '1.7',
                marginBottom: '16px',
              }}
            >
              {selectedRecommendedProject.description}
            </p>

            <div
              style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: '16px',
              }}
            >
              {selectedRecommendedProject.programmingLanguages.map((lang, i) => (
                <span key={i} style={recommendedTag}>
                  {lang}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {selectedRecommendedProject.githubLink && (
                <a
                  href={selectedRecommendedProject.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  style={recommendedDarkButton}
                >
                  GitHub →
                </a>
              )}

              {selectedRecommendedProject.demoVideo && (
                <a
                  href={selectedRecommendedProject.demoVideo}
                  target="_blank"
                  rel="noreferrer"
                  style={recommendedAccentButton}
                >
                  Demo →
                </a>
              )}

              {selectedRecommendedProject.thesis && (
                <button style={recommendedBlueButton}>
                  Download Thesis
                </button>
              )}
            </div>
          </div>
        </>
      )
    }

    return (
      <>
        <div
          style={{
            backgroundColor: '#FFF8F0',
            border: `1px solid ${colors.border}`,
            borderLeft: `4px solid ${colors.accent}`,
            borderRadius: '10px',
            padding: '14px 18px',
            marginBottom: '24px',
          }}
        >
          <p style={{ color: colors.primary, fontSize: '14px', margin: 0 }}>
            ✨ <strong>Why these?</strong> These projects are the highest-rated on the platform and can help you discover strong student work across all courses.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {recommendedProjects.map((project, index) => (
            <div
              key={project.id}
              style={{
                ...recommendedCard,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : colors.accent}`,
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor:
                    index === 0
                      ? '#F5A623'
                      : index === 1
                        ? '#9E9E9E'
                        : index === 2
                          ? '#CD7F32'
                          : colors.background,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  color: index < 3 ? 'white' : colors.secondaryText,
                  fontSize: '14px',
                  flexShrink: 0,
                  marginRight: '16px',
                }}
              >
                #{index + 1}
              </div>

              <div
                style={{ flex: 1, cursor: 'pointer' }}
                onClick={() => setSelectedRecommendedProject(project)}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '6px',
                  }}
                >
                  <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>
                    {project.title}
                  </h3>

                  <span style={recommendedTypeBadge(project.type)}>
                    {project.type === 'bachelor' ? 'Bachelor' : 'Course'}
                  </span>
                </div>

                <p
                  style={{
                    color: colors.secondaryText,
                    margin: '0 0 8px 0',
                    fontSize: '13px',
                  }}
                >
                  {project.course} · {project.instructor} · {project.studentName}
                </p>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {project.programmingLanguages.map((lang, i) => (
                    <span key={i} style={recommendedTag}>
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  textAlign: 'right',
                  marginLeft: '16px',
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  gap: '8px',
                }}
              >
                <div style={{ color: '#F5A623', fontSize: '16px' }}>
                  {renderStars(project.rating)}
                </div>

                <div style={{ color: colors.secondaryText, fontSize: '12px' }}>
                  {project.rating}/5
                </div>

                <button
                  onClick={() => toggleSavedRecommendedProject(project.id)}
                  style={{
                    ...recommendedFavSmallButton,
                    backgroundColor: savedRecommendedProjectIds.includes(project.id) ? '#FFF3E0' : colors.background,
                    color: savedRecommendedProjectIds.includes(project.id) ? '#E65100' : colors.secondaryText,
                  }}
                >
                  {savedRecommendedProjectIds.includes(project.id) ? '♥ Saved' : '♡ Save'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </>
    )
  }


  const renderSearchEmptyState = () => (
    <div style={searchEmptyStateStyle}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
      <h3 style={{ color: colors.primary, margin: '0 0 8px 0' }}>
        No results found
      </h3>
      <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px' }}>
        Try adjusting your search or filters
      </p>
    </div>
  )

  const renderSearchSection = () => {
    if (selectedSearchProject) {
      return (
        <>
          <button
            onClick={() => setSelectedSearchProject(null)}
            style={searchBackButton}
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
            ← Back to Results
          </button>

          <div style={searchDetailCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', gap: '20px' }}>
              <div>
                <h2 style={{ color: colors.primary, fontSize: '24px', margin: '0 0 8px 0' }}>
                  {selectedSearchProject.title}
                </h2>

                <span style={searchTypeBadge(selectedSearchProject.type)}>
                  {selectedSearchProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}
                </span>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ color: '#F5A623', fontSize: '20px' }}>
                  {renderStars(selectedSearchProject.rating)}
                </div>

                <div style={{ color: colors.secondaryText, fontSize: '13px' }}>
                  {selectedSearchProject.rating}/5
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '20px' }}>
              {[
                ['Course', selectedSearchProject.course],
                ['Instructor', selectedSearchProject.instructor],
                ['Student', selectedSearchProject.studentName],
                ['Created', selectedSearchProject.createdAt],
              ].map(([label, value], i) => (
                <div key={i} style={{ backgroundColor: colors.background, borderRadius: '8px', padding: '12px' }}>
                  <div style={{ color: colors.secondaryText, fontSize: '11px', marginBottom: '4px', fontWeight: 'bold' }}>
                    {label}
                  </div>

                  <div style={{ color: colors.primary, fontWeight: 'bold', fontSize: '13px' }}>
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <p style={{ color: colors.text, fontSize: '14px', lineHeight: '1.7', marginBottom: '20px' }}>
              {selectedSearchProject.description}
            </p>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
              {selectedSearchProject.programmingLanguages.map((lang, i) => (
                <span key={i} style={searchTag}>
                  {lang}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {selectedSearchProject.githubLink && (
                <a href={selectedSearchProject.githubLink} target="_blank" rel="noreferrer" style={searchPrimaryButton}>
                  GitHub →
                </a>
              )}

              {selectedSearchProject.demoVideo && (
                <a href={selectedSearchProject.demoVideo} target="_blank" rel="noreferrer" style={searchAccentButton}>
                  Demo →
                </a>
              )}

              {selectedSearchProject.thesis && (
                <button style={searchBlueButton}>
                  Download Thesis
                </button>
              )}
            </div>
          </div>
        </>
      )
    }

    if (selectedPortfolio) {
      const portfolioProjects = allProjects.filter(
        p =>
          p.studentName === selectedPortfolio.studentName ||
          p.studentEmail === selectedPortfolio.email
      )

      return (
        <>
          <button
            onClick={() => setSelectedPortfolio(null)}
            style={searchBackButton}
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
            ← Back to Results
          </button>

          <div style={{ maxWidth: '900px' }}>
            <div style={{ ...searchCard, padding: 0, overflow: 'hidden', marginBottom: '16px' }}>
              <div style={{ height: '130px', background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)' }} />

              <div style={{ padding: '0 30px 25px', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
                  <div style={{ position: 'relative', marginTop: '-45px' }}>
                    {selectedPortfolio.photo ? (
                      <img
                        src={selectedPortfolio.photo}
                        alt="Profile"
                        style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: '4px solid ' + colors.card }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '90px',
                          height: '90px',
                          borderRadius: '50%',
                          backgroundColor: avatarColors[selectedPortfolio.id % avatarColors.length],
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '32px',
                          fontWeight: 'bold',
                          color: 'white',
                          border: '4px solid ' + colors.card,
                        }}
                      >
                        {getInitials(selectedPortfolio.studentName)}
                      </div>
                    )}
                  </div>
                </div>

                <h2 style={{ color: colors.primary, margin: '0 0 3px 0', fontSize: '22px', fontWeight: 'bold' }}>
                  {selectedPortfolio.studentName}
                </h2>

                <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '14px', fontWeight: '500' }}>
                  {selectedPortfolio.major || 'No major added'}
                </p>

                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>
                  {selectedPortfolio.email} • German University in Cairo
                </p>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px', alignItems: 'center' }}>
                  {selectedPortfolio.linkedIn && (
                    <a
                      href={selectedPortfolio.linkedIn}
                      target="_blank"
                      rel="noreferrer"
                      style={{ ...searchPrimaryButton, backgroundColor: '#0077B5' }}
                    >
                      LinkedIn Profile →
                    </a>
                  )}

                  <button
                    onClick={() => startPrivateMessage({
                      id: selectedPortfolio.id,
                      name: selectedPortfolio.studentName,
                      studentName: selectedPortfolio.studentName,
                      email: selectedPortfolio.email,
                      role: 'Student',
                      avatar: getInitials(selectedPortfolio.studentName),
                      firstMessage: 'Hello, I would like to discuss your portfolio.',
                    })}
                    style={searchAccentButton}
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </div>

            <div style={{ ...searchCard, marginBottom: '16px', padding: '25px 30px' }}>
              <h3 style={{ color: colors.primary, margin: '0 0 12px 0', fontSize: '16px', fontWeight: 'bold' }}>
                About
              </h3>

              <p style={{ color: selectedPortfolio.bio ? colors.text : colors.secondaryText, margin: 0, fontSize: '14px', lineHeight: '1.6', fontStyle: selectedPortfolio.bio ? 'normal' : 'italic' }}>
                {selectedPortfolio.bio || 'No bio added yet'}
              </p>
            </div>

            <div style={{ ...searchCard, marginBottom: '16px', padding: '25px 30px' }}>
              <h3 style={{ color: colors.primary, margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>
                Skills
              </h3>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {selectedPortfolio.skills && selectedPortfolio.skills.length > 0 ? (
                  selectedPortfolio.skills.map((skill, i) => (
                    <span key={i} style={searchTag}>
                      {skill}
                    </span>
                  ))
                ) : (
                  <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>
                    No skills added yet
                  </p>
                )}
              </div>
            </div>

            <div style={{ ...searchCard, padding: '25px 30px' }}>
              <h3 style={{ color: colors.primary, margin: '0 0 20px 0', fontSize: '16px', fontWeight: 'bold' }}>
                Featured Projects
                <span style={{ color: colors.secondaryText, fontWeight: 'normal', fontSize: '14px', marginLeft: '8px' }}>
                  ({portfolioProjects.length})
                </span>
              </h3>

              {portfolioProjects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 0', borderTop: '1px solid ' + colors.border }}>
                  <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>
                    No featured projects yet
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {portfolioProjects.map((project) => (
                    <div
                      key={project.id}
                      style={{ padding: '18px 0', borderTop: '1px solid ' + colors.border, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px' }}
                    >
                      <div onClick={() => setSelectedSearchProject(project)} style={{ cursor: 'pointer', flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                          <h4 style={{ color: colors.primary, margin: 0, fontSize: '15px', fontWeight: 'bold' }}>
                            {project.title}
                          </h4>

                          {project.type === 'bachelor' && (
                            <span style={{ backgroundColor: '#EDE7F6', color: '#4527A0', padding: '1px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                              Bachelor
                            </span>
                          )}

                          {project.rating > 0 && (
                            <span style={{ color: colors.accent, fontSize: '13px', fontWeight: 'bold' }}>
                              ⭐ {project.rating}/5
                            </span>
                          )}
                        </div>

                        <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '12px' }}>
                          {project.course}
                        </p>

                        <p style={{ color: colors.text, margin: '0 0 10px 0', fontSize: '13px', lineHeight: '1.5' }}>
                          {project.description}
                        </p>

                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                          {project.programmingLanguages.map((lang, i) => (
                            <span key={i} style={searchTag}>
                              {lang}
                            </span>
                          ))}

                          {project.githubLink && (
                            <a href={project.githubLink} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{ color: colors.accent, fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', marginLeft: '4px' }}>
                              GitHub →
                            </a>
                          )}

                          {project.demoVideo && (
                            <a href={project.demoVideo} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{ color: colors.accent, fontSize: '12px', fontWeight: 'bold', textDecoration: 'none' }}>
                              Demo →
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )
    }

    if (selectedInstructorDetail) {
      const instructorProjects = allProjects.filter(
        project => project.instructor === selectedInstructorDetail.name
      )

      return (
        <>
          <button
            onClick={() => setSelectedInstructorDetail(null)}
            style={searchBackButton}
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
            ← Back to Results
          </button>

          <div style={{ maxWidth: '900px' }}>
            <div style={{ ...searchCard, padding: 0, overflow: 'hidden', marginBottom: '16px' }}>
              <div style={{ height: '130px', background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)' }} />

              <div style={{ padding: '0 30px 25px', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px', gap: '16px', flexWrap: 'wrap' }}>
                  <div style={{ position: 'relative', marginTop: '-45px' }}>
                    <div
                      style={{
                        ...searchAvatar(90),
                        backgroundColor: avatarColors[selectedInstructorDetail.id % avatarColors.length],
                        fontSize: '32px',
                        border: '4px solid ' + colors.card,
                      }}
                    >
                      {getInitials(selectedInstructorDetail.name)}
                    </div>
                  </div>
                </div>

                <h2 style={{ color: colors.primary, margin: '0 0 3px 0', fontSize: '22px', fontWeight: 'bold' }}>
                  {selectedInstructorDetail.name}
                </h2>

                <p style={{ color: colors.accent, margin: '0 0 4px 0', fontSize: '14px', fontWeight: 'bold' }}>
                  Course Instructor
                </p>

                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>
                  {selectedInstructorDetail.email} • German University in Cairo
                </p>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px', alignItems: 'center' }}>
                  <button
                    onClick={() => startPrivateMessage({
                      id: selectedInstructorDetail.id,
                      name: selectedInstructorDetail.name,
                      email: selectedInstructorDetail.email,
                      role: 'Course Instructor',
                      avatar: getInitials(selectedInstructorDetail.name),
                      firstMessage: 'Hello, I would like to discuss your courses and projects.',
                    })}
                    style={searchAccentButton}
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </div>

            <div style={{ ...searchCard, marginBottom: '16px', padding: '25px 30px' }}>
              <h3 style={{ color: colors.primary, margin: '0 0 12px 0', fontSize: '16px', fontWeight: 'bold' }}>
                About
              </h3>

              <p
                style={{
                  color: selectedInstructorDetail.bio ? colors.text : colors.secondaryText,
                  margin: 0,
                  fontSize: '14px',
                  lineHeight: '1.6',
                  fontStyle: selectedInstructorDetail.bio ? 'normal' : 'italic',
                }}
              >
                {selectedInstructorDetail.bio || 'No biography added yet'}
              </p>
            </div>

            <div style={{ ...searchCard, marginBottom: '16px', padding: '25px 30px' }}>
              <h3 style={{ color: colors.primary, margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>
                Research Interests
              </h3>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {selectedInstructorDetail.researchInterests && selectedInstructorDetail.researchInterests.length > 0 ? (
                  selectedInstructorDetail.researchInterests.map((interest, i) => (
                    <span key={i} style={searchTag}>
                      {interest}
                    </span>
                  ))
                ) : (
                  <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>
                    No research interests added yet
                  </p>
                )}
              </div>
            </div>

            <div style={{ ...searchCard, marginBottom: '16px', padding: '25px 30px' }}>
              <h3 style={{ color: colors.primary, margin: '0 0 12px 0', fontSize: '16px', fontWeight: 'bold' }}>
                Education Background
              </h3>

              <p
                style={{
                  color: selectedInstructorDetail.education ? colors.text : colors.secondaryText,
                  margin: 0,
                  fontSize: '14px',
                  lineHeight: '1.6',
                  fontStyle: selectedInstructorDetail.education ? 'normal' : 'italic',
                }}
              >
                {selectedInstructorDetail.education || 'No education background added yet'}
              </p>
            </div>

            <div style={{ ...searchCard, marginBottom: '16px', padding: '25px 30px' }}>
              <h3 style={{ color: colors.primary, margin: '0 0 16px 0', fontSize: '16px', fontWeight: 'bold' }}>
                Linked Courses
                <span style={{ color: colors.secondaryText, fontWeight: 'normal', fontSize: '14px', marginLeft: '8px' }}>
                  ({selectedInstructorDetail.courses.length})
                </span>
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                {selectedInstructorDetail.courses.map((course, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: colors.background,
                      borderRadius: '10px',
                      padding: '14px 16px',
                      border: '1px solid ' + colors.border,
                    }}
                  >
                    <p style={{ color: colors.primary, margin: '0 0 4px 0', fontSize: '14px', fontWeight: 'bold' }}>
                      {course}
                    </p>

                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                      Linked course
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ ...searchCard, padding: '25px 30px' }}>
              <h3 style={{ color: colors.primary, margin: '0 0 20px 0', fontSize: '16px', fontWeight: 'bold' }}>
                Listed Projects
                <span style={{ color: colors.secondaryText, fontWeight: 'normal', fontSize: '14px', marginLeft: '8px' }}>
                  ({instructorProjects.length})
                </span>
              </h3>

              {instructorProjects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 0', borderTop: '1px solid ' + colors.border }}>
                  <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>
                    No listed projects yet
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {instructorProjects.map((project) => (
                    <div
                      key={project.id}
                      style={{
                        padding: '18px 0',
                        borderTop: '1px solid ' + colors.border,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '20px',
                      }}
                    >
                      <div onClick={() => setSelectedSearchProject(project)} style={{ cursor: 'pointer', flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                          <h4 style={{ color: colors.primary, margin: 0, fontSize: '15px', fontWeight: 'bold' }}>
                            {project.title}
                          </h4>

                          {project.type === 'bachelor' && (
                            <span style={{ backgroundColor: '#EDE7F6', color: '#4527A0', padding: '1px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                              Bachelor
                            </span>
                          )}

                          {project.rating > 0 && (
                            <span style={{ color: colors.accent, fontSize: '13px', fontWeight: 'bold' }}>
                              ⭐ {project.rating}/5
                            </span>
                          )}
                        </div>

                        <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '12px' }}>
                          {project.course} • {project.studentName}
                        </p>

                        <p style={{ color: colors.text, margin: '0 0 10px 0', fontSize: '13px', lineHeight: '1.5' }}>
                          {project.description}
                        </p>

                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                          {project.programmingLanguages.map((lang, i) => (
                            <span key={i} style={searchTag}>
                              {lang}
                            </span>
                          ))}

                          {project.githubLink && (
                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noreferrer"
                              onClick={e => e.stopPropagation()}
                              style={{ color: colors.accent, fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', marginLeft: '4px' }}
                            >
                              GitHub →
                            </a>
                          )}

                          {project.demoVideo && (
                            <a
                              href={project.demoVideo}
                              target="_blank"
                              rel="noreferrer"
                              onClick={e => e.stopPropagation()}
                              style={{ color: colors.accent, fontSize: '12px', fontWeight: 'bold', textDecoration: 'none' }}
                            >
                              Demo →
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )
    }

    return (
      <>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
          {[
            ['projects', 'Projects'],
            ['portfolios', 'Portfolios'],
            ['instructors', 'Instructors'],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSearchActiveTab(key)}
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
                backgroundColor: searchActiveTab === key ? colors.primary : colors.card,
                color: searchActiveTab === key ? 'white' : colors.secondaryText,
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {searchActiveTab === 'projects' && (
          <>
            <input
              type="text"
              placeholder="Search by project title... e.g. E-Commerce Website"
              value={projectQuery}
              onChange={e => setProjectQuery(e.target.value)}
              style={searchPageInput}
            />

            <div style={searchFilterBar}>
              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>COURSE</label>
                <select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)} style={searchFilterSelect}>
                  <option value="">All Courses</option>
                  {allCourses.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>INSTRUCTOR</label>
                <select value={selectedInstructor} onChange={e => setSelectedInstructor(e.target.value)} style={searchFilterSelect}>
                  <option value="">All Instructors</option>
                  {instructorNames.map((n, i) => (
                    <option key={i} value={n}>{n}</option>
                  ))}
                </select>
              </div>

              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>FROM</label>
                <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={searchFilterSelect} />
              </div>

              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>TO</label>
                <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={searchFilterSelect} />
              </div>

              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>SORT BY</label>
                <select value={projectSort} onChange={e => setProjectSort(e.target.value)} style={searchFilterSelect}>
                  <option value="date_desc">Newest First</option>
                  <option value="date_asc">Oldest First</option>
                  <option value="rating_desc">Highest Rated</option>
                  <option value="rating_asc">Lowest Rated</option>
                </select>
              </div>

              <button
                onClick={() => {
                  setProjectQuery('')
                  setSelectedCourse('')
                  setSelectedInstructor('')
                  setDateFrom('')
                  setDateTo('')
                  setProjectSort('date_desc')
                }}
                style={searchClearButton}
              >
                Clear
              </button>
            </div>

            <p style={searchResultCount}>
              <strong style={{ color: colors.primary }}>{filteredProjects.length}</strong>{' '}
              project{filteredProjects.length !== 1 ? 's' : ''} found
            </p>

            {filteredProjects.length === 0 ? (
              renderSearchEmptyState()
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredProjects.map(project => (
                  <div
                    key={project.id}
                    onClick={() => setSelectedSearchProject(project)}
                    style={{
                      ...searchCard,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : colors.accent}`,
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>
                          {project.title}
                        </h3>

                        <span style={searchTypeBadge(project.type)}>
                          {project.type === 'bachelor' ? 'Bachelor' : 'Course'}
                        </span>
                      </div>

                      <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>
                        {project.course} · {project.instructor} · {project.studentName}
                      </p>

                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {project.programmingLanguages.map((lang, i) => (
                          <span key={i} style={searchTag}>
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', marginLeft: '16px', flexShrink: 0 }}>
                      <div style={{ color: '#F5A623' }}>
                        {renderStars(project.rating)}
                      </div>

                      <div style={{ color: colors.secondaryText, fontSize: '12px' }}>
                        {project.rating}/5
                      </div>

                      <div style={{ color: colors.secondaryText, fontSize: '12px' }}>
                        {project.createdAt}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {searchActiveTab === 'portfolios' && (
          <>
            <input
              type="text"
              placeholder="Search by student name or email... e.g. Ahmed Ali"
              value={portfolioQuery}
              onChange={e => setPortfolioQuery(e.target.value)}
              style={searchPageInput}
            />

            <div style={searchFilterBar}>
              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>MAJOR</label>
                <select value={selectedMajor} onChange={e => setSelectedMajor(e.target.value)} style={searchFilterSelect}>
                  <option value="">All Majors</option>
                  {allMajors.map((m, i) => (
                    <option key={i} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>SKILL</label>
                <select value={selectedSkill} onChange={e => setSelectedSkill(e.target.value)} style={searchFilterSelect}>
                  <option value="">All Skills</option>
                  {allSkills.map((skill, i) => (
                    <option key={i} value={skill}>{skill}</option>
                  ))}
                </select>
              </div>

              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>SORT BY</label>
                <select value={portfolioSort} onChange={e => setPortfolioSort(e.target.value)} style={searchFilterSelect}>
                  <option value="projects_desc">Most Projects</option>
                  <option value="projects_asc">Least Projects</option>
                </select>
              </div>

              <button
                onClick={() => {
                  setPortfolioQuery('')
                  setSelectedMajor('')
                  setSelectedSkill('')
                  setPortfolioSort('projects_desc')
                }}
                style={searchClearButton}
              >
                Clear
              </button>
            </div>

            <p style={searchResultCount}>
              <strong style={{ color: colors.primary }}>{filteredPortfolios.length}</strong>{' '}
              portfolio{filteredPortfolios.length !== 1 ? 's' : ''} found
            </p>

            {filteredPortfolios.length === 0 ? (
              renderSearchEmptyState()
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
                {filteredPortfolios.map(portfolio => (
                  <div
                    key={portfolio.id}
                    onClick={() => setSelectedPortfolio(portfolio)}
                    style={{ ...searchCard, cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                      <div
                        style={{
                          ...searchAvatar(48),
                          backgroundColor: avatarColors[portfolio.id % avatarColors.length],
                          fontSize: '16px',
                        }}
                      >
                        {getInitials(portfolio.studentName)}
                      </div>

                      <div>
                        <h3 style={{ color: colors.primary, margin: '0 0 2px 0', fontSize: '14px' }}>
                          {portfolio.studentName}
                        </h3>

                        <p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>
                          {portfolio.major}
                        </p>
                      </div>
                    </div>

                    <div style={{ backgroundColor: colors.background, borderRadius: '8px', padding: '8px 12px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: colors.secondaryText, fontSize: '13px' }}>
                        Projects
                      </span>

                      <span style={{ color: colors.accent, fontWeight: 'bold' }}>
                        {portfolio.projectCount}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {portfolio.skills.slice(0, 3).map((skill, i) => (
                        <span key={i} style={searchTag}>
                          {skill}
                        </span>
                      ))}

                      {portfolio.skills.length > 3 && (
                        <span style={{ color: colors.secondaryText, fontSize: '11px' }}>
                          +{portfolio.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {searchActiveTab === 'instructors' && (
          <>
            <input
              type="text"
              placeholder="Search by instructor name, course, or email... e.g. Dr. Sara Mohamed or Internet Applications"
              value={instructorQuery}
              onChange={e => setInstructorQuery(e.target.value)}
              style={searchPageInput}
            />

            <div style={searchFilterBar}>
              <div style={searchFilterItem}>
                <label style={searchFilterLabel}>FILTER BY COURSE</label>
                <select value={selectedCourseFilter} onChange={e => setSelectedCourseFilter(e.target.value)} style={searchFilterSelect}>
                  <option value="">All Courses</option>
                  {allCourses.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  setInstructorQuery('')
                  setSelectedCourseFilter('')
                }}
                style={searchClearButton}
              >
                Clear
              </button>
            </div>

            <p style={searchResultCount}>
              <strong style={{ color: colors.primary }}>{filteredInstructors.length}</strong>{' '}
              instructor{filteredInstructors.length !== 1 ? 's' : ''} found
            </p>

            {filteredInstructors.length === 0 ? (
              renderSearchEmptyState()
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredInstructors.map(instructor => (
                  <div
                    key={instructor.id}
                    onClick={() => setSelectedInstructorDetail(instructor)}
                    style={{ ...searchCard, display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
                  >
                    <div
                      style={{
                        ...searchAvatar(52),
                        backgroundColor: avatarColors[instructor.id % avatarColors.length],
                        fontSize: '18px',
                      }}
                    >
                      {getInitials(instructor.name)}
                    </div>

                    <div style={{ flex: 1 }}>
                      <h3 style={{ color: colors.primary, margin: '0 0 4px 0', fontSize: '15px' }}>
                        {instructor.name}
                      </h3>

                      <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>
                        {instructor.email}
                      </p>

                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {instructor.courses.map((course, i) => (
                          <span
                            key={i}
                            style={{
                              backgroundColor: course === 'Bachelor Project' ? '#E8F0FE' : colors.background,
                              color: course === 'Bachelor Project' ? '#3F51B5' : colors.accent,
                              padding: '2px 8px',
                              borderRadius: '20px',
                              fontSize: '11px',
                              border: `1px solid ${course === 'Bachelor Project' ? '#C5CAE9' : colors.border}`,
                              fontWeight: 'bold',
                            }}
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ color: colors.secondaryText, fontSize: '20px' }}>
                      ›
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </>
    )
  }


  const renderMainContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHomeSection()

      case 'profile':
        return renderProfileSection()

      case 'courses':
        return renderCoursesSection()

      case 'student-projects':
        return renderStudentProjectsSection()

      case 'recommended':
        return renderRecommendedSection()

      case 'messages':
        return <MessagesPage embedded setNotifications={setNotifications} startChatWith={messageStartChatWith} />

      case 'notifications':
        return renderNotificationsSection()

      case 'invitations':
        return renderInvitationsSection()

      case 'search':
        return renderSearchSection()

      default:
        return renderHomeSection()
    }
  }

  return (
    <>

    <>
      <style>
        {`
          .instructor-sidebar-nav::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      <div style={{ minHeight: '100vh', backgroundColor: colors.background }}>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
        {sidebarOpen && (
        <aside style={sidebarStyle}>
          <div style={sidebarLogoBlock}>
            <h1 style={sidebarLogo}>GUCHub</h1>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              style={sidebarCloseButtonStyle}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              ✕
            </button>
          </div>

          <div style={sidebarProfileBlock}>
            <div style={{ position: 'relative' }}>
              <div style={profileAvatarWrapper}>
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Instructor"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div style={profileAvatarFallback}>
                    {instructorInitials}
                  </div>
                )}
              </div>

              <button
                onClick={() => setShowPhotoModal(true)}
                style={photoEditButton}
              >
                ✎
              </button>
            </div>

            <div style={{ minWidth: 0 }}>
              <h3 style={sidebarUserName}>
                {instructorName}
              </h3>

              <p style={sidebarUserRole}>
                Instructor
              </p>
            </div>
          </div>

          <nav className="instructor-sidebar-nav" style={sidebarNavStyle}>
            {menuItems.map(item => {
              const isActive = activeTab === item.key

              return (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  style={isActive ? activeSidebarItem : sidebarItem}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'
                      e.currentTarget.style.color = colors.white
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent'
                      e.currentTarget.style.color = 'rgba(255,255,255,0.78)'
                    }
                  }}
                  onFocus={e => {
                    e.currentTarget.style.outline = 'none'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span>{item.label}</span>
                    {item.key === 'notifications' && notificationsEnabled && unreadNotifications > 0 && (
                      <span style={sidebarBadge}>{unreadNotifications}</span>
                    )}

                    {item.key === 'invitations' && pendingInvitations > 0 && (
                      <span style={sidebarBadge}>{pendingInvitations}</span>
                    )}
                  </span>
                </button>
              )
            })}
          </nav>

          <div style={sidebarFooter}>
            <button
              onClick={handleLogout}
              style={logoutButton}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.color = colors.white
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = 'rgba(255,255,255,0.78)'
              }}
            >
              Logout
            </button>
          </div>
        </aside>
        )}

        <main style={{ ...(activeTab === 'home' ? homeMainStyle : mainStyle), marginLeft: sidebarOpen ? '260px' : '0px', transition: 'margin-left 0.3s ease' }}>
          {!sidebarOpen && (
            <div style={collapsedTopBarStyle}>
              <button type="button" onClick={() => setSidebarOpen(true)} style={collapsedMenuButtonStyle}>☰</button>
              <h2 style={collapsedLogoStyle}>GUCHub</h2>
            </div>
          )}
          {activeTab !== 'home' && (
            <>
              <div style={topBarLine} />

              <h1 style={mainTitle}>
                {getPageTitle()}
              </h1>

            </>
          )}

          {renderMainContent()}
        </main>
        </div>
      </div>

      {showPhotoModal && (
        <div
          onClick={() => setShowPhotoModal(false)}
          style={modalOverlayStyle}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={photoMenuModalStyle}
          >
            <button
              onClick={() => setShowPhotoModal(false)}
              style={modalCloseButtonStyle}
            >
              ×
            </button>

            <h2 style={photoModalTitleStyle}>Profile Photo</h2>

            <p style={photoModalSubtitleStyle}>
              Update, view, or remove your instructor profile photo.
            </p>

            <div style={photoPreviewCircleStyle}>
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Instructor profile"
                  style={photoPreviewImageStyle}
                />
              ) : (
                <span>{instructorInitials}</span>
              )}
            </div>

            <div style={photoModalActionGridStyle}>
              <button type="button" onClick={openCamera} style={photoActionButtonStyle}>
                Take Photo
              </button>

              <label style={photoActionButtonStyle}>
                Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>

              <button
                type="button"
                onClick={viewPhoto}
                disabled={!profileImage}
                style={{
                  ...photoActionButtonStyle,
                  opacity: profileImage ? 1 : 0.45,
                  cursor: profileImage ? 'pointer' : 'not-allowed',
                }}
              >
                View Photo
              </button>

              <button
                type="button"
                onClick={deletePhoto}
                disabled={!profileImage}
                style={{
                  ...photoRemoveButtonStyle,
                  opacity: profileImage ? 1 : 0.45,
                  cursor: profileImage ? 'pointer' : 'not-allowed',
                }}
              >
                Remove Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {viewingPhoto && (
        <div
          onClick={() => setViewingPhoto(false)}
          style={photoViewerOverlayStyle}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={photoViewerModalStyle}
          >
            <button
              onClick={() => setViewingPhoto(false)}
              style={modalCloseButtonStyle}
            >
              ×
            </button>

            <h2 style={photoViewerTitleStyle}>Profile Photo</h2>

            {profileImage ? (
              <img
                src={profileImage}
                alt="Instructor profile"
                style={photoViewerImageStyle}
              />
            ) : (
              <p style={{ color: colors.secondaryText }}>No photo uploaded yet</p>
            )}
          </div>
        </div>
      )}

      {showCamera && (
        <div style={photoViewerOverlayStyle}>
          <div style={cameraModalStyle}>
            <button
              onClick={closeCamera}
              style={modalCloseButtonStyle}
            >
              ×
            </button>

            <h2 style={photoViewerTitleStyle}>Take Profile Photo</h2>

            <video
              ref={cameraVideoRef}
              autoPlay
              playsInline
              style={cameraVideoStyle}
            />

            <button
              onClick={capturePhoto}
              style={capturePhotoButtonStyle}
            >
              Capture Photo
            </button>
          </div>
        </div>
      )}
    </>
  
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


const modalOverlayStyle = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.55)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
}

const photoMenuModalStyle = {
  backgroundColor: colors.card,
  borderRadius: '18px',
  width: '420px',
  padding: '28px',
  boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
  border: '1px solid ' + colors.border,
  textAlign: 'center',
  position: 'relative',
}

const modalCloseButtonStyle = {
  position: 'absolute',
  top: '14px',
  right: '16px',
  border: 'none',
  backgroundColor: 'transparent',
  color: colors.secondaryText,
  fontSize: '24px',
  cursor: 'pointer',
  lineHeight: 1,
}

const photoModalTitleStyle = {
  color: colors.primary,
  margin: '0 0 6px 0',
  fontSize: '22px',
}

const photoModalSubtitleStyle = {
  color: colors.secondaryText,
  margin: '0 0 24px 0',
  fontSize: '14px',
}

const photoPreviewCircleStyle = {
  width: '150px',
  height: '150px',
  borderRadius: '50%',
  margin: '0 auto 26px auto',
  overflow: 'hidden',
  border: '4px solid ' + colors.accent,
  backgroundColor: colors.accent,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  fontSize: '46px',
  fontWeight: 'bold',
}

const photoPreviewImageStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
}

const photoModalActionGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '12px',
}

const photoActionButtonStyle = {
  backgroundColor: colors.background,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '12px 16px',
  borderRadius: '10px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
  textAlign: 'center',
  boxSizing: 'border-box',
}

const photoRemoveButtonStyle = {
  backgroundColor: '#FFF0F0',
  color: '#C62828',
  border: '1px solid #F2C5C5',
  padding: '12px 16px',
  borderRadius: '10px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const photoViewerOverlayStyle = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.65)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
}

const photoViewerModalStyle = {
  backgroundColor: colors.card,
  borderRadius: '14px',
  padding: '24px',
  width: '360px',
  textAlign: 'center',
  position: 'relative',
}

const photoViewerTitleStyle = {
  color: colors.primary,
  margin: '0 0 18px 0',
  fontSize: '18px',
}

const photoViewerImageStyle = {
  width: '220px',
  height: '220px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '3px solid ' + colors.accent,
}

const cameraModalStyle = {
  backgroundColor: colors.card,
  borderRadius: '14px',
  padding: '24px',
  width: '480px',
  textAlign: 'center',
  position: 'relative',
}

const cameraVideoStyle = {
  width: '100%',
  maxHeight: '300px',
  borderRadius: '12px',
  backgroundColor: 'black',
  objectFit: 'cover',
  marginBottom: '18px',
}

const capturePhotoButtonStyle = {
  border: 'none',
  backgroundColor: colors.accent,
  color: 'white',
  padding: '12px 24px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '14px',
  fontFamily: 'inherit',
}

const homeMainStyle = {
  flex: 1,
  boxSizing: 'border-box',
  minWidth: 0,
  backgroundColor: colors.background,
}

const homeHeroStyle = {
  background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
  padding: '40px 50px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '20px',
}

const homeHeroAvatar = {
  width: '70px',
  height: '70px',
  borderRadius: '50%',
  backgroundColor: colors.accent,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '26px',
  fontWeight: 'bold',
  color: 'white',
  border: '3px solid rgba(255,255,255,0.3)',
}

const homeHeroPrimaryBtn = {
  backgroundColor: colors.accent,
  color: 'white',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const homeHeroOutlineBtn = {
  backgroundColor: 'transparent',
  color: 'white',
  border: '1px solid rgba(255,255,255,0.4)',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontFamily: 'inherit',
}

const homeDangerBanner = {
  backgroundColor: '#FFEBEE',
  border: '1px solid #FFCDD2',
  borderRadius: '10px',
  padding: '14px 20px',
  marginBottom: '15px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '12px',
}

const homeDangerButton = {
  backgroundColor: '#C62828',
  color: 'white',
  border: 'none',
  padding: '7px 14px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const homeInfoBanner = {
  backgroundColor: '#E3F2FD',
  border: '1px solid #BBDEFB',
  borderRadius: '10px',
  padding: '14px 20px',
  marginBottom: '20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '12px',
}

const homeInfoButton = {
  backgroundColor: '#1565C0',
  color: 'white',
  border: 'none',
  padding: '7px 14px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const homeStatsRow = {
  display: 'flex',
  gap: '15px',
  marginBottom: '25px',
  flexWrap: 'wrap',
}

const homeStatCard = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px 25px',
  flex: 1,
  minWidth: '160px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  cursor: 'pointer',
  transition: 'transform 0.15s',
}

const homeMainGrid = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '20px',
  marginBottom: '25px',
}

const homePanelCard = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '25px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const homePanelHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px',
}

const homePanelTitle = {
  color: colors.primary,
  fontSize: '16px',
  margin: 0,
}

const homeViewAllBtn = {
  backgroundColor: 'transparent',
  color: colors.accent,
  border: 'none',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const homeProjectItem = {
  backgroundColor: colors.background,
  borderRadius: '10px',
  padding: '14px 16px',
  cursor: 'pointer',
  transition: 'opacity 0.15s',
}

const homeStatusBadge = (status) => ({
  backgroundColor: status === 'Reviewed' ? '#E8F5E9' : status === 'Flagged' ? '#FFEBEE' : '#FFF3E0',
  color: status === 'Reviewed' ? '#2C7A4B' : status === 'Flagged' ? '#C62828' : '#E65100',
  padding: '1px 8px',
  borderRadius: '10px',
  fontSize: '11px',
  fontWeight: 'bold',
})

const homeUnreadBadge = {
  backgroundColor: colors.primary,
  color: 'white',
  borderRadius: '12px',
  padding: '1px 8px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const homeNotifItem = {
  display: 'flex',
  gap: '12px',
  alignItems: 'flex-start',
  borderRadius: '8px',
  padding: '12px 14px',
  transition: 'opacity 0.15s',
}

const homeQuickActionBtn = {
  backgroundColor: colors.background,
  color: colors.text,
  border: '1px solid ' + colors.border,
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  transition: 'all 0.15s',
  fontFamily: 'inherit',
}

const sidebarStyle = {
  width: '260px',
  backgroundColor: colors.primary,
  color: colors.white,
  padding: '0 26px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  position: 'fixed',
  left: 0,
  top: 0,
  bottom: 0,
  zIndex: 100,
  overflow: 'hidden',
}

const sidebarLogoBlock = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px 0 20px 0',
  borderBottom: '1px solid rgba(255,255,255,0.12)',
}

const sidebarLogo = {
  color: colors.accent,
  margin: 0,
  fontSize: '34px',
  fontWeight: 'bold',
}

const sidebarCloseButtonStyle = {
  backgroundColor: 'transparent',
  border: 'none',
  color: 'rgba(255,255,255,0.65)',
  cursor: 'pointer',
  fontSize: '18px',
  padding: '4px 8px',
  borderRadius: '6px',
}

const collapsedTopBarStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  marginBottom: '25px',
  backgroundColor: colors.primary,
  padding: '12px 20px',
  borderRadius: '10px',
}

const collapsedMenuButtonStyle = {
  backgroundColor: 'transparent',
  border: 'none',
  color: 'white',
  cursor: 'pointer',
  fontSize: '20px',
  padding: 0,
}

const collapsedLogoStyle = {
  color: colors.accent,
  margin: 0,
  fontSize: '18px',
  fontWeight: 'bold',
}


const sidebarProfileBlock = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '22px 0',
  borderBottom: '1px solid rgba(255,255,255,0.12)',
}

const profileAvatarWrapper = {
  width: '54px',
  height: '54px',
  borderRadius: '50%',
  overflow: 'hidden',
  backgroundColor: colors.accent,
  border: '2px solid rgba(255,255,255,0.2)',
  flexShrink: 0,
}

const profileAvatarFallback = {
  width: '54px',
  height: '54px',
  backgroundColor: colors.accent,
  color: colors.white,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '18px',
}

const photoEditButton = {
  position: 'absolute',
  bottom: '-2px',
  right: '-4px',
  width: '24px',
  height: '24px',
  borderRadius: '50%',
  border: '2px solid white',
  backgroundColor: colors.white,
  color: colors.primary,
  cursor: 'pointer',
  fontSize: '11px',
  zIndex: 12,
}

const photoMenuStyle = {
  position: 'absolute',
  top: '66px',
  left: 0,
  background: colors.white,
  color: colors.text,
  padding: '8px',
  borderRadius: '10px',
  width: '175px',
  zIndex: 20,
  boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
  border: '1px solid ' + colors.border,
}

const photoMenuOverlay = {
  position: 'fixed',
  inset: 0,
  zIndex: 10,
}

const profilePhotoEditButton = {
  position: 'absolute',
  right: '-2px',
  bottom: '2px',
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  backgroundColor: colors.white,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  cursor: 'pointer',
  fontSize: '13px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
  zIndex: 12,
}

const profilePhotoMenuStyle = {
  position: 'absolute',
  top: '105px',
  left: '0',
  backgroundColor: colors.white,
  border: '1px solid ' + colors.border,
  borderRadius: '12px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
  width: '180px',
  padding: '8px',
  zIndex: 20,
}

const photoMenuTitle = {
  margin: '4px 12px 6px',
  color: colors.secondaryText,
  fontSize: '11px',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
}

const photoMenuItem = {
  display: 'block',
  padding: '10px 12px',
  cursor: 'pointer',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 'bold',
}

const photoMenuButton = {
  width: '100%',
  display: 'block',
  padding: '10px 12px',
  cursor: 'pointer',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 'bold',
  backgroundColor: 'transparent',
  border: 'none',
  textAlign: 'left',
  color: colors.text,
  fontFamily: 'inherit',
}

const photoMenuDelete = {
  width: '100%',
  display: 'block',
  padding: '10px 12px',
  cursor: 'pointer',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 'bold',
  backgroundColor: 'transparent',
  border: 'none',
  textAlign: 'left',
  color: '#C62828',
  fontFamily: 'inherit',
}

const sidebarUserName = {
  margin: 0,
  fontSize: '16px',
  color: colors.white,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}

const sidebarUserRole = {
  margin: '2px 0 0',
  fontSize: '13px',
  color: 'rgba(255,255,255,0.7)',
}

const sidebarNavStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  paddingTop: '18px',
  paddingBottom: '12px',
  flex: 1,
  overflowY: 'auto',
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
}

const sidebarItem = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: '10px',
  cursor: 'pointer',
  fontWeight: 'bold',
  color: 'rgba(255,255,255,0.78)',
  fontSize: '15px',
  backgroundColor: 'transparent',
  border: '1px solid transparent',
  textAlign: 'left',
  appearance: 'none',
  outline: 'none',
  boxShadow: 'none',
  transition: 'all 0.2s ease',
  fontFamily: 'inherit',
}

const activeSidebarItem = {
  ...sidebarItem,
  backgroundColor: 'rgba(255,255,255,0.14)',
  color: colors.white,
  border: '1px solid rgba(255,255,255,0.18)',
}

const sidebarFooter = {
  borderTop: '1px solid rgba(255,255,255,0.12)',
  paddingTop: '12px',
  paddingBottom: '14px',
  flexShrink: 0,
}

const logoutButton = {
  ...sidebarItem,
}

const mainStyle = {
  flex: 1,
  padding: '28px 35px',
  boxSizing: 'border-box',
  minWidth: 0,
}

const topBarLine = {
  height: '18px',
  backgroundColor: '#555',
  borderRadius: '6px',
  marginBottom: '25px',
}

const mainTitle = {
  color: colors.primary,
  fontSize: '36px',
  margin: '0 0 6px 0',
}

const mainSubtitle = {
  color: colors.secondaryText,
  marginBottom: '25px',
}

const statsGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
  gap: '18px',
  marginBottom: '22px',
}

const statCard = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '25px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  borderLeft: `5px solid ${colors.accent}`,
}

const statNumber = {
  margin: 0,
  color: colors.primary,
  fontSize: '30px',
}

const statLabel = {
  margin: '6px 0 0',
  color: colors.secondaryText,
  fontSize: '14px',
}

const sectionCardStyle = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '24px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  marginBottom: '20px',
}

const sectionTitle = {
  color: colors.primary,
  fontSize: '30px',
  marginTop: 0,
}

const sectionHeaderRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '15px',
}

const warningBox = {
  backgroundColor: '#fff3cd',
  color: '#7a4b00',
  border: '1px solid #f0c36d',
  borderRadius: '10px',
  padding: '14px 16px',
  marginBottom: '16px',
  fontWeight: 'bold',
}

const profileCard = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '25px 30px',
  marginBottom: '16px',
  border: '1px solid ' + colors.border,
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const profileSectionTitle = {
  color: colors.primary,
  margin: '0 0 12px 0',
  fontSize: '16px',
  fontWeight: 'bold',
}

const profileTextarea = {
  width: '100%',
  minHeight: '100px',
  padding: '12px 14px',
  borderRadius: '8px',
  border: '1px solid ' + colors.border,
  backgroundColor: colors.background,
  color: colors.text,
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
  resize: 'vertical',
  fontFamily: 'inherit',
  lineHeight: '1.6',
}

const profileTag = {
  backgroundColor: colors.background,
  color: colors.primary,
  padding: '5px 14px',
  borderRadius: '20px',
  fontSize: '13px',
  border: '1px solid ' + colors.border,
  fontWeight: '500',
}

const outlineActionButton = {
  backgroundColor: 'transparent',
  color: colors.primary,
  border: '1px solid ' + colors.primary,
  padding: '8px 18px',
  borderRadius: '20px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const saveButton = {
  backgroundColor: colors.primary,
  color: colors.white,
  border: 'none',
  padding: '8px 18px',
  borderRadius: '20px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const cancelButton = {
  backgroundColor: 'transparent',
  color: colors.secondaryText,
  border: '1px solid ' + colors.border,
  padding: '8px 18px',
  borderRadius: '20px',
  cursor: 'pointer',
  fontSize: '13px',
  fontFamily: 'inherit',
}

const photoOptionStyle = {
  display: 'block',
  padding: '10px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
  color: colors.text,
  fontWeight: 'bold',
}

const photoOptionButtonStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
  color: colors.text,
  fontWeight: 'bold',
  backgroundColor: 'transparent',
  border: 'none',
  textAlign: 'left',
  fontFamily: 'inherit',
}

const photoDeleteButtonStyle = {
  ...photoOptionButtonStyle,
  color: '#C62828',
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
  fontFamily: 'inherit',
}

const textareaStyle = {
  ...inputStyle,
  minHeight: '85px',
  resize: 'vertical',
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
  fontFamily: 'inherit',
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
  fontFamily: 'inherit',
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
  fontFamily: 'inherit',
}

const smallSecondaryButton = {
  ...secondaryButtonStyle,
  padding: '7px 12px',
  fontSize: '13px',
  marginRight: 0,
}

const smallDangerButton = {
  ...dangerButtonStyle,
  padding: '7px 12px',
  fontSize: '13px',
  marginRight: 0,
}

const courseInfoBanner = {
  backgroundColor: '#FFF8F0',
  border: '1px solid ' + colors.border,
  borderLeft: '5px solid ' + colors.accent,
  borderRadius: '12px',
  padding: '18px 20px',
  marginBottom: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const courseSectionTitle = {
  color: colors.primary,
  fontSize: '22px',
  margin: '0 0 14px 0',
}

const addCourseGrid = {
  display: 'grid',
  gridTemplateColumns: '180px 1fr auto',
  gap: '12px',
  alignItems: 'start',
}

const coursesHeaderRow = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  margin: '26px 0 14px 0',
}

const courseCountBadge = {
  backgroundColor: '#F5F0E8',
  color: colors.accent,
  border: '1px solid ' + colors.border,
  borderRadius: '999px',
  padding: '5px 12px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const linkedCoursesGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
  gap: '14px',
  marginBottom: '24px',
}

const linkedCourseCard = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '18px',
  border: '1px solid ' + colors.border,
  boxShadow: '0 3px 12px rgba(0,0,0,0.06)',
}

const courseCodeBadge = {
  display: 'inline-block',
  backgroundColor: colors.primary,
  color: colors.white,
  padding: '5px 10px',
  borderRadius: '8px',
  fontSize: '12px',
  fontWeight: 'bold',
  letterSpacing: '0.3px',
}

const catalogCard = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '22px',
  border: '1px solid ' + colors.border,
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  marginBottom: '20px',
}

const catalogHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '16px',
  marginBottom: '16px',
}

const catalogSearchInput = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '10px',
  border: '1px solid ' + colors.border,
  backgroundColor: colors.background,
  color: colors.text,
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
  marginBottom: '16px',
}

const courseTableWrapper = {
  border: '1px solid ' + colors.border,
  borderRadius: '12px',
  overflow: 'hidden',
}

const courseTableHeader = {
  display: 'grid',
  gridTemplateColumns: '120px minmax(220px, 1.5fr) minmax(160px, 1fr) 150px 160px',
  gap: '12px',
  padding: '12px 16px',
  backgroundColor: colors.primary,
  color: colors.white,
  fontSize: '12px',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  letterSpacing: '0.4px',
}

const courseTableRow = {
  display: 'grid',
  gridTemplateColumns: '120px minmax(220px, 1.5fr) minmax(160px, 1fr) 150px 160px',
  gap: '12px',
  alignItems: 'center',
  padding: '15px 16px',
  borderTop: '1px solid ' + colors.border,
  backgroundColor: colors.white,
}

const courseCodePill = {
  backgroundColor: '#F5F0E8',
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '5px 9px',
  borderRadius: '8px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const courseStatusBadge = (status) => ({
  display: 'inline-block',
  padding: '5px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  backgroundColor:
    status === 'linked'
      ? '#EAF6EA'
      : status === 'link-requested'
        ? '#E8F0FE'
        : status === 'unlink-requested'
          ? '#FFF3E0'
          : '#F5F0E8',
  color:
    status === 'linked'
      ? '#2C7A4B'
      : status === 'link-requested'
        ? '#3F51B5'
        : status === 'unlink-requested'
          ? '#E65100'
          : colors.secondaryText,
  border:
    status === 'linked'
      ? '1px solid #B9E0C0'
      : status === 'link-requested'
        ? '1px solid #C5CAE9'
        : status === 'unlink-requested'
          ? '1px solid #FFD8A8'
          : '1px solid ' + colors.border,
})

const catalogPrimaryButton = {
  backgroundColor: colors.accent,
  color: colors.white,
  border: 'none',
  padding: '8px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const catalogSecondaryButton = {
  backgroundColor: colors.background,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '8px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const courseCardStyle = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  marginBottom: '15px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}

const projectCardStyle = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '22px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  marginBottom: '18px',
}

const projectTopRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '20px',
}

const projectTitleStyle = {
  margin: '0 0 8px',
  color: colors.primary,
  fontSize: '23px',
}

const projectMetaStyle = {
  margin: '0 0 6px',
  color: colors.text,
  fontWeight: 'bold',
}

const projectDescriptionStyle = {
  margin: '0 0 12px',
  color: colors.secondaryText,
  lineHeight: '1.5',
}

const tagRow = {
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
  marginBottom: '12px',
}

const tagStyle = {
  backgroundColor: colors.background,
  color: colors.secondaryText,
  padding: '6px 12px',
  borderRadius: '15px',
  fontSize: '12px',
}

const feedbackBox = {
  backgroundColor: '#F6FBF6',
  padding: '14px',
  borderRadius: '10px',
  marginTop: '14px',
  borderLeft: '5px solid #69A87D',
}

const flagBox = {
  backgroundColor: '#ffecec',
  padding: '14px',
  borderRadius: '10px',
  marginTop: '14px',
  borderLeft: '5px solid red',
}

const tasksBox = {
  backgroundColor: colors.background,
  borderRadius: '12px',
  padding: '16px',
  marginTop: '16px',
  marginBottom: '12px',
}

const taskCard = {
  backgroundColor: colors.white,
  borderRadius: '10px',
  padding: '14px',
  marginBottom: '12px',
  borderLeft: `4px solid ${colors.accent}`,
}

const taskHeaderRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '15px',
}

const taskTitleStyle = {
  margin: '0 0 6px',
  color: colors.primary,
  fontWeight: 'bold',
}

const taskDescriptionStyle = {
  margin: '0 0 8px',
  color: colors.secondaryText,
  fontSize: '14px',
  lineHeight: '1.5',
}

const taskFeedbackBox = {
  backgroundColor: colors.background,
  borderRadius: '10px',
  padding: '12px',
  marginTop: '12px',
}

const reviewBox = {
  backgroundColor: colors.background,
  padding: '16px',
  borderRadius: '10px',
  marginTop: '15px',
  borderLeft: `5px solid ${colors.accent}`,
}

const flagFormBox = {
  backgroundColor: '#fff5f5',
  padding: '16px',
  borderRadius: '10px',
  marginTop: '15px',
  borderLeft: '5px solid red',
}


const notificationHeaderRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '25px',
  flexWrap: 'wrap',
  gap: '12px',
}

const notificationTitleStyle = {
  color: colors.primary,
  fontSize: '26px',
  margin: 0,
}

const notificationSubtitleStyle = {
  color: colors.secondaryText,
  margin: '5px 0 0 0',
  fontSize: '14px',
}

const notificationUnreadBadge = {
  backgroundColor: colors.primary,
  color: colors.white,
  borderRadius: '12px',
  padding: '2px 10px',
  fontSize: '14px',
  marginLeft: '10px',
  fontWeight: 'normal',
}

const notificationActionsRow = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '10px',
  alignItems: 'center',
  flexWrap: 'wrap',
  marginBottom: '20px',
}

const notificationUnreadSummaryCard = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  backgroundColor: colors.white,
  border: '1px solid ' + colors.border,
  borderRadius: '8px',
  padding: '8px 16px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
}

const notificationUnreadSummaryLabel = {
  color: colors.secondaryText,
  fontSize: '12px',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  letterSpacing: '0.4px',
}

const notificationUnreadSummaryNumber = {
  minWidth: '28px',
  height: '24px',
  borderRadius: '999px',
  backgroundColor: colors.primary,
  color: colors.white,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '13px',
  fontWeight: 'bold',
}

const notificationActionGroup = {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: colors.white,
  border: '1px solid ' + colors.border,
  borderRadius: '10px',
  overflow: 'hidden',
  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
}

const notificationActionButton = {
  backgroundColor: 'transparent',
  color: colors.primary,
  border: 'none',
  borderRight: '1px solid ' + colors.border,
  padding: '9px 14px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}


const notificationNormalActionButton = {
  backgroundColor: colors.white,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '10px 18px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
  fontFamily: 'inherit',
  transition: 'background-color 0.2s, box-shadow 0.2s, opacity 0.2s',
}

const notificationControlCard = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  backgroundColor: colors.white,
  padding: '8px 16px',
  borderRadius: '8px',
  border: '1px solid ' + colors.border,
  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
  fontFamily: 'inherit',
}


const notificationToggleButton = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  backgroundColor: colors.white,
  padding: '8px 16px',
  borderRadius: '8px',
  border: '1px solid ' + colors.border,
  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
  fontFamily: 'inherit',
  appearance: 'none',
  outline: 'none',
  transition: 'opacity 0.2s, box-shadow 0.2s',
}

const notificationToggleCard = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  backgroundColor: colors.white,
  padding: '8px 16px',
  borderRadius: '8px',
  border: '1px solid ' + colors.border,
}

const notificationToggleLabel = {
  color: colors.text,
  fontSize: '13px',
  fontWeight: 'bold',
}

const notificationSwitch = {
  width: '44px',
  height: '24px',
  borderRadius: '12px',
  cursor: 'pointer',
  position: 'relative',
  transition: 'background-color 0.25s',
  flexShrink: 0,
}

const notificationSwitchKnob = {
  position: 'absolute',
  top: '3px',
  width: '18px',
  height: '18px',
  borderRadius: '50%',
  backgroundColor: colors.white,
  transition: 'left 0.25s',
  boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
}

const notificationsOffBanner = {
  backgroundColor: '#FFF3E0',
  border: '1px solid #FFE0B2',
  borderRadius: '10px',
  padding: '16px 20px',
  marginBottom: '20px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
}

const notificationFilterTabsRow = {
  display: 'flex',
  gap: '8px',
  marginBottom: '20px',
  flexWrap: 'wrap',
}

const notificationFilterTab = {
  padding: '7px 16px',
  borderRadius: '20px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '13px',
  backgroundColor: colors.white,
  color: colors.secondaryText,
  fontFamily: 'inherit',
}

const activeNotificationFilterTab = {
  ...notificationFilterTab,
  backgroundColor: colors.primary,
  color: colors.white,
  fontWeight: 'bold',
}

const emptyNotificationsBox = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '50px',
  textAlign: 'center',
  color: colors.secondaryText,
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
}

const notificationCard = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '18px',
  marginBottom: '14px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  cursor: 'pointer',
}

const sidebarBadge = {
  backgroundColor: colors.accent,
  color: colors.white,
  borderRadius: '999px',
  minWidth: '20px',
  height: '20px',
  padding: '0 6px',
  fontSize: '11px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
}

const headerCountBadge = {
  backgroundColor: '#C62828',
  color: colors.white,
  borderRadius: '999px',
  padding: '3px 9px',
  fontSize: '14px',
  marginLeft: '10px',
  verticalAlign: 'middle',
}

const filterTabsRow = {
  display: 'flex',
  gap: '10px',
  marginBottom: '20px',
  flexWrap: 'wrap',
}

const filterTab = {
  padding: '8px 18px',
  borderRadius: '20px',
  border: '1px solid ' + colors.border,
  cursor: 'pointer',
  fontSize: '13px',
  backgroundColor: colors.white,
  color: colors.secondaryText,
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const activeFilterTab = {
  ...filterTab,
  backgroundColor: colors.primary,
  color: colors.white,
  border: '1px solid ' + colors.primary,
}

const emptyInvitationBox = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '50px',
  textAlign: 'center',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  border: '1px solid ' + colors.border,
}

const invitationCard = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '20px 25px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
}

const invitationMeta = {
  color: colors.secondaryText,
  margin: '0 0 6px 0',
  fontSize: '13px',
}

const invitationMessage = {
  backgroundColor: colors.background,
  border: '1px solid ' + colors.border,
  color: colors.text,
  padding: '12px 14px',
  borderRadius: '10px',
  margin: '12px 0 0',
  fontSize: '14px',
  lineHeight: '1.5',
}

const invitationStatusBadge = (status) => ({
  backgroundColor:
    status === 'accepted'
      ? '#E8F5E9'
      : status === 'rejected'
        ? '#FFEBEE'
        : '#FFF3E0',
  color:
    status === 'accepted'
      ? '#2C7A4B'
      : status === 'rejected'
        ? '#C62828'
        : '#C17F3E',
  padding: '5px 12px',
  borderRadius: '20px',
  fontSize: '12px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
})

const acceptButton = {
  backgroundColor: '#2C7A4B',
  color: colors.white,
  border: 'none',
  padding: '9px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}

const rejectButton = {
  backgroundColor: '#FFEBEE',
  color: '#C62828',
  border: 'none',
  padding: '9px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  fontFamily: 'inherit',
}


const recommendedCard = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  display: 'flex',
  alignItems: 'center',
}

const recommendedDetailCard = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const recommendedTag = {
  backgroundColor: colors.background,
  color: colors.accent,
  padding: '3px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  border: `1px solid ${colors.border}`,
  fontWeight: 'bold',
}

const recommendedBackButton = {
  backgroundColor: colors.white,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '9px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  marginBottom: '20px',
  display: 'inline-block',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'all 0.2s ease',
}

const recommendedFavButton = {
  padding: '8px 14px',
  borderRadius: '8px',
  border: `1px solid ${colors.border}`,
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
}

const recommendedFavSmallButton = {
  padding: '6px 12px',
  borderRadius: '8px',
  border: `1px solid ${colors.border}`,
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 'bold',
}

const recommendedDarkButton = {
  backgroundColor: colors.primary,
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
}

const recommendedAccentButton = {
  backgroundColor: colors.accent,
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
}

const recommendedBlueButton = {
  backgroundColor: '#3F51B5',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const recommendedTypeBadge = (type) => ({
  backgroundColor: type === 'bachelor' ? '#E8F0FE' : '#E8F5E9',
  color: type === 'bachelor' ? '#3F51B5' : '#2C7A4B',
  padding: '2px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
})


const searchCard = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'box-shadow 0.2s, transform 0.2s',
}

const searchDetailCard = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const searchPageInput = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: '10px',
  border: '1px solid ' + colors.border,
  backgroundColor: colors.card,
  fontSize: '15px',
  color: colors.text,
  outline: 'none',
  boxSizing: 'border-box',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  marginBottom: '16px',
}

const searchFilterBar = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '18px',
  marginBottom: '18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  display: 'flex',
  gap: '14px',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
}

const searchFilterItem = {
  flex: '1',
  minWidth: '130px',
}

const searchFilterLabel = {
  display: 'block',
  color: colors.secondaryText,
  fontSize: '11px',
  marginBottom: '5px',
  fontWeight: 'bold',
}

const searchFilterSelect = {
  width: '100%',
  padding: '9px 10px',
  borderRadius: '8px',
  border: '1px solid ' + colors.border,
  backgroundColor: colors.background,
  color: colors.text,
  fontSize: '13px',
  cursor: 'pointer',
  boxSizing: 'border-box',
}

const searchClearButton = {
  backgroundColor: 'transparent',
  border: '1px solid ' + colors.border,
  color: colors.secondaryText,
  padding: '9px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
}

const searchResultCount = {
  color: colors.secondaryText,
  fontSize: '13px',
  marginBottom: '14px',
}

const searchTag = {
  backgroundColor: colors.background,
  color: colors.accent,
  padding: '3px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  border: '1px solid ' + colors.border,
  fontWeight: 'bold',
}

const searchBackButton = {
  backgroundColor: colors.card,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '9px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  marginBottom: '20px',
  display: 'inline-block',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'all 0.2s ease',
}

const searchPrimaryButton = {
  backgroundColor: colors.primary,
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
  border: 'none',
  cursor: 'pointer',
}

const searchAccentButton = {
  backgroundColor: colors.accent,
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
  border: 'none',
  cursor: 'pointer',
}

const searchBlueButton = {
  backgroundColor: '#3F51B5',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const searchTypeBadge = (type) => ({
  backgroundColor: type === 'bachelor' ? '#E8F0FE' : '#E8F5E9',
  color: type === 'bachelor' ? '#3F51B5' : '#2C7A4B',
  padding: '2px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
})

const searchAvatar = (size) => ({
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  color: 'white',
  flexShrink: 0,
})

const searchEmptyStateStyle = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '60px',
  textAlign: 'center',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}


const studentProjectsTopBar = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '16px',
  flexWrap: 'wrap',
  marginBottom: '18px',
}

const studentProjectsCountBadge = {
  backgroundColor: '#F5F0E8',
  color: colors.accent,
  border: '1px solid ' + colors.border,
  borderRadius: '999px',
  padding: '6px 14px',
  fontSize: '13px',
  fontWeight: 'bold',
}

const studentProjectListCard = {
  backgroundColor: colors.white,
  borderRadius: '14px',
  padding: '22px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
}

const studentProjectCardHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '20px',
  flexWrap: 'wrap',
  marginBottom: '12px',
}

const projectMetaLine = {
  margin: '0 0 6px',
  color: colors.secondaryText,
  fontSize: '14px',
}

const projectMetricsGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(82px, 1fr))',
  gap: '10px',
  minWidth: '290px',
}

const projectMetricBox = {
  backgroundColor: colors.background,
  border: '1px solid ' + colors.border,
  borderRadius: '10px',
  padding: '10px',
  textAlign: 'center',
}

const projectMetricValue = {
  display: 'block',
  color: colors.accent,
  fontSize: '18px',
  fontWeight: 'bold',
  marginBottom: '2px',
}

const projectMetricLabel = {
  display: 'block',
  color: colors.secondaryText,
  fontSize: '11px',
  fontWeight: 'bold',
}

const projectStatusBadge = (project) => ({
  display: 'inline-block',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  backgroundColor: project.flagged
    ? '#FFEBEE'
    : project.status === 'Reviewed'
      ? '#EAF6EA'
      : '#FFF3E0',
  color: project.flagged
    ? '#C62828'
    : project.status === 'Reviewed'
      ? '#2C7A4B'
      : '#E65100',
  border: project.flagged
    ? '1px solid #FFCDD2'
    : project.status === 'Reviewed'
      ? '1px solid #B9E0C0'
      : '1px solid #FFE0B2',
})

const studentProjectActionsRow = {
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
  marginTop: '16px',
  paddingTop: '16px',
  borderTop: '1px solid ' + colors.border,
}

const viewTasksButton = {
  backgroundColor: colors.primary,
  color: colors.white,
  border: 'none',
  borderRadius: '8px',
  padding: '9px 16px',
  cursor: 'pointer',
  fontWeight: 'bold',
  marginRight: '8px',
  fontFamily: 'inherit',
}

const studentProjectsBackButton = {
  backgroundColor: colors.white,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '9px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  marginBottom: '20px',
  display: 'inline-block',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'all 0.2s ease',
}

const taskPageHeaderCard = {
  backgroundColor: colors.white,
  borderRadius: '14px',
  padding: '22px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  border: '1px solid ' + colors.border,
  marginBottom: '18px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '20px',
  flexWrap: 'wrap',
}

const taskPageSummaryBox = {
  backgroundColor: colors.background,
  border: '1px solid ' + colors.border,
  borderRadius: '12px',
  padding: '14px 22px',
  minWidth: '90px',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
}

const taskReviewCard = {
  backgroundColor: colors.white,
  borderRadius: '14px',
  padding: '20px',
  boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
  borderLeft: '5px solid ' + colors.accent,
}

const taskReviewTopRow = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '14px',
  marginBottom: '16px',
}

const taskNumberBadge = {
  width: '34px',
  height: '34px',
  borderRadius: '50%',
  backgroundColor: colors.accent,
  color: colors.white,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  flexShrink: 0,
}

const taskFeedbackPanel = {
  backgroundColor: colors.background,
  border: '1px solid ' + colors.border,
  borderRadius: '12px',
  padding: '16px',
}

const feedbackAddedBadge = {
  backgroundColor: '#EAF6EA',
  color: '#2C7A4B',
  border: '1px solid #B9E0C0',
  borderRadius: '999px',
  padding: '4px 10px',
  fontSize: '11px',
  fontWeight: 'bold',
}

const emptyStudentProjectsBox = {
  backgroundColor: colors.white,
  borderRadius: '12px',
  padding: '50px',
  textAlign: 'center',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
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

export default InstructorDashboard
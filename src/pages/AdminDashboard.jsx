import { useEffect, useState } from 'react'
import { useAuth } from '../AuthContext'
import colors from '../colors'
import { allProjects, allPortfolios, allInstructors, allCourses, allMajors } from '../data/searchDummyData'
import LoadingSpinner from '../components/LoadingSpinner'
import MessagesPage from './MessagesPage'

const allSkills = [
  'React', 'Node.js', 'MongoDB', 'Python', 'Java', 'MySQL',
  'TensorFlow', 'Flask', 'C++', 'Arduino', 'IoT', 'Vue.js',
  'Firebase', 'Solidity', 'Web3.js', 'Spring Boot', 'NLP', 'UI/UX Design'
]

const avatarColors = ['#C17F3E', '#2C7A4B', '#3F51B5', '#8E44AD', '#C0392B', '#16A085']

const getInitials = (name = '') =>
  name
    .replace('Dr. ', '')
    .replace('Eng. ', '')
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

const renderStars = (rating) =>
  '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))


function AdminDashboard() {
  const { users, currentUser, createAdminAccount, logout } = useAuth()
  const [selectedSection, setSelectedSection] = useState('Home')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [adminSearchQuery, setAdminSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [moderationFilter, setModerationFilter] = useState('all')
  const [notificationFilter, setNotificationFilter] = useState('all')
  const [instructorRequestFilter, setInstructorRequestFilter] = useState('all')
  const [selectedEmployer, setSelectedEmployer] = useState(null)

  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [actionFeedback, setActionFeedback] = useState('')
  const [loadingAction, setLoadingAction] = useState('')

  const showActionFeedback = (message) => {
    if (!message) return
    setActionFeedback(message)
    setTimeout(() => setActionFeedback(''), 4000)
  }

  const withLoading = (key, delayMs, fn) => {
    setLoadingAction(key)
    setTimeout(() => {
      fn()
      setLoadingAction('')
    }, delayMs)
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
  const [searchProjectFlagReason, setSearchProjectFlagReason] = useState('')
  const [searchProjectMessage, setSearchProjectMessage] = useState('')

  const [portfolioQuery, setPortfolioQuery] = useState('')
  const [selectedMajor, setSelectedMajor] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('')
  const [portfolioSort, setPortfolioSort] = useState('projects_desc')
  const [selectedSearchPortfolio, setSelectedSearchPortfolio] = useState(null)

  const [instructorQuery, setInstructorQuery] = useState('')
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('')
  const [selectedSearchInstructor, setSelectedSearchInstructor] = useState(null)

  const [adminForm, setAdminForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
  })

  const [adminError, setAdminError] = useState('')
  const [adminMessage, setAdminMessage] = useState('')

  const [userStatuses, setUserStatuses] = useState(() => {
    return JSON.parse(localStorage.getItem('admin_user_statuses')) || {}
  })

  const defaultEmployerApplications = [
    {
      id: 1,
      companyName: 'Microsoft',
      contactEmail: 'hr@microsoft.com',
      industry: 'Technology',
      companySize: '10,000+ employees',
      website: 'https://microsoft.com',
      address: 'Smart Village, Cairo',
      description: 'Technology company offering software, cloud, and AI solutions.',
      documents: [
        { id: 1, name: 'Company Registration.pdf', url: '#' },
        { id: 2, name: 'Tax Card.pdf', url: '#' },
      ],
      status: 'Pending',
      appliedDate: '2026-04-28',
    },
    {
      id: 2,
      companyName: 'Valeo',
      contactEmail: 'careers@valeo.com',
      industry: 'Automotive Software',
      companySize: '5,000+ employees',
      website: 'https://valeo.com',
      address: 'Cairo Festival City',
      description: 'Automotive technology company working on embedded software and smart mobility.',
      documents: [
        { id: 1, name: 'Commercial Register.pdf', url: '#' },
        { id: 2, name: 'Company Profile.pdf', url: '#' },
      ],
      status: 'Accepted',
      appliedDate: '2026-04-24',
    },
    {
      id: 3,
      companyName: 'SmallTech Solutions',
      contactEmail: 'info@smalltech.com',
      industry: 'Software Development',
      companySize: '20-50 employees',
      website: 'https://smalltech.com',
      address: 'New Cairo',
      description: 'Local software house building websites and business management systems.',
      documents: [
        { id: 1, name: 'Business License.pdf', url: '#' },
      ],
      status: 'Rejected',
      appliedDate: '2026-04-20',
    },
  ]

  const defaultCourses = [
    {
      id: 1,
      code: 'CSEN401',
      name: 'Computer Programming Lab',
      department: 'Computer Science',
      instructorEmail: 'sara@guc.edu.eg',
    },
    {
      id: 2,
      code: 'DMET501',
      name: 'Database Systems',
      department: 'Digital Media Engineering',
      instructorEmail: 'sara@guc.edu.eg',
    },
    {
      id: 3,
      code: 'CSEN501',
      name: 'Software Engineering',
      department: 'Computer Science',
      instructorEmail: '',
    },
  ]

  const defaultInstructorRequests = [
    {
      id: 1,
      instructorName: 'Sara Mohamed',
      instructorEmail: 'sara@guc.edu.eg',
      courseCode: 'CSEN501',
      courseName: 'Software Engineering',
      requestType: 'Link',
      reason: 'I will be teaching this course this semester and need access to manage projects.',
      status: 'Pending',
      requestDate: '2026-04-29',
    },
    {
      id: 2,
      instructorName: 'Sara Mohamed',
      instructorEmail: 'sara@guc.edu.eg',
      courseCode: 'DMET501',
      courseName: 'Database Systems',
      requestType: 'Unlink',
      reason: 'I am no longer responsible for this course.',
      status: 'Pending',
      requestDate: '2026-04-27',
    },
    {
      id: 3,
      instructorName: 'Omar Hassan',
      instructorEmail: 'omar@guc.edu.eg',
      courseCode: 'CSEN401',
      courseName: 'Computer Programming Lab',
      requestType: 'Link',
      reason: 'I am assisting with this course and need access.',
      status: 'Rejected',
      requestDate: '2026-04-24',
    },
  ]

  const defaultFlaggedProjects = [
    {
      id: 1,
      title: 'AI Chatbot',
      studentName: 'Omar Samir',
      flagReason: 'Project description contains inappropriate wording.',
      projectStatus: 'Active',
      appealMessage: 'I edited the description and removed the inappropriate wording.',
      dateFlagged: '2026-04-28',
    },
    {
      id: 2,
      title: 'E-Commerce Website',
      studentName: 'Ahmed Ali',
      flagReason: 'Project was flagged as duplicate content.',
      projectStatus: 'Deactivated',
      appealMessage: '',
      dateFlagged: '2026-04-25',
    },
    {
      id: 3,
      title: 'Hospital Management System',
      studentName: 'Mariam Hassan',
      flagReason: 'Project was reported for using copyrighted screenshots.',
      projectStatus: 'Active',
      appealMessage: 'The screenshots were only used as placeholders for the prototype.',
      dateFlagged: '2026-04-20',
    },
  ]

  const defaultNotifications = [
    {
      id: 1,
      title: 'Course link request received',
      message: 'Sara Mohamed requested to link to Software Engineering.',
      type: 'Link Request',
      date: '2026-04-29',
      unread: true,
      targetSection: 'Instructor Requests',
    },
    {
      id: 2,
      title: 'Course unlink request received',
      message: 'Sara Mohamed requested to unlink from Database Systems.',
      type: 'Unlink Request',
      date: '2026-04-27',
      unread: true,
      targetSection: 'Instructor Requests',
    },
    {
      id: 3,
      title: 'Course link request received',
      message: 'Omar Hassan requested to link to Computer Programming Lab.',
      type: 'Link Request',
      date: '2026-04-26',
      unread: true,
      targetSection: 'Instructor Requests',
    },
    {
      id: 4,
      title: 'Course unlink request received',
      message: 'Nour Ibrahim requested to unlink from Internet Applications.',
      type: 'Unlink Request',
      date: '2026-04-25',
      unread: false,
      targetSection: 'Instructor Requests',
    },
    {
      id: 5,
      title: 'Course link request reviewed',
      message: "Omar Hassan's link request for Computer Programming Lab was reviewed.",
      type: 'Link Request',
      date: '2026-04-24',
      unread: false,
      targetSection: 'Instructor Requests',
    },
    {
      id: 6,
      title: 'Course unlink request reviewed',
      message: "Sara Mohamed's unlink request from Database Systems was reviewed.",
      type: 'Unlink Request',
      date: '2026-04-23',
      unread: false,
      targetSection: 'Instructor Requests',
    },
    {
      id: 7,
      title: 'Urgent link request pending',
      message: 'Layla Hassan requested to link to Bachelor Project and is waiting for approval.',
      type: 'Link Request',
      date: '2026-04-22',
      unread: true,
      targetSection: 'Instructor Requests',
    },
    {
      id: 8,
      title: 'Course unlink request received',
      message: 'Dr. Khaled Nour requested to unlink from Embedded Systems.',
      type: 'Unlink Request',
      date: '2026-04-21',
      unread: false,
      targetSection: 'Instructor Requests',
    },
  ]

  const [employerApplications, setEmployerApplications] = useState(() => {
    return JSON.parse(localStorage.getItem('admin_employer_applications')) || defaultEmployerApplications
  })

  const [courses, setCourses] = useState(() => {
    return JSON.parse(localStorage.getItem('admin_courses')) || defaultCourses
  })

  const [instructorRequests, setInstructorRequests] = useState(() => {
    return JSON.parse(localStorage.getItem('admin_instructor_requests')) || defaultInstructorRequests
  })

  const [flaggedProjects, setFlaggedProjects] = useState(() => {
    return JSON.parse(localStorage.getItem('admin_flagged_projects')) || defaultFlaggedProjects
  })

  const [notifications, setNotifications] = useState(() => {
    const savedNotifications = JSON.parse(localStorage.getItem('admin_notifications') || 'null')

    if (Array.isArray(savedNotifications) && savedNotifications.length >= defaultNotifications.length) {
      return savedNotifications
    }

    localStorage.setItem('admin_notifications', JSON.stringify(defaultNotifications))
    return defaultNotifications
  })

  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem('admin_notifications_enabled')
    return saved === null ? true : saved === 'true'
  })

  const [courseForm, setCourseForm] = useState({
    code: '',
    name: '',
    department: '',
    instructorEmail: '',
  })

  const [editingCourseId, setEditingCourseId] = useState(null)
  const [courseError, setCourseError] = useState('')
  const [courseMessage, setCourseMessage] = useState('')
  const [instructorRequestMessage, setInstructorRequestMessage] = useState('')
  const [moderationMessage, setModerationMessage] = useState('')
  const [notificationMessage, setNotificationMessage] = useState('')
  const [employerMessage, setEmployerMessage] = useState('')

  const isOriginalAdmin =
    currentUser?.isOriginalAdmin === true ||
    (
      Number(currentUser?.id) === 3 &&
      currentUser?.email === 'admin@guc.edu.eg' &&
      currentUser?.role === 'admin' &&
      (!('password' in (currentUser || {})) || currentUser?.password === '123456')
    )

  const [createdAdmins, setCreatedAdmins] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('admin_created_admins_local') || '[]')
    } catch {
      return []
    }
  })

  const platformUsers = [
    ...users,
    ...createdAdmins.filter(admin =>
      !users.some(user => user.email === admin.email || user.username === admin.username)
    ),
  ]

  const students = platformUsers.filter(user => user.role === 'student')
  const instructors = platformUsers.filter(user => user.role === 'instructor')
  const employers = platformUsers.filter(user => user.role === 'employer')
  const admins = platformUsers.filter(user => user.role === 'admin')

  const getUserDisplayName = (user) => {
    if (user.role === 'employer') return user.companyName || 'Unnamed Company'
    return `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Unnamed User'
  }

  const getUserStatus = (user) => {
    return userStatuses[user.email] || 'Active'
  }

  const updateUserStatus = (email, status) => {
    const updatedStatuses = { ...userStatuses, [email]: status }
    setUserStatuses(updatedStatuses)
    localStorage.setItem('admin_user_statuses', JSON.stringify(updatedStatuses))
    showActionFeedback(`User account ${status.toLowerCase()} successfully`)
  }

  const saveEmployerApplications = (updatedApplications) => {
    setEmployerApplications(updatedApplications)
    localStorage.setItem('admin_employer_applications', JSON.stringify(updatedApplications))
  }

  const saveCourses = (updatedCourses) => {
    setCourses(updatedCourses)
    localStorage.setItem('admin_courses', JSON.stringify(updatedCourses))
  }

  const saveInstructorRequests = (updatedRequests) => {
    setInstructorRequests(updatedRequests)
    localStorage.setItem('admin_instructor_requests', JSON.stringify(updatedRequests))
  }

  const saveFlaggedProjects = (updatedProjects) => {
    setFlaggedProjects(updatedProjects)
    localStorage.setItem('admin_flagged_projects', JSON.stringify(updatedProjects))
  }

  const saveNotifications = (updatedNotifications) => {
    setNotifications(updatedNotifications)
    localStorage.setItem('admin_notifications', JSON.stringify(updatedNotifications))
  }

  const filteredUsers = platformUsers.filter(user => {
    if (roleFilter === 'all') return true
    return user.role === roleFilter
  })

  const filteredInstructorRequests = instructorRequests.filter(request => {
    if (instructorRequestFilter === 'all') return true
    if (instructorRequestFilter === 'Link') return request.requestType === 'Link'
    if (instructorRequestFilter === 'Unlink') return request.requestType === 'Unlink'
    return request.status === instructorRequestFilter
  })

  const filteredFlaggedProjects = flaggedProjects.filter(project => {
    if (moderationFilter === 'all') return true
    if (moderationFilter === 'With Appeal') return Boolean(project.appealMessage)
    if (moderationFilter === 'No Appeal') return !project.appealMessage
    return project.projectStatus === moderationFilter
  })

  const adminRequestNotifications = notifications.filter(notification =>
    notification.type === 'Link Request' ||
    notification.type === 'Unlink Request' ||
    notification.type === 'Instructor Requests'
  )

  const filteredNotifications = adminRequestNotifications

  const activeUsersCount = platformUsers.filter(user => getUserStatus(user) === 'Active').length
  const deactivatedUsersCount = platformUsers.filter(user => getUserStatus(user) === 'Deactivated').length
  const pendingEmployerApplications = employerApplications.filter(app => app.status === 'Pending').length
  const pendingInstructorRequests = instructorRequests.filter(request => request.status === 'Pending').length
  const activeProjectsCount = flaggedProjects.filter(project => project.projectStatus === 'Active').length
  const deactivatedProjectsCount = flaggedProjects.filter(project => project.projectStatus === 'Deactivated').length
  const unreadNotificationsCount = adminRequestNotifications.filter(notification => notification.unread).length

  const totalProjectsCount = allProjects.length
const totalCoursesCount = courses.length

const adminSearchText = adminSearchQuery.toLowerCase().trim()

const adminSearchResults = [
  ...platformUsers
    .filter(user => {
      const name =
        user.role === 'employer'
          ? user.companyName || ''
          : `${user.firstName || ''} ${user.lastName || ''}`

      return (
        name.toLowerCase().includes(adminSearchText) ||
        user.email?.toLowerCase().includes(adminSearchText) ||
        user.role?.toLowerCase().includes(adminSearchText)
      )
    })
    .map(user => ({
      id: user.email,
      type: 'User',
      title:
        user.role === 'employer'
          ? user.companyName || 'Unnamed Company'
          : `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Unnamed User',
      subtitle: `${user.email} · ${user.role}`,
      action: () => setSelectedSection('Users'),
    })),

  ...courses
    .filter(course => {
      return (
        course.code.toLowerCase().includes(adminSearchText) ||
        course.name.toLowerCase().includes(adminSearchText) ||
        course.department.toLowerCase().includes(adminSearchText) ||
        course.instructorEmail.toLowerCase().includes(adminSearchText)
      )
    })
    .map(course => ({
      id: course.id,
      type: 'Course',
      title: `${course.code} - ${course.name}`,
      subtitle: `${course.department} · ${course.instructorEmail || 'No instructor assigned'}`,
      action: () => setSelectedSection('Courses'),
    })),

  ...flaggedProjects
    .filter(project => {
      return (
        project.title.toLowerCase().includes(adminSearchText) ||
        project.studentName.toLowerCase().includes(adminSearchText) ||
        project.flagReason.toLowerCase().includes(adminSearchText) ||
        project.projectStatus.toLowerCase().includes(adminSearchText)
      )
    })
    .map(project => ({
      id: project.id,
      type: 'Project',
      title: project.title,
      subtitle: `${project.studentName} · ${project.projectStatus} · ${project.flagReason}`,
      action: () => setSelectedSection('Project Moderation'),
    })),
].filter(result => adminSearchText !== '')

const stats = [
    { title: 'Total Users', value: platformUsers.length },
    { title: 'Employers', value: employers.length },
    { title: 'Students', value: students.length },
    { title: 'Course Instructors', value: instructors.length },
    { title: 'Total Projects', value: totalProjectsCount },
    { title: 'Total Courses', value: totalCoursesCount },
  ]

  const instructorNames = allInstructors.map(i => i.name)

  const normalizeList = (value) => {
    if (Array.isArray(value)) return value.filter(Boolean)
    if (typeof value === 'string') {
      return value
        .split(',')
        .map(item => item.trim())
        .filter(Boolean)
    }
    return []
  }

  const adminInstructorProfiles = [
    ...allInstructors.map(instructor => ({
      id: 'search-' + instructor.id,
      name: instructor.name,
      email: instructor.email || 'No email added',
      education: instructor.education || 'No education background added',
      bio: instructor.bio || 'No biography added yet.',
      researchInterests: normalizeList(instructor.researchInterests),
      linkedCourses: instructor.courses || [],
    })),
    ...instructors.map(instructor => ({
      id: 'user-' + (instructor.id || instructor.email),
      name: getUserDisplayName(instructor),
      email: instructor.email || 'No email added',
      education: instructor.education || instructor.educationBackground || 'No education background added',
      bio: instructor.bio || instructor.biography || 'No biography added yet.',
      researchInterests: normalizeList(instructor.researchInterests),
      linkedCourses: [
        ...normalizeList(instructor.linkedCourses),
        ...courses
          .filter(course => course.instructorEmail && course.instructorEmail === instructor.email)
          .map(course => course.name),
      ],
    })),
  ].filter((instructor, index, array) => {
    const key = (instructor.email || instructor.name).toLowerCase()
    return array.findIndex(item => (item.email || item.name).toLowerCase() === key) === index
  })

  const getInstructorLinkedCourseDetails = (instructor) => {
    const linkedCourseNames = Array.from(new Set([
      ...(instructor.linkedCourses || []),
      ...courses
        .filter(course => course.instructorEmail && course.instructorEmail === instructor.email)
        .map(course => course.name),
    ]))

    return linkedCourseNames.map(courseName => {
      const matchedCourse = courses.find(course =>
        course.name === courseName ||
        course.code === courseName ||
        (course.instructorEmail && course.instructorEmail === instructor.email && course.name === courseName)
      )

      return {
        name: matchedCourse?.name || courseName,
        code: matchedCourse?.code || 'No code added',
        department: matchedCourse?.department || 'No department added',
      }
    })
  }

  const instructorCourseOptions = Array.from(new Set([
    ...allCourses,
    ...courses.map(course => course.name),
    ...courses.map(course => course.code),
    ...adminInstructorProfiles.flatMap(instructor => instructor.linkedCourses || []),
  ])).filter(Boolean)

  const filteredSearchProjects = allProjects
    .filter(project => {
      const matchesSearch =
        projectQuery === '' ||
        project.title.toLowerCase().includes(projectQuery.toLowerCase())

      const matchesCourse = selectedCourse === '' || project.course === selectedCourse
      const matchesInstructor = selectedInstructor === '' || project.instructor === selectedInstructor
      const matchesFrom = dateFrom === '' || project.createdAt >= dateFrom
      const matchesTo = dateTo === '' || project.createdAt <= dateTo

      return matchesSearch && matchesCourse && matchesInstructor && matchesFrom && matchesTo
    })
    .sort((a, b) => {
      if (projectSort === 'date_desc') return new Date(b.createdAt) - new Date(a.createdAt)
      if (projectSort === 'date_asc') return new Date(a.createdAt) - new Date(b.createdAt)
      if (projectSort === 'rating_desc') return b.rating - a.rating
      if (projectSort === 'rating_asc') return a.rating - b.rating
      return 0
    })

  const filteredSearchPortfolios = allPortfolios
    .filter(portfolio => {
      const matchesSearch =
        portfolioQuery === '' ||
        portfolio.studentName.toLowerCase().includes(portfolioQuery.toLowerCase()) ||
        portfolio.email.toLowerCase().includes(portfolioQuery.toLowerCase())

      const matchesMajor = selectedMajor === '' || portfolio.major === selectedMajor
      const matchesSkill = selectedSkill === '' || portfolio.skills.includes(selectedSkill)

      return matchesSearch && matchesMajor && matchesSkill
    })
    .sort((a, b) =>
      portfolioSort === 'projects_desc'
        ? b.projectCount - a.projectCount
        : a.projectCount - b.projectCount
    )

  const filteredSearchInstructors = adminInstructorProfiles.filter(instructor => {
    const linkedCourseDetails = getInstructorLinkedCourseDetails(instructor)
    const normalizedInstructorQuery = instructorQuery.toLowerCase().trim()
    const normalizedCourseFilter = selectedCourseFilter.toLowerCase().trim()

    const matchesSearch =
      normalizedInstructorQuery === '' ||
      instructor.name.toLowerCase().includes(normalizedInstructorQuery) ||
      instructor.email.toLowerCase().includes(normalizedInstructorQuery) ||
      linkedCourseDetails.some(course =>
        course.name.toLowerCase().includes(normalizedInstructorQuery) ||
        course.code.toLowerCase().includes(normalizedInstructorQuery) ||
        course.department.toLowerCase().includes(normalizedInstructorQuery)
      )

    const matchesCourse =
      normalizedCourseFilter === '' ||
      linkedCourseDetails.some(course =>
        course.name.toLowerCase() === normalizedCourseFilter ||
        course.code.toLowerCase() === normalizedCourseFilter
      )

    return matchesSearch && matchesCourse
  })

  const getPageSubtitle = () => {
    if (selectedSection === 'Home') {
      return 'View platform usage statistics and manage admin workflows.'
    }

    if (selectedSection === 'Users') {
      return ''
    }

    if (selectedSection === 'Employer Applications') {
      return ''
    }

    if (selectedSection === 'Courses') {
      return ''
    }

    if (selectedSection === 'Instructor Requests') {
      return ''
    }

    if (selectedSection === 'Project Moderation') {
      return ''
    }

    if (selectedSection === 'Search') {
      return 'Search across projects, portfolios, and instructors on the platform.'
    }

    if (selectedSection === 'Statistics') {
      return ''
    }

    if (selectedSection === 'Notifications') {
      return 'Track important admin updates and platform alerts.'
    }

    return 'Manage administrator access and platform settings.'
  }

  const handleAdminFormChange = (e) => {
    const { name, value } = e.target
    setAdminForm({ ...adminForm, [name]: value })
  }

  const handleCreateAdmin = () => {
    setAdminError('')
    setAdminMessage('')

    if (!isOriginalAdmin) {
      setAdminError('Only the original admin account can create new admin accounts')
      return
    }

    const username = adminForm.username.trim()

    if (!username) {
      setAdminError('Please enter a username')
      return
    }

    if (!adminForm.password) {
      setAdminError('Please enter a password')
      return
    }

    if (adminForm.password.length < 6) {
      setAdminError('Password must be at least 6 characters')
      return
    }

    if (adminForm.password !== adminForm.confirmPassword) {
      setAdminError('Passwords do not match')
      return
    }

    const newAdminEmail = `${username}@admin.guchub`
    const usernameExists = platformUsers.some(user =>
      user.username?.toLowerCase() === username.toLowerCase() ||
      user.email?.toLowerCase() === newAdminEmail.toLowerCase()
    )

    if (usernameExists) {
      setAdminError('An admin with this username already exists')
      return
    }

    const newAdmin = {
      id: Date.now(),
      username,
      email: newAdminEmail,
      password: adminForm.password,
      role: 'admin',
      firstName: 'Admin',
      lastName: username,
      isOriginalAdmin: false,
      otp: '123456',
    }

    let contextResult = { success: true }

    if (typeof createAdminAccount === 'function') {
      try {
        contextResult = createAdminAccount({
          username,
          password: adminForm.password,
        }) || { success: true }
      } catch (error) {
        contextResult = { success: false, message: error?.message || 'Could not create admin through AuthContext' }
      }
    }

    if (contextResult.success === false) {
      setAdminError(contextResult.message || 'Could not create admin account')
      return
    }

    const updatedCreatedAdmins = [newAdmin, ...createdAdmins]
      .filter((admin, index, array) =>
        array.findIndex(item => item.email === admin.email || item.username === admin.username) === index
      )

    setCreatedAdmins(updatedCreatedAdmins)
    localStorage.setItem('admin_created_admins_local', JSON.stringify(updatedCreatedAdmins))

    try {
      const storedUsers = JSON.parse(localStorage.getItem('guchub_users') || '[]')
      const updatedStoredUsers = [
        ...storedUsers.filter(user => user.email !== newAdmin.email && user.username !== newAdmin.username),
        newAdmin,
      ]
      localStorage.setItem('guchub_users', JSON.stringify(updatedStoredUsers))
    } catch {
      // AuthContext still created the account; this fallback only prevents localStorage parse issues from breaking the UI.
    }

    setAdminMessage(`Admin account created successfully. Login email: ${newAdminEmail}`)

    setAdminForm({
      username: '',
      password: '',
      confirmPassword: '',
    })
  }

  const updateEmployerApplicationStatus = (applicationId, newStatus) => {
    const application = employerApplications.find(a => a.id === applicationId)
    const email = application?.contactEmail || ''
    const loadingKey = `employer-${applicationId}-${newStatus}`

    withLoading(loadingKey, 1000, () => {
      const updatedApplications = employerApplications.map(a =>
        a.id === applicationId ? { ...a, status: newStatus } : a
      )
      saveEmployerApplications(updatedApplications)

      if (newStatus === 'Accepted') {
        setEmployerMessage(`Application submitted — a notification email has been sent to ${email}. Their account will be reviewed and processed shortly.`)
      } else if (newStatus === 'Rejected') {
        setEmployerMessage(`Application rejected. A notification email has been sent to ${email} with the decision.`)
      } else {
        setEmployerMessage(`Employer application ${newStatus.toLowerCase()} successfully`)
      }

      if (selectedEmployer?.id === applicationId) {
        setSelectedEmployer({ ...selectedEmployer, status: newStatus })
      }
    })
  }

  const viewDocument = (document) => {
    alert(`Viewing document: ${document.name}`)
  }

  const downloadDocument = (document) => {
    alert(`Downloading document: ${document.name}`)
  }

  const getInstructorName = (email) => {
    const instructor = instructors.find(user => user.email === email)
    return instructor ? getUserDisplayName(instructor) : 'Not assigned'
  }

  const handleCourseChange = (e) => {
    const { name, value } = e.target
    setCourseForm({ ...courseForm, [name]: value })
  }

  const resetCourseForm = () => {
    setCourseForm({
      code: '',
      name: '',
      department: '',
      instructorEmail: '',
    })

    setEditingCourseId(null)
    setCourseError('')
  }

  const handleSaveCourse = () => {
    if (!courseForm.code) {
      setCourseError('Please enter the course code')
      return
    }

    if (!courseForm.name) {
      setCourseError('Please enter the course name')
      return
    }

    if (!courseForm.department) {
      setCourseError('Please enter the department')
      return
    }

    const duplicateCourse = courses.find(course =>
      course.code.toLowerCase() === courseForm.code.toLowerCase() &&
      course.id !== editingCourseId
    )

    if (duplicateCourse) {
      setCourseError('A course with this code already exists')
      return
    }

    if (editingCourseId) {
      const updatedCourses = courses.map(course =>
        course.id === editingCourseId
          ? {
              ...course,
              code: courseForm.code,
              name: courseForm.name,
              department: courseForm.department,
              instructorEmail: courseForm.instructorEmail,
            }
          : course
      )

      saveCourses(updatedCourses)
      setCourseMessage('Course updated successfully')
    } else {
      const newCourse = {
        id: Date.now(),
        code: courseForm.code,
        name: courseForm.name,
        department: courseForm.department,
        instructorEmail: courseForm.instructorEmail,
      }

      saveCourses([newCourse, ...courses])
      setCourseMessage('Course added successfully')
    }

    resetCourseForm()
  }

  const handleEditCourse = (course) => {
    setCourseForm({
      code: course.code,
      name: course.name,
      department: course.department,
      instructorEmail: course.instructorEmail,
    })

    setEditingCourseId(course.id)
    setCourseError('')
    setCourseMessage('')
  }

  const handleDeleteCourse = (courseId) => {
    openDeleteConfirm({
      title: 'Delete Course?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Delete',
      onConfirm: () => {
        const updatedCourses = courses.filter(course => course.id !== courseId)
        saveCourses(updatedCourses)
        setCourseMessage('Course deleted successfully')

        if (editingCourseId === courseId) resetCourseForm()
      },
    })
  }

  const handleInstructorRequestDecision = (requestId, decision) => {
    const selectedRequest = instructorRequests.find(request => request.id === requestId)

    if (!selectedRequest) return

    const loadingKey = `instructor-${requestId}-${decision}`

    withLoading(loadingKey, 1000, () => {
      const previousStatus = selectedRequest.status

      const updatedRequests = instructorRequests.map(request =>
        request.id === requestId
          ? { ...request, status: decision }
          : request
      )

      saveInstructorRequests(updatedRequests)

      const updatedCourses = courses.map(course => {
        if (course.code !== selectedRequest.courseCode) return course

        if (decision === 'Accepted' && selectedRequest.requestType === 'Link') {
          return { ...course, instructorEmail: selectedRequest.instructorEmail }
        }

        if (decision === 'Accepted' && selectedRequest.requestType === 'Unlink') {
          return { ...course, instructorEmail: '' }
        }

        if (
          (decision === 'Rejected' || decision === 'Pending') &&
          previousStatus === 'Accepted' &&
          selectedRequest.requestType === 'Link'
        ) {
          return {
            ...course,
            instructorEmail:
              course.instructorEmail === selectedRequest.instructorEmail
                ? ''
                : course.instructorEmail,
          }
        }

        if (
          (decision === 'Rejected' || decision === 'Pending') &&
          previousStatus === 'Accepted' &&
          selectedRequest.requestType === 'Unlink'
        ) {
          return { ...course, instructorEmail: selectedRequest.instructorEmail }
        }

        return course
      })

      saveCourses(updatedCourses)

      const email = selectedRequest.instructorEmail
      if (decision === 'Accepted') {
        setInstructorRequestMessage(
          selectedRequest.requestType === 'Link'
            ? `Request accepted — ${selectedRequest.instructorName} assigned to ${selectedRequest.courseCode}. A notification email has been sent to ${email}.`
            : `Unlink accepted — ${selectedRequest.instructorName} removed from ${selectedRequest.courseCode}. A notification email has been sent to ${email}.`
        )
      } else if (decision === 'Rejected') {
        setInstructorRequestMessage(`Request rejected. A notification email has been sent to ${email} with the decision.`)
      } else {
        setInstructorRequestMessage('Request moved back to pending.')
      }
    })
  }

  const updateProjectStatus = (projectId, newStatus) => {
    const updatedProjects = flaggedProjects.map(project =>
      project.id === projectId
        ? { ...project, projectStatus: newStatus }
        : project
    )

    saveFlaggedProjects(updatedProjects)
    setModerationMessage(
      newStatus === 'Active'
        ? 'Project activated successfully'
        : 'Project deactivated successfully'
    )
  }

  const getNotificationTargetSection = (notification) => {
    if (notification.targetSection) return notification.targetSection
    if (notification.type === 'Project Moderation' || notification.type === 'Appeal') return 'Project Moderation'
    if (notification.type === 'Employer Applications') return 'Employer Applications'
    if (notification.type === 'Instructor Requests') return 'Instructor Requests'
    if (notification.type === 'User Account') return 'Users'
    if (notification.type === 'Course') return 'Courses'
    return 'Home'
  }

  const openNotificationTarget = (notification) => {
    if (!notificationsEnabled) return

    const targetSection = getNotificationTargetSection(notification)
    setSelectedSection(targetSection)

    const updatedNotifications = notifications.map(item =>
      item.id === notification.id
        ? { ...item, unread: false, targetSection }
        : item
    )

    saveNotifications(updatedNotifications)
    setNotificationMessage('')
  }

  const markNotificationRead = (notificationId) => {
    const updatedNotifications = notifications.map(notification =>
      notification.id === notificationId
        ? { ...notification, unread: false }
        : notification
    )

    saveNotifications(updatedNotifications)
    setNotificationMessage('Notification marked as read')
  }

  const markNotificationUnread = (notificationId) => {
    const updatedNotifications = notifications.map(notification =>
      notification.id === notificationId
        ? { ...notification, unread: true }
        : notification
    )

    saveNotifications(updatedNotifications)
    setNotificationMessage('Notification marked as unread')
  }

  const markAllNotificationsRead = () => {
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      unread: false,
    }))

    saveNotifications(updatedNotifications)
    setNotificationMessage('All notifications marked as read')
  }

  const markAllNotificationsUnread = () => {
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      unread: notification.type === 'Link Request' || notification.type === 'Unlink Request' || notification.type === 'Instructor Requests'
        ? true
        : notification.unread,
    }))

    saveNotifications(updatedNotifications)
    setNotificationMessage('All request notifications marked as unread')
  }

  const toggleNotificationsEnabled = () => {
    const nextValue = !notificationsEnabled
    setNotificationsEnabled(nextValue)
    localStorage.setItem('admin_notifications_enabled', String(nextValue))
    showActionFeedback(nextValue ? 'Notifications turned on' : 'Notifications turned off')
  }

  const deleteNotification = (notificationId) => {
    openDeleteConfirm({
      title: 'Delete Notification?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Delete',
      onConfirm: () => {
        const updatedNotifications = notifications.filter(notification => notification.id !== notificationId)
        saveNotifications(updatedNotifications)
        setNotificationMessage('Notification deleted successfully')
      },
    })
  }

  const getSearchProjectFlag = (project) => {
    if (!project) return null
    return flaggedProjects.find(flaggedProject =>
      flaggedProject.sourceProjectId === project.id ||
      (flaggedProject.title === project.title && flaggedProject.studentName === project.studentName)
    )
  }

  const flagSearchProject = () => {
    if (!selectedSearchProject) return

    const reason = searchProjectFlagReason.trim() || 'Project was flagged by an administrator for review.'
    const existingFlag = getSearchProjectFlag(selectedSearchProject)

    if (existingFlag) {
      const updatedProjects = flaggedProjects.map(project =>
        project.id === existingFlag.id
          ? {
              ...project,
              flagReason: reason,
              projectStatus: 'Active',
              dateFlagged: new Date().toISOString().slice(0, 10),
            }
          : project
      )

      saveFlaggedProjects(updatedProjects)
      setSearchProjectMessage('Project flag updated successfully.')
      return
    }

    const newFlaggedProject = {
      id: Date.now(),
      sourceProjectId: selectedSearchProject.id,
      title: selectedSearchProject.title,
      studentName: selectedSearchProject.studentName || 'Unknown Student',
      flagReason: reason,
      projectStatus: 'Active',
      appealMessage: '',
      dateFlagged: new Date().toISOString().slice(0, 10),
    }

    saveFlaggedProjects([newFlaggedProject, ...flaggedProjects])
    setSearchProjectMessage('Project flagged successfully. You can review it in Project Moderation.')
  }

  const removeSearchProjectFlag = () => {
    if (!selectedSearchProject) return

    openDeleteConfirm({
      title: 'Remove Project Flag?',
      message: 'This action cannot be undone.',
      confirmText: 'Yes, Remove',
      onConfirm: () => {
        const existingFlag = getSearchProjectFlag(selectedSearchProject)
        if (!existingFlag) return

        const updatedProjects = flaggedProjects.filter(project => project.id !== existingFlag.id)
        saveFlaggedProjects(updatedProjects)
        setSearchProjectFlagReason('')
        setSearchProjectMessage('Project flag removed successfully.')
      },
    })
  }

  const openSearchProject = (project) => {
    const existingFlag = getSearchProjectFlag(project)
    setSelectedSearchProject(project)
    setSearchProjectFlagReason(existingFlag?.flagReason || '')
    setSearchProjectMessage('')
  }

  const renderAdminSearchSection = () => {
    if (selectedSearchProject) {
      const existingFlag = getSearchProjectFlag(selectedSearchProject)
      const projectTasks = selectedSearchProject.tasks || []
      const acceptedCollaborators = (selectedSearchProject.collaborators || []).filter(
        collaborator => collaborator.status === 'accepted'
      )
      const completedTasks = projectTasks.filter(task => task.status === 'completed').length
      const pendingTasks = projectTasks.filter(task => task.status === 'pending').length
      const postponedTasks = projectTasks.filter(task => task.status === 'postponed').length
      const completionRate = projectTasks.length > 0
        ? Math.round((completedTasks / projectTasks.length) * 100)
        : 0

      return (
        <>
          <button
            onClick={() => {
              setSelectedSearchProject(null)
              setSearchProjectFlagReason('')
              setSearchProjectMessage('')
            }}
            style={searchBackBtnStyle}
            {...searchBackButtonEvents}
          >
            ← Back to Results
          </button>

          <div style={searchProjectDetailShellStyle}>
            <div style={searchProjectHeroStyle}>
              <div>
                <div style={searchProjectBadgeRowStyle}>
                  <span style={searchTypeBadgeStyle(selectedSearchProject.type)}>
                    {selectedSearchProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}
                  </span>

                  <span style={searchStatusBadgeStyle(selectedSearchProject.visibility || 'public')}>
                    {(selectedSearchProject.visibility || 'public') === 'public' ? 'Public' : 'Private'}
                  </span>

                  {existingFlag && (
                    <span style={searchFlaggedBadgeStyle}>Flagged</span>
                  )}
                </div>

                <h1 style={searchProjectHeroTitleStyle}>{selectedSearchProject.title}</h1>

                <p style={searchProjectHeroMetaStyle}>
                  {selectedSearchProject.course} • {selectedSearchProject.instructor} • {selectedSearchProject.studentName}
                </p>
              </div>

              <div style={searchProjectRatingBoxStyle}>
                <div style={{ color: '#F5A623', fontSize: '20px' }}>
                  {renderStars(selectedSearchProject.rating || 0)}
                </div>
                <div style={searchResultCountStyle}>{selectedSearchProject.rating || 0}/5</div>
              </div>
            </div>

            {searchProjectMessage && (
              <p style={searchSuccessMessageStyle}>{searchProjectMessage}</p>
            )}

            <div style={searchProjectStatsGridStyle}>
              {[
                ['Course', selectedSearchProject.course || 'Not specified'],
                ['Instructor', selectedSearchProject.instructor || 'Not assigned'],
                ['Student', selectedSearchProject.studentName || 'Unknown student'],
                ['Created', selectedSearchProject.createdAt || 'Not specified'],
                ['Project Type', selectedSearchProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'],
                ['Visibility', selectedSearchProject.visibility || 'Public'],
                ['Tasks', projectTasks.length],
                ['Collaborators', acceptedCollaborators.length],
              ].map(([label, value], index) => (
                <div key={index} style={searchInfoBlockStyle}>
                  <div style={searchInfoLabelStyle}>{label}</div>
                  <div style={searchInfoValueStyle}>{value}</div>
                </div>
              ))}
            </div>

            <div style={searchProjectTwoColumnStyle}>
              <div style={searchProjectPanelStyle}>
                <h3 style={searchProjectPanelTitleStyle}>Project Description</h3>
                <p style={searchBodyTextStyle}>
                  {selectedSearchProject.description || 'No description added.'}
                </p>

                <h3 style={searchProjectPanelTitleStyle}>Technologies</h3>
                <div style={searchTagRowStyle}>
                  {(selectedSearchProject.programmingLanguages || []).length > 0 ? (
                    selectedSearchProject.programmingLanguages.map((language, index) => (
                      <span key={index} style={searchTagStyle}>{language}</span>
                    ))
                  ) : (
                    <p style={searchMutedTextStyle}>No technologies listed.</p>
                  )}
                </div>

                <h3 style={searchProjectPanelTitleStyle}>Project Links</h3>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {selectedSearchProject.githubLink && (
                    <a href={selectedSearchProject.githubLink} target="_blank" rel="noreferrer" style={searchPrimaryLinkStyle}>
                      GitHub →
                    </a>
                  )}

                  {selectedSearchProject.demoVideo && (
                    <a href={selectedSearchProject.demoVideo} target="_blank" rel="noreferrer" style={searchAccentLinkStyle}>
                      Demo →
                    </a>
                  )}

                  {selectedSearchProject.thesis && (
                    <button style={searchBlueButtonStyle}>Download Thesis</button>
                  )}

                  {!selectedSearchProject.githubLink && !selectedSearchProject.demoVideo && !selectedSearchProject.thesis && (
                    <p style={searchMutedTextStyle}>No project links added.</p>
                  )}
                </div>
              </div>

              <div style={searchProjectPanelStyle}>
                <h3 style={searchProjectPanelTitleStyle}>Admin Moderation</h3>
                <p style={searchMutedTextStyle}>
                  Flag this project if it violates university rules, contains inappropriate content, or needs admin review.
                </p>

                {existingFlag && (
                  <div style={searchExistingFlagBoxStyle}>
                    <strong>Current flag reason</strong>
                    <p style={{ margin: '6px 0 0 0' }}>{existingFlag.flagReason}</p>
                  </div>
                )}

                <label style={searchFormLabelStyle}>Flag Reason</label>
                <textarea
                  value={searchProjectFlagReason}
                  onChange={(event) => setSearchProjectFlagReason(event.target.value)}
                  placeholder="Write the reason for flagging this project..."
                  style={searchTextareaStyle}
                />

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
                  <button type="button" onClick={flagSearchProject} style={searchDangerButtonStyle}>
                    {existingFlag ? 'Update Flag' : 'Flag Project'}
                  </button>

                  {existingFlag && (
                    <button type="button" onClick={removeSearchProjectFlag} style={searchSecondaryButtonStyle}>
                      Remove Flag
                    </button>
                  )}

                  {existingFlag && (
                    <button
                      type="button"
                      onClick={() => setSelectedSection('Project Moderation')}
                      style={searchAccentButtonStyle}
                    >
                      Open Moderation
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div style={searchProjectTwoColumnStyle}>
              <div style={searchProjectPanelStyle}>
                <h3 style={searchProjectPanelTitleStyle}>Task Overview</h3>

                <div style={searchMiniStatsRowStyle}>
                  {[
                    ['Total Tasks', projectTasks.length, '#4B3A2F'],
                    ['Completed', completedTasks, '#2C7A4B'],
                    ['Pending', pendingTasks, '#1565C0'],
                    ['Postponed', postponedTasks, '#E65100'],
                  ].map(([label, value, color], index) => (
                    <div key={index} style={searchMiniStatStyle}>
                      <strong style={{ color }}>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>

                {projectTasks.length > 0 && (
                  <div style={searchProgressTrackStyle}>
                    <div style={{ ...searchProgressFillStyle, width: `${completionRate}%` }} />
                  </div>
                )}

                <p style={searchMutedTextStyle}>{completionRate}% task completion</p>

                {projectTasks.length === 0 ? (
                  <p style={searchMutedTextStyle}>No tasks added to this project.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {projectTasks.map((task, index) => (
                      <div key={task.id || index} style={searchTaskRowStyle}>
                        <div>
                          <strong>{task.title || task.name || `Task ${index + 1}`}</strong>
                          <p style={searchMutedTextStyle}>{task.description || 'No task description added.'}</p>
                        </div>
                        <span style={searchStatusPillStyle(task.status || 'pending')}>
                          {task.status || 'pending'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={searchProjectPanelStyle}>
                <h3 style={searchProjectPanelTitleStyle}>Collaborators</h3>

                {acceptedCollaborators.length === 0 ? (
                  <p style={searchMutedTextStyle}>No accepted collaborators listed.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {acceptedCollaborators.map((collaborator, index) => (
                      <div key={collaborator.id || collaborator.email || index} style={searchCollaboratorRowStyle}>
                        <div style={searchCollaboratorAvatarStyle}>
                          {getInitials(collaborator.name || collaborator.email || '?')}
                        </div>
                        <div>
                          <strong>{collaborator.name || 'Unnamed collaborator'}</strong>
                          <p style={searchMutedTextStyle}>{collaborator.email || 'No email'} • {collaborator.role || 'Collaborator'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )
    }

    if (selectedSearchPortfolio) {
      const portfolioProjects = allProjects.filter(
        project =>
          project.studentName === selectedSearchPortfolio.studentName ||
          project.studentEmail === selectedSearchPortfolio.email
      )

      return (
        <>
          <button
            onClick={() => setSelectedSearchPortfolio(null)}
            style={searchBackBtnStyle}
            {...searchBackButtonEvents}
          >
            ← Back to Results
          </button>

          <div style={{ maxWidth: '900px' }}>
            <div style={{ ...searchCardStyle, padding: 0, overflow: 'hidden', marginBottom: '16px' }}>
              <div style={searchProfileCoverStyle} />

              <div style={{ padding: '0 30px 25px', position: 'relative' }}>
                <div style={searchProfileTopRowStyle}>
                  <div style={{ position: 'relative', marginTop: '-45px' }}>
                    {selectedSearchPortfolio.photo ? (
                      <img
                        src={selectedSearchPortfolio.photo}
                        alt="Profile"
                        style={searchProfileImageStyle}
                      />
                    ) : (
                      <div
                        style={{
                          ...searchProfileFallbackStyle,
                          backgroundColor: avatarColors[selectedSearchPortfolio.id % avatarColors.length],
                        }}
                      >
                        {getInitials(selectedSearchPortfolio.studentName)}
                      </div>
                    )}
                  </div>
                </div>

                <h2 style={searchProfileNameStyle}>{selectedSearchPortfolio.studentName}</h2>
                <p style={searchProfileMajorStyle}>{selectedSearchPortfolio.major || 'No major added'}</p>
                <p style={searchProfileMetaStyle}>{selectedSearchPortfolio.email} • German University in Cairo</p>

                {selectedSearchPortfolio.linkedIn && (
                  <div style={{ marginTop: '14px' }}>
                    <a href={selectedSearchPortfolio.linkedIn} target="_blank" rel="noreferrer" style={searchLinkedInButtonStyle}>
                      LinkedIn Profile →
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div style={{ ...searchCardStyle, marginBottom: '16px', padding: '25px 30px' }}>
              <h3 style={searchSectionTitleStyle}>About</h3>
              <p style={searchBodyTextStyle}>{selectedSearchPortfolio.bio || 'No bio added yet'}</p>
            </div>

            <div style={{ ...searchCardStyle, marginBottom: '16px', padding: '25px 30px' }}>
              <h3 style={searchSectionTitleStyle}>Skills</h3>
              <div style={searchTagRowStyle}>
                {selectedSearchPortfolio.skills && selectedSearchPortfolio.skills.length > 0 ? (
                  selectedSearchPortfolio.skills.map((skill, index) => (
                    <span key={index} style={searchProfileSkillStyle}>{skill}</span>
                  ))
                ) : (
                  <p style={searchResultCountStyle}>No skills added yet</p>
                )}
              </div>
            </div>

            <div style={{ ...searchCardStyle, padding: '25px 30px' }}>
              <h3 style={searchSectionTitleStyle}>
                Featured Projects
                <span style={searchCountInlineStyle}>({portfolioProjects.length})</span>
              </h3>

              {portfolioProjects.length === 0 ? (
                <div style={searchEmptyInlineStyle}>No featured projects yet</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {portfolioProjects.map(project => (
                    <div key={project.id} style={searchFeaturedProjectRowStyle}>
                      <div onClick={() => openSearchProject(project)} style={{ cursor: 'pointer', flex: 1 }}>
                        <h4 style={searchFeaturedProjectTitleStyle}>{project.title}</h4>
                        <p style={searchResultCountStyle}>{project.course}</p>
                        <p style={searchFeaturedProjectTextStyle}>{project.description}</p>
                        <div style={searchTagRowStyle}>
                          {project.programmingLanguages.map((language, index) => (
                            <span key={index} style={searchSmallTagStyle}>{language}</span>
                          ))}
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

    if (selectedSearchInstructor) {
      const linkedCourseDetails = getInstructorLinkedCourseDetails(selectedSearchInstructor)
      const researchInterests = selectedSearchInstructor.researchInterests || []

      return (
        <>
          <button
            onClick={() => setSelectedSearchInstructor(null)}
            style={searchBackBtnStyle}
            {...searchBackButtonEvents}
          >
            ← Back to Results
          </button>

          <div style={{ ...searchCardStyle, padding: 0, overflow: 'hidden', marginBottom: '16px' }}>
            <div style={searchProfileBannerStyle} />

            <div style={{ padding: '0 30px 25px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
                <div
                  style={{
                    ...searchAvatarStyle(90),
                    backgroundColor: avatarColors[String(selectedSearchInstructor.id).length % avatarColors.length],
                    fontSize: '30px',
                    border: '4px solid #FFFFFF',
                    marginTop: '-45px',
                  }}
                >
                  {getInitials(selectedSearchInstructor.name)}
                </div>

                <span style={searchInstructorBadgeStyle}>Course Instructor</span>
              </div>

              <h1 style={searchDetailTitleStyle}>{selectedSearchInstructor.name}</h1>
              <p style={searchResultCountStyle}>{selectedSearchInstructor.email} • German University in Cairo</p>
            </div>
          </div>

          <div style={{ ...searchCardStyle, marginBottom: '16px' }}>
            <h3 style={searchSectionTitleStyle}>Instructor Details</h3>

            <div style={searchInfoGridStyle}>
              <div style={searchInfoBlockStyle}>
                <div style={searchInfoLabelStyle}>Role</div>
                <div style={searchInfoValueStyle}>Course Instructor</div>
              </div>

              <div style={searchInfoBlockStyle}>
                <div style={searchInfoLabelStyle}>Linked Courses</div>
                <div style={searchInfoValueStyle}>{linkedCourseDetails.length}</div>
              </div>

              <div style={searchInfoBlockStyle}>
                <div style={searchInfoLabelStyle}>Email</div>
                <div style={searchInfoValueStyle}>{selectedSearchInstructor.email}</div>
              </div>

              <div style={searchInfoBlockStyle}>
                <div style={searchInfoLabelStyle}>Education</div>
                <div style={searchInfoValueStyle}>{selectedSearchInstructor.education}</div>
              </div>
            </div>
          </div>

          <div style={{ ...searchCardStyle, marginBottom: '16px' }}>
            <h3 style={searchSectionTitleStyle}>Biography</h3>
            <p style={searchBodyTextStyle}>{selectedSearchInstructor.bio}</p>
          </div>

          <div style={{ ...searchCardStyle, marginBottom: '16px' }}>
            <h3 style={searchSectionTitleStyle}>Linked Courses</h3>

            {linkedCourseDetails.length === 0 ? (
              <p style={searchEmptyInlineStyle}>No linked courses added yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {linkedCourseDetails.map((course, index) => (
                  <div key={index} style={searchLinkedCourseRowStyle}>
                    <div>
                      <h4 style={searchFeaturedProjectTitleStyle}>{course.name}</h4>
                      <p style={searchResultCountStyle}>{course.department}</p>
                    </div>

                    <span style={searchCourseCodeBadgeStyle}>{course.code}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={searchCardStyle}>
            <h3 style={searchSectionTitleStyle}>Research Interests</h3>

            {researchInterests.length === 0 ? (
              <p style={searchEmptyInlineStyle}>No research interests added yet.</p>
            ) : (
              <div style={searchTagRowStyle}>
                {researchInterests.map((interest, index) => (
                  <span key={index} style={searchTagStyle}>{interest}</span>
                ))}
              </div>
            )}
          </div>
        </>
      )
    }

    return (
      <>
        <div style={searchTabsStyle}>
          {[
            ['projects', 'Projects'],
            ['portfolios', 'Portfolios'],
            ['instructors', 'Instructors'],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSearchActiveTab(key)}
              style={searchTabButtonStyle(searchActiveTab === key)}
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
              onChange={event => setProjectQuery(event.target.value)}
              style={searchInputStyle}
            />

            <div style={searchFilterBarStyle}>
              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>COURSE</label>
                <select value={selectedCourse} onChange={event => setSelectedCourse(event.target.value)} style={searchFilterSelectStyle}>
                  <option value="">All Courses</option>
                  {allCourses.map((course, index) => (
                    <option key={index} value={course}>{course}</option>
                  ))}
                </select>
              </div>

              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>INSTRUCTOR</label>
                <select value={selectedInstructor} onChange={event => setSelectedInstructor(event.target.value)} style={searchFilterSelectStyle}>
                  <option value="">All Instructors</option>
                  {instructorNames.map((name, index) => (
                    <option key={index} value={name}>{name}</option>
                  ))}
                </select>
              </div>

              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>FROM</label>
                <input type="date" value={dateFrom} onChange={event => setDateFrom(event.target.value)} style={searchFilterSelectStyle} />
              </div>

              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>TO</label>
                <input type="date" value={dateTo} onChange={event => setDateTo(event.target.value)} style={searchFilterSelectStyle} />
              </div>

              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>SORT BY</label>
                <select value={projectSort} onChange={event => setProjectSort(event.target.value)} style={searchFilterSelectStyle}>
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
                style={searchClearButtonStyle}
              >
                Clear
              </button>
            </div>

            <p style={searchResultCountStyle}>
              <strong style={{ color: '#4B3A2F' }}>{filteredSearchProjects.length}</strong>{' '}
              project{filteredSearchProjects.length !== 1 ? 's' : ''} found
            </p>

            {filteredSearchProjects.length === 0 ? (
              <SearchEmptyState />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredSearchProjects.map(project => (
                  <div
                    key={project.id}
                    onClick={() => openSearchProject(project)}
                    style={{
                      ...searchCardStyle,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : '#C17F3E'}`,
                    }}
                    onMouseEnter={event => { event.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)' }}
                    onMouseLeave={event => { event.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)' }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <h3 style={{ color: '#4B3A2F', margin: 0, fontSize: '15px' }}>{project.title}</h3>
                        <span style={searchTypeBadgeStyle(project.type)}>{project.type === 'bachelor' ? 'Bachelor' : 'Course'}</span>
                      </div>
                      <p style={searchResultCountStyle}>{project.course} · {project.instructor} · {project.studentName}</p>
                      <div style={searchTagRowStyle}>
                        {project.programmingLanguages.map((language, index) => (
                          <span key={index} style={searchTagStyle}>{language}</span>
                        ))}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', marginLeft: '16px', flexShrink: 0 }}>
                      <div style={{ color: '#F5A623' }}>{renderStars(project.rating)}</div>
                      <div style={{ color: '#8A7B6F', fontSize: '12px' }}>{project.rating}/5</div>
                      <div style={{ color: '#8A7B6F', fontSize: '12px' }}>{project.createdAt}</div>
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
              onChange={event => setPortfolioQuery(event.target.value)}
              style={searchInputStyle}
            />

            <div style={searchFilterBarStyle}>
              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>MAJOR</label>
                <select value={selectedMajor} onChange={event => setSelectedMajor(event.target.value)} style={searchFilterSelectStyle}>
                  <option value="">All Majors</option>
                  {allMajors.map((major, index) => (
                    <option key={index} value={major}>{major}</option>
                  ))}
                </select>
              </div>

              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>SKILL</label>
                <select value={selectedSkill} onChange={event => setSelectedSkill(event.target.value)} style={searchFilterSelectStyle}>
                  <option value="">All Skills</option>
                  {allSkills.map((skill, index) => (
                    <option key={index} value={skill}>{skill}</option>
                  ))}
                </select>
              </div>

              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>SORT BY</label>
                <select value={portfolioSort} onChange={event => setPortfolioSort(event.target.value)} style={searchFilterSelectStyle}>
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
                style={searchClearButtonStyle}
              >
                Clear
              </button>
            </div>

            <p style={searchResultCountStyle}>
              <strong style={{ color: '#4B3A2F' }}>{filteredSearchPortfolios.length}</strong>{' '}
              portfolio{filteredSearchPortfolios.length !== 1 ? 's' : ''} found
            </p>

            {filteredSearchPortfolios.length === 0 ? (
              <SearchEmptyState />
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
                {filteredSearchPortfolios.map(portfolio => (
                  <div
                    key={portfolio.id}
                    onClick={() => setSelectedSearchPortfolio(portfolio)}
                    style={{ ...searchCardStyle, cursor: 'pointer' }}
                    onMouseEnter={event => {
                      event.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.12)'
                      event.currentTarget.style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={event => {
                      event.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'
                      event.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                      <div
                        style={{
                          ...searchAvatarStyle(48),
                          backgroundColor: avatarColors[portfolio.id % avatarColors.length],
                          fontSize: '16px',
                        }}
                      >
                        {getInitials(portfolio.studentName)}
                      </div>

                      <div>
                        <h3 style={{ color: '#4B3A2F', margin: '0 0 2px 0', fontSize: '14px' }}>{portfolio.studentName}</h3>
                        <p style={{ color: '#8A7B6F', margin: 0, fontSize: '11px' }}>{portfolio.major}</p>
                      </div>
                    </div>

                    <div style={searchPortfolioProjectCountStyle}>
                      <span style={{ color: '#8A7B6F', fontSize: '13px' }}>Projects</span>
                      <span style={{ color: '#C17F3E', fontWeight: 'bold' }}>{portfolio.projectCount}</span>
                    </div>

                    <div style={searchTagRowStyle}>
                      {portfolio.skills.slice(0, 3).map((skill, index) => (
                        <span key={index} style={searchTagStyle}>{skill}</span>
                      ))}
                      {portfolio.skills.length > 3 && (
                        <span style={{ color: '#8A7B6F', fontSize: '11px' }}>+{portfolio.skills.length - 3}</span>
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
              placeholder="Search by instructor name, email, or course name... e.g. Software Engineering"
              value={instructorQuery}
              onChange={event => setInstructorQuery(event.target.value)}
              style={searchInputStyle}
            />

            <div style={searchFilterBarStyle}>
              <div style={searchFilterItemStyle}>
                <label style={searchFilterLabelStyle}>FILTER BY COURSE</label>
                <select value={selectedCourseFilter} onChange={event => setSelectedCourseFilter(event.target.value)} style={searchFilterSelectStyle}>
                  <option value="">All Courses</option>
                  {instructorCourseOptions.map((course, index) => (
                    <option key={index} value={course}>{course}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  setInstructorQuery('')
                  setSelectedCourseFilter('')
                }}
                style={searchClearButtonStyle}
              >
                Clear
              </button>
            </div>

            <p style={searchResultCountStyle}>
              <strong style={{ color: '#4B3A2F' }}>{filteredSearchInstructors.length}</strong>{' '}
              instructor{filteredSearchInstructors.length !== 1 ? 's' : ''} found
            </p>

            {filteredSearchInstructors.length === 0 ? (
              <SearchEmptyState />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredSearchInstructors.map(instructor => (
                  <div
                    key={instructor.id}
                    onClick={() => setSelectedSearchInstructor(instructor)}
                    style={{ ...searchCardStyle, display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
                    onMouseEnter={event => { event.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)' }}
                    onMouseLeave={event => { event.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)' }}
                  >
                    <div
                      style={{
                        ...searchAvatarStyle(52),
                        backgroundColor: avatarColors[instructor.id % avatarColors.length],
                        fontSize: '18px',
                      }}
                    >
                      {getInitials(instructor.name)}
                    </div>

                    <div style={{ flex: 1 }}>
                      <h3 style={{ color: '#4B3A2F', margin: '0 0 4px 0', fontSize: '15px' }}>{instructor.name}</h3>
                      <p style={{ color: '#8A7B6F', margin: '0 0 8px 0', fontSize: '13px' }}>{instructor.email}</p>
                      <div style={searchTagRowStyle}>
                        {getInstructorLinkedCourseDetails(instructor).slice(0, 4).map((course, index) => (
                          <span key={index} style={searchSmallTagStyle}>
                            {course.code !== 'No code added' ? course.code + ' · ' : ''}{course.name}
                          </span>
                        ))}

                        {getInstructorLinkedCourseDetails(instructor).length > 4 && (
                          <span style={{ color: '#8A7B6F', fontSize: '11px' }}>
                            +{getInstructorLinkedCourseDetails(instructor).length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div style={{ color: '#8A7B6F', fontSize: '20px' }}>›</div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </>
    )
  }


  const renderStatisticsSection = () => {
    const internshipTimeline = [
      { period: 'Jan 2026', offered: 4, students: 8 },
      { period: 'Feb 2026', offered: 6, students: 12 },
      { period: 'Mar 2026', offered: 8, students: 17 },
      { period: 'Apr 2026', offered: 11, students: 24 },
      { period: 'May 2026', offered: 13, students: 31 },
    ]

    const companyInternshipStats = [
      { company: 'Microsoft', internships: 6, students: 14, active: 3 },
      { company: 'Google', internships: 4, students: 9, active: 2 },
      { company: 'Valeo', internships: 5, students: 11, active: 2 },
      { company: 'SmallTech Solutions', internships: 3, students: 5, active: 1 },
    ]

    const totalInternshipsOffered = companyInternshipStats.reduce((sum, item) => sum + item.internships, 0)
    const totalStudentsInterned = companyInternshipStats.reduce((sum, item) => sum + item.students, 0)
    const activeInternshipPosts = companyInternshipStats.reduce((sum, item) => sum + item.active, 0)
    const maxTimelineValue = Math.max(...internshipTimeline.map(item => Math.max(item.offered, item.students)), 1)

    const usageStats = [
      { label: 'Total Users', value: platformUsers.length, sub: 'all registered accounts', color: '#C17F3E' },
      { label: 'Employers', value: employers.length, sub: 'company accounts', color: '#1565C0' },
      { label: 'Students', value: students.length, sub: 'student accounts', color: '#2C7A4B' },
      { label: 'Course Instructors', value: instructors.length, sub: 'instructor accounts', color: '#6A1B9A' },
      { label: 'Total Projects', value: totalProjectsCount, sub: 'public/searchable projects', color: '#E65100' },
      { label: 'Total Courses', value: totalCoursesCount, sub: 'courses in catalog', color: '#3F51B5' },
    ]

    const internshipStats = [
      { label: 'Internships Offered', value: totalInternshipsOffered, sub: 'across employers', color: '#C17F3E' },
      { label: 'Students Interned', value: totalStudentsInterned, sub: 'completed/accepted interns', color: '#2C7A4B' },
      { label: 'Active Internships', value: activeInternshipPosts, sub: 'currently open posts', color: '#1565C0' },
      { label: 'Partner Companies', value: companyInternshipStats.length, sub: 'with internship activity', color: '#6A1B9A' },
    ]

    return (
      <div>
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px', marginBottom: '22px', flexWrap: 'wrap' }}>
            <div>
              <h2 style={{ color: '#4B3A2F', fontSize: '20px', margin: '0 0 6px 0' }}>Platform Usage Overview</h2>
            </div>
            <span style={{ backgroundColor: '#F5EFE7', color: '#C17F3E', padding: '7px 14px', borderRadius: '999px', fontSize: '12px', fontWeight: 'bold' }}>
              Live Admin Summary
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px' }}>
            {usageStats.map(stat => (
              <div key={stat.label} style={{ backgroundColor: '#F8F4EE', borderRadius: '12px', padding: '18px', borderTop: '4px solid ' + stat.color }}>
                <p style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold', margin: '0 0 8px 0' }}>{stat.value}</p>
                <p style={{ color: '#4B3A2F', fontSize: '14px', fontWeight: 'bold', margin: '0 0 4px 0' }}>{stat.label}</p>
                <p style={{ color: '#8A7B6F', fontSize: '12px', margin: 0 }}>{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', marginBottom: '24px' }}>
          <div style={{ marginBottom: '22px' }}>
            <h2 style={{ color: '#4B3A2F', fontSize: '20px', margin: '0 0 6px 0' }}>Internship Statistics</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px', marginBottom: '24px' }}>
            {internshipStats.map(stat => (
              <div key={stat.label} style={{ backgroundColor: '#F8F4EE', borderRadius: '12px', padding: '18px', borderLeft: '4px solid ' + stat.color }}>
                <p style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold', margin: '0 0 8px 0' }}>{stat.value}</p>
                <p style={{ color: '#4B3A2F', fontSize: '14px', fontWeight: 'bold', margin: '0 0 4px 0' }}>{stat.label}</p>
                <p style={{ color: '#8A7B6F', fontSize: '12px', margin: 0 }}>{stat.sub}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '20px', alignItems: 'start' }}>
            <div style={{ backgroundColor: '#F8F4EE', borderRadius: '12px', padding: '20px' }}>
              <h3 style={{ color: '#4B3A2F', fontSize: '16px', margin: '0 0 18px 0' }}>Internships Offered Over Time</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {internshipTimeline.map(item => (
                  <div key={item.period}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ color: '#4B3A2F', fontSize: '13px', fontWeight: 'bold' }}>{item.period}</span>
                      <span style={{ color: '#8A7B6F', fontSize: '12px' }}>{item.offered} offered · {item.students} students</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <div style={{ height: '9px', backgroundColor: '#EFE4D8', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: Math.round((item.offered / maxTimelineValue) * 100) + '%', height: '100%', backgroundColor: '#C17F3E', borderRadius: '999px' }} />
                      </div>
                      <div style={{ height: '9px', backgroundColor: '#EFE4D8', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: Math.round((item.students / maxTimelineValue) * 100) + '%', height: '100%', backgroundColor: '#2C7A4B', borderRadius: '999px' }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#C17F3E' }} /> <span style={{ color: '#8A7B6F', fontSize: '12px' }}>Internships offered</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#2C7A4B' }} /> <span style={{ color: '#8A7B6F', fontSize: '12px' }}>Students interned</span></div>
              </div>
            </div>

            <div style={{ backgroundColor: '#F8F4EE', borderRadius: '12px', padding: '20px' }}>
              <h3 style={{ color: '#4B3A2F', fontSize: '16px', margin: '0 0 16px 0' }}>Company Breakdown</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {companyInternshipStats.map(company => (
                  <div key={company.company} style={{ backgroundColor: '#FFFFFF', border: '1px solid #E0D5C5', borderRadius: '10px', padding: '13px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                      <strong style={{ color: '#4B3A2F', fontSize: '14px' }}>{company.company}</strong>
                      <span style={{ backgroundColor: '#EAF6EA', color: '#2F6B3F', padding: '3px 10px', borderRadius: '999px', fontSize: '11px', fontWeight: 'bold' }}>{company.active} active</span>
                    </div>
                    <p style={{ color: '#8A7B6F', fontSize: '12px', margin: 0 }}>{company.internships} internships offered · {company.students} students interned</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    if (typeof logout === 'function') {
      logout()
    }

    localStorage.removeItem('guchub_current_user')
    localStorage.removeItem('currentUser')
    localStorage.removeItem('user')
    sessionStorage.removeItem('guchub_current_user')
    sessionStorage.removeItem('currentUser')
    sessionStorage.removeItem('user')
  }

  return (
    <>

    <div style={pageStyle}>
      {sidebarOpen && (
        <div style={sidebarStyle}>
          <div style={sidebarHeaderStyle}>
            <h1 style={logoStyle}>GUCHub</h1>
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

          <div style={adminBoxStyle}>
            <div style={avatarStyle}>A</div>

            <div>
              <div style={adminNameStyle}>Admin</div>
              <div style={adminRoleStyle}>Platform Administrator</div>
            </div>
          </div>

          <div style={menuStyle}>
            {[
              'Home',
              'Search',
              'Statistics',
              'Users',
              'Employer Applications',
              'Courses',
              'Instructor Requests',
              'Project Moderation',
              'Messages',
              'Notifications',
            ].map(item => {
              const isActive = selectedSection === item
              const showBadge = item === 'Notifications' && unreadNotificationsCount > 0

              return (
                <div
                  key={item}
                  onClick={() => setSelectedSection(item)}
                  style={isActive ? menuItemActiveStyle : menuItemStyle}
                >
                  <span>{item === 'Users' ? 'Platform Users' : item}</span>
                  {showBadge && (
                    <span style={sidebarBadgeStyle}>{unreadNotificationsCount}</span>
                  )}
                </div>
              )
            })}
          </div>

          <div style={sidebarLogoutWrapperStyle}>
            <a
              href="/login"
              onClick={handleLogout}
              style={sidebarLogoutButtonStyle}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              Logout
            </a>
          </div>
        </div>
      )}

      <div style={mainStyle(sidebarOpen)}>
        {!sidebarOpen && (
          <div style={closedSidebarBarStyle}>
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              style={closedSidebarButtonStyle}
            >
              ☰
            </button>
            <h2 style={closedSidebarLogoStyle}>GUCHub</h2>
          </div>
        )}
        <div style={topBarStyle}></div>

        {selectedSection !== 'Home' && selectedSection !== 'Notifications' && (
          <div style={headerStyle}>
            <div>
              <h1 style={titleStyle}>{selectedSection === 'Users' ? 'Platform Users' : selectedSection}</h1>

              {selectedSection !== 'Search' && getPageSubtitle() && (
                <p style={subtitleStyle}>
                  {getPageSubtitle()}
                </p>
              )}
            </div>
          </div>
        )}

        {selectedSection === 'Home' && (
          <>
            <section style={adminHeroStyle}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <div style={adminHeroAvatarStyle}>A</div>

                <div>
                  <p style={adminHeroEyebrowStyle}>Welcome back,</p>
                  <h1 style={adminHeroTitleStyle}>Admin Dashboard</h1>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setSelectedSection('Employer Applications')}
                  style={adminHeroPrimaryButtonStyle}
                >
                  Review Employers
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedSection('Notifications')}
                  style={adminHeroSecondaryButtonStyle}
                >
                  View Notifications
                </button>
              </div>
            </section>

            <div style={homeContentStyle}>
              {(pendingEmployerApplications > 0 || pendingInstructorRequests > 0 || unreadNotificationsCount > 0) && (
                <div style={adminAlertGridStyle}>
                  {pendingEmployerApplications > 0 && (
                    <div style={adminAlertStyle('#E3F2FD', '#1565C0')}>
                      <p style={adminAlertTextStyle}>
                        {pendingEmployerApplications} employer application{pendingEmployerApplications > 1 ? 's are' : ' is'} waiting for review.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedSection('Employer Applications')}
                        style={adminAlertButtonStyle('#1565C0')}
                      >
                        Review
                      </button>
                    </div>
                  )}

                  {pendingInstructorRequests > 0 && (
                    <div style={adminAlertStyle('#FFF3E0', '#E65100')}>
                      <p style={adminAlertTextStyle}>
                        {pendingInstructorRequests} instructor request{pendingInstructorRequests > 1 ? 's need' : ' needs'} a decision.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedSection('Instructor Requests')}
                        style={adminAlertButtonStyle('#E65100')}
                      >
                        Review
                      </button>
                    </div>
                  )}

                  {unreadNotificationsCount > 0 && (
                    <div style={adminAlertStyle('#F5EFE7', '#C17F3E')}>
                      <p style={adminAlertTextStyle}>
                        You have {unreadNotificationsCount} unread admin notification{unreadNotificationsCount > 1 ? 's' : ''}.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedSection('Notifications')}
                        style={adminAlertButtonStyle('#C17F3E')}
                      >
                        Open
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div style={adminStatsRowStyle}>
                {[
                  { title: 'Total Users', value: platformUsers.length, sub: activeUsersCount + ' active accounts', color: '#C17F3E', section: 'Users' },
                  { title: 'Employer Applications', value: pendingEmployerApplications, sub: 'pending approvals', color: '#1565C0', section: 'Employer Applications' },
                  { title: 'Instructor Requests', value: pendingInstructorRequests, sub: 'pending decisions', color: '#E65100', section: 'Instructor Requests' },
                  { title: 'Flagged Projects', value: flaggedProjects.length, sub: deactivatedProjectsCount + ' deactivated', color: '#C62828', section: 'Project Moderation' },
                ].map(stat => (
                  <div
                    key={stat.title}
                    onClick={() => setSelectedSection(stat.section)}
                    style={{ ...adminStatCardStyle, borderTop: '3px solid ' + stat.color }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
                      <span style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold' }}>{stat.value}</span>
                    </div>
                    <p style={adminStatLabelStyle}>{stat.title}</p>
                    <p style={adminStatSubStyle}>{stat.sub}</p>
                  </div>
                ))}
              </div>

              <div style={adminHomeGridStyle}>
                <div style={adminHomeCardStyle}>
                  <div style={adminCardHeaderStyle}>
                    <h2 style={adminCardTitleStyle}>Recent Admin Notifications</h2>
                    <button
                      type="button"
                      onClick={() => setSelectedSection('Notifications')}
                      style={adminTextButtonStyle}
                    >
                      View All →
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {notifications.slice(0, 4).map(notification => (
                      <div
                        key={notification.id}
                        onClick={() => openNotificationTarget(notification)}
                        style={{
                          ...adminRecentItemStyle,
                          borderLeft: notification.unread ? '3px solid #C17F3E' : '3px solid transparent',
                          backgroundColor: notification.unread ? '#FDFAF5' : '#F8F4EE',
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <p style={{ ...adminRecentTitleStyle, fontWeight: notification.unread ? 'bold' : 'normal' }}>
                            {notification.message}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <span style={adminMiniBadgeStyle}>{notification.type}</span>
                            <span style={adminRecentDateStyle}>{notification.date}</span>
                          </div>
                        </div>
                        <span style={{ color: '#8A7B6F', fontSize: '18px' }}>›</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={adminHomeCardStyle}>
                  <div style={adminCardHeaderStyle}>
                    <h2 style={adminCardTitleStyle}>Admin Access</h2>
                    <span style={adminMiniBadgeStyle}>{admins.length} admin account{admins.length !== 1 ? 's' : ''}</span>
                  </div>

                  {isOriginalAdmin ? (
                    <>
                      <p style={adminCardSubtitleStyle}>
                        Create a new administrator account directly from the dashboard.
                      </p>

                      {adminError && <p style={errorMessageStyle}>{adminError}</p>}
                      {adminMessage && <p style={successMessageStyle}>{adminMessage}</p>}

                      <label style={labelStyle}>Username</label>
                      <input
                        name="username"
                        value={adminForm.username}
                        onChange={handleAdminFormChange}
                        placeholder="example: admin2"
                        style={inputStyle}
                      />

                      <label style={labelStyle}>Password</label>
                      <input
                        name="password"
                        type="password"
                        value={adminForm.password}
                        onChange={handleAdminFormChange}
                        placeholder="Enter password"
                        style={inputStyle}
                      />

                      <label style={labelStyle}>Confirm Password</label>
                      <input
                        name="confirmPassword"
                        type="password"
                        value={adminForm.confirmPassword}
                        onChange={handleAdminFormChange}
                        placeholder="Confirm password"
                        style={inputStyle}
                      />

                      <button
                        type="button"
                        onClick={handleCreateAdmin}
                        style={{ ...saveButtonStyle, marginTop: '16px', width: '100%' }}
                      >
                        Create Admin
                      </button>
                    </>
                  ) : (
                    <p style={emptyTextStyle}>
                      You are logged in as an administrator. Only the original administrator can create new admin accounts.
                    </p>
                  )}
                </div>
              </div>

              <div style={adminHomeCardStyle}>
                <h2 style={adminCardTitleStyle}>Quick Actions</h2>

                <div style={adminQuickActionsStyle}>
                  {[
                    { label: 'Manage Users', section: 'Users', color: '#2C7A4B' },
                    { label: 'Review Employers', section: 'Employer Applications', color: '#1565C0' },
                    { label: 'Manage Courses', section: 'Courses', color: '#6A1B9A' },
                    { label: 'Instructor Requests', section: 'Instructor Requests', color: '#E65100' },
                    { label: 'Project Moderation', section: 'Project Moderation', color: '#C62828' },
                    { label: 'Search Platform', section: 'Search', color: '#C17F3E' },
                  ].map(action => (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => setSelectedSection(action.section)}
                      style={adminQuickActionButtonStyle}
                      onMouseEnter={e => {
                        e.currentTarget.style.backgroundColor = action.color
                        e.currentTarget.style.color = '#FFFFFF'
                        e.currentTarget.style.borderColor = action.color
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.backgroundColor = '#F8F4EE'
                        e.currentTarget.style.color = '#4B3A2F'
                        e.currentTarget.style.borderColor = '#E0D5C5'
                      }}
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {selectedSection === 'Users' && (
          <div style={adminUsersPageStyle}>
            <div style={adminUsersToolbarStyle}>
              <div>
                <h2 style={adminUsersSectionTitleStyle}>User Directory</h2>
              </div>

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                style={adminUsersRoleSelectStyle}
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="instructor">Instructors</option>
                <option value="employer">Employers</option>
                <option value="admin">Admins</option>
              </select>
            </div>

            <div style={adminUsersStatsGridStyle}>
              {[
                { label: 'Total Users', value: platformUsers.length, color: '#C17F3E' },
                { label: 'Students', value: students.length, color: '#1565C0' },
                { label: 'Course Instructors', value: instructors.length, color: '#2F6B3F' },
                { label: 'Employers', value: employers.length, color: '#8E44AD' },
                { label: 'Admins', value: admins.length, color: '#4B3A2F' },
                { label: 'Deactivated', value: deactivatedUsersCount, color: '#C0392B' },
              ].map(stat => (
                <div key={stat.label} style={{ ...adminUsersStatCardStyle, borderTop: '4px solid ' + stat.color }}>
                  <strong style={adminUsersStatValueStyle}>{stat.value}</strong>
                  <span style={adminUsersStatLabelStyle}>{stat.label}</span>
                </div>
              ))}
            </div>

            <div style={adminUsersAdminAccessCardStyle}>
              <div style={adminUsersAdminAccessHeaderStyle}>
                <div>
                  <h2 style={adminUsersSectionTitleStyle}>Create Admin Account</h2>
                  <p style={adminUsersAdminAccessSubtitleStyle}>
                    Only the original administrator account can create new platform admins.
                  </p>
                </div>

                <span style={adminUsersAdminAccessBadgeStyle}>
                  {isOriginalAdmin ? 'Original Admin' : 'Restricted'}
                </span>
              </div>

              {isOriginalAdmin ? (
                <>
                  {adminError && <p style={errorMessageStyle}>{adminError}</p>}
                  {adminMessage && <p style={successMessageStyle}>{adminMessage}</p>}

                  <div style={adminUsersAdminFormGridStyle}>
                    <div>
                      <label style={labelStyle}>Username</label>
                      <input
                        name="username"
                        value={adminForm.username}
                        onChange={handleAdminFormChange}
                        placeholder="example: admin2"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Password</label>
                      <input
                        name="password"
                        type="password"
                        value={adminForm.password}
                        onChange={handleAdminFormChange}
                        placeholder="Enter password"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Confirm Password</label>
                      <input
                        name="confirmPassword"
                        type="password"
                        value={adminForm.confirmPassword}
                        onChange={handleAdminFormChange}
                        placeholder="Confirm password"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCreateAdmin}
                    style={adminUsersCreateAdminButtonStyle}
                  >
                    Create Admin Account
                  </button>
                </>
              ) : (
                <p style={adminUsersRestrictedTextStyle}>
                  Admin creation is locked for this account. Log in with the original admin account
                  admin@guc.edu.eg to create another administrator.
                </p>
              )}
            </div>

            {filteredUsers.length === 0 ? (
              <div style={adminUsersEmptyStyle}>
                <h3 style={adminUsersEmptyTitleStyle}>No users found</h3>
                <p style={adminUsersEmptyTextStyle}>Try selecting another role filter.</p>
              </div>
            ) : (
              <div style={adminUsersListStyle}>
                {filteredUsers.map(user => {
                  const status = getUserStatus(user)
                  const displayName = getUserDisplayName(user)
                  const roleColor =
                    user.role === 'admin'
                      ? '#4B3A2F'
                      : user.role === 'student'
                        ? '#1565C0'
                        : user.role === 'instructor'
                          ? '#2F6B3F'
                          : '#8E44AD'

                  return (
                    <div key={user.email} style={adminUserCardStyle}>
                      <div style={adminUserIdentityStyle}>
                        <div style={{ ...adminUserAvatarStyle, backgroundColor: roleColor }}>
                          {displayName
                            .split(' ')
                            .map(part => part[0])
                            .join('')
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>

                        <div style={{ minWidth: 0 }}>
                          <h3 style={adminUserNameStyle}>{displayName}</h3>
                          <p style={adminUserEmailStyle}>{user.email}</p>
                        </div>
                      </div>

                      <div style={adminUserMetaGridStyle}>
                        <div style={adminUserMetaItemStyle}>
                          <span style={adminUserMetaLabelStyle}>Role</span>
                          <span style={{ ...adminUserRoleBadgeStyle, backgroundColor: roleColor + '18', color: roleColor }}>
                            {user.role === 'instructor' ? 'Course Instructor' : user.role}
                          </span>
                        </div>

                        <div style={adminUserMetaItemStyle}>
                          <span style={adminUserMetaLabelStyle}>Status</span>
                          <span
                            style={{
                              ...adminUserStatusBadgeStyle,
                              backgroundColor: status === 'Active' ? '#EAF6EA' : '#FDECEC',
                              color: status === 'Active' ? '#2F6B3F' : '#C0392B',
                            }}
                          >
                            {status}
                          </span>
                        </div>
                      </div>

                      <div style={adminUserActionStyle}>
                        <select
                          value={status}
                          onChange={(e) => updateUserStatus(user.email, e.target.value)}
                          style={{
                            ...adminUserActionSelectStyle,
                            borderColor: status === 'Active' ? '#7AA874' : '#C0392B',
                            color: status === 'Active' ? '#2F6B3F' : '#C0392B',
                          }}
                        >
                          <option value="Active">Activate account</option>
                          <option value="Deactivated">Deactivate account</option>
                        </select>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {selectedSection === 'Employer Applications' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {employerMessage && <p style={successMessageStyle}>{employerMessage}</p>}

            <div style={adminOverviewGridStyle}>
              <div style={{ ...adminOverviewCardStyle, borderTop: '4px solid #C17F3E' }}>
                <span style={adminOverviewValueStyle}>{employerApplications.length}</span>
                <span style={adminOverviewLabelStyle}>Total Applications</span>
              </div>

              <div style={{ ...adminOverviewCardStyle, borderTop: '4px solid #C17F3E' }}>
                <span style={adminOverviewValueStyle}>{pendingEmployerApplications}</span>
                <span style={adminOverviewLabelStyle}>Pending Review</span>
              </div>

              <div style={{ ...adminOverviewCardStyle, borderTop: '4px solid #2F6B3F' }}>
                <span style={adminOverviewValueStyle}>{employerApplications.filter(app => app.status === 'Accepted').length}</span>
                <span style={adminOverviewLabelStyle}>Accepted</span>
              </div>

              <div style={{ ...adminOverviewCardStyle, borderTop: '4px solid #C0392B' }}>
                <span style={adminOverviewValueStyle}>{employerApplications.filter(app => app.status === 'Rejected').length}</span>
                <span style={adminOverviewLabelStyle}>Rejected</span>
              </div>
            </div>

            <div style={employerApplicationsLayoutStyle}>
              <div style={cardStyle}>
                <div style={sectionHeaderRowStyle}>
                  <div>
                    <h2 style={sectionTitleStyle}>Company Applications</h2>
                    <p style={sectionSubtitleStyle}>Review employer requests and verify uploaded documents.</p>
                  </div>
                </div>

                <div style={employerApplicationListStyle}>
                  {employerApplications.map(application => {
                    const isSelected = selectedEmployer?.id === application.id

                    return (
                      <div
                        key={application.id}
                        onClick={() => setSelectedEmployer(application)}
                        style={{
                          ...employerApplicationCardStyle,
                          borderLeft: isSelected ? '4px solid #C17F3E' : '4px solid transparent',
                          backgroundColor: isSelected ? '#FFF8F0' : '#FFFFFF',
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start', marginBottom: '8px' }}>
                            <div>
                              <h3 style={employerApplicationTitleStyle}>{application.companyName}</h3>
                              <p style={employerApplicationMetaStyle}>{application.industry} • Applied {application.appliedDate}</p>
                            </div>

                            <span
                              style={{
                                ...statusBadgeStyle,
                                backgroundColor:
                                  application.status === 'Accepted'
                                    ? '#EAF6EA'
                                    : application.status === 'Rejected'
                                      ? '#FDECEC'
                                      : '#F5EFE7',
                                color:
                                  application.status === 'Accepted'
                                    ? '#2F6B3F'
                                    : application.status === 'Rejected'
                                      ? '#C0392B'
                                      : '#C17F3E',
                              }}
                            >
                              {application.status}
                            </span>
                          </div>

                          <p style={employerApplicationDescriptionStyle}>{application.description}</p>

                          <div style={employerApplicationFooterStyle}>
                            <span>{application.contactEmail}</span>
                            <span>{application.documents.length} document{application.documents.length !== 1 ? 's' : ''}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div style={{ ...cardStyle, position: 'sticky', top: '24px' }}>
                {!selectedEmployer ? (
                  <div style={emptyDetailStateStyle}>
                    <div style={emptyDetailIconStyle}>🏢</div>
                    <h3 style={{ color: '#4B3A2F', margin: '0 0 8px 0' }}>Select an application</h3>
                    <p style={{ ...sectionSubtitleStyle, lineHeight: '1.6' }}>Choose a company from the list to view its details, documents, and approval actions.</p>
                  </div>
                ) : (
                  <>
                    <div style={detailHeaderStyle}>
                      <div>
                        <h2 style={{ ...sectionTitleStyle, marginBottom: '4px' }}>{selectedEmployer.companyName}</h2>
                        <span
                          style={{
                            ...statusBadgeStyle,
                            backgroundColor:
                              selectedEmployer.status === 'Accepted'
                                ? '#EAF6EA'
                                : selectedEmployer.status === 'Rejected'
                                  ? '#FDECEC'
                                  : '#F5EFE7',
                            color:
                              selectedEmployer.status === 'Accepted'
                                ? '#2F6B3F'
                                : selectedEmployer.status === 'Rejected'
                                  ? '#C0392B'
                                  : '#C17F3E',
                          }}
                        >
                          {selectedEmployer.status}
                        </span>
                      </div>
                    </div>

                    <p style={{ ...bodyTextStyle, marginTop: 0 }}>{selectedEmployer.description}</p>

                    <div style={companyDetailsGridStyle}>
                      <div style={companyDetailItemStyle}>
                        <span style={companyDetailLabelStyle}>Email</span>
                        <strong>{selectedEmployer.contactEmail}</strong>
                      </div>

                      <div style={companyDetailItemStyle}>
                        <span style={companyDetailLabelStyle}>Industry</span>
                        <strong>{selectedEmployer.industry}</strong>
                      </div>

                      <div style={companyDetailItemStyle}>
                        <span style={companyDetailLabelStyle}>Company Size</span>
                        <strong>{selectedEmployer.companySize}</strong>
                      </div>

                      <div style={companyDetailItemStyle}>
                        <span style={companyDetailLabelStyle}>Address</span>
                        <strong>{selectedEmployer.address}</strong>
                      </div>

                      <div style={{ ...companyDetailItemStyle, gridColumn: '1 / -1' }}>
                        <span style={companyDetailLabelStyle}>Website</span>
                        <strong>{selectedEmployer.website}</strong>
                      </div>
                    </div>

                    <h3 style={smallTitleStyle}>Uploaded Documents</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {selectedEmployer.documents.map(document => (
                        <div key={document.id} style={documentRowStyle}>
                          <span style={{ fontWeight: 'bold' }}>{document.name}</span>

                          <div style={documentActionsStyle}>
                            <button type="button" onClick={() => viewDocument(document)} style={smallActionButtonStyle}>
                              View
                            </button>

                            <button type="button" onClick={() => downloadDocument(document)} style={smallActionButtonStyle}>
                              Download
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={decisionBoxStyle}>
                      <button
                        type="button"
                        onClick={() => updateEmployerApplicationStatus(selectedEmployer.id, 'Accepted')}
                        disabled={!!loadingAction}
                        style={{ ...saveButtonStyle, opacity: loadingAction ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: '8px' }}
                      >
                        {loadingAction === `employer-${selectedEmployer.id}-Accepted` ? <><LoadingSpinner size={14} /> Processing…</> : 'Accept Application'}
                      </button>

                      <button
                        type="button"
                        onClick={() => updateEmployerApplicationStatus(selectedEmployer.id, 'Rejected')}
                        disabled={!!loadingAction}
                        style={{ ...dangerButtonStyle, opacity: loadingAction ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: '8px' }}
                      >
                        {loadingAction === `employer-${selectedEmployer.id}-Rejected` ? <><LoadingSpinner size={14} /> Processing…</> : 'Reject Application'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {selectedSection === 'Courses' && (
          <div style={coursesGridStyle}>
            <div style={cardStyle}>
              <h2 style={sectionTitleStyle}>
                {editingCourseId ? 'Edit Course' : 'Add Course'}
              </h2>

              {courseError && <p style={errorMessageStyle}>{courseError}</p>}
              {courseMessage && <p style={successMessageStyle}>{courseMessage}</p>}

              <label style={labelStyle}>Course Code</label>
              <input
                name="code"
                value={courseForm.code}
                onChange={handleCourseChange}
                placeholder="CSEN401"
                style={inputStyle}
              />

              <label style={labelStyle}>Course Name</label>
              <input
                name="name"
                value={courseForm.name}
                onChange={handleCourseChange}
                placeholder="Computer Programming Lab"
                style={inputStyle}
              />

              <label style={labelStyle}>Department</label>
              <input
                name="department"
                value={courseForm.department}
                onChange={handleCourseChange}
                placeholder="Computer Science"
                style={inputStyle}
              />

              <label style={labelStyle}>Assigned Instructor</label>
              <select
                name="instructorEmail"
                value={courseForm.instructorEmail}
                onChange={handleCourseChange}
                style={inputStyle}
              >
                <option value="">Not assigned</option>
                {instructors.map(instructor => (
                  <option key={instructor.email} value={instructor.email}>
                    {getUserDisplayName(instructor)}
                  </option>
                ))}
              </select>

              <div style={formActionsStyle}>
                <button type="button" onClick={handleSaveCourse} style={saveButtonStyle}>
                  {editingCourseId ? 'Save Changes' : 'Add Course'}
                </button>

                {editingCourseId && (
                  <button type="button" onClick={resetCourseForm} style={cancelButtonStyle}>
                    Cancel
                  </button>
                )}
              </div>
            </div>

            <div style={cardStyle}>
              <div style={userStatsRowStyle}>
                <div style={miniStatCardStyle}>
                  <strong>{courses.length}</strong>
                  <span>Total Courses</span>
                </div>

                <div style={miniStatCardStyle}>
                  <strong>{courses.filter(course => course.instructorEmail).length}</strong>
                  <span>Assigned</span>
                </div>

                <div style={miniStatCardStyle}>
                  <strong>{courses.filter(course => !course.instructorEmail).length}</strong>
                  <span>Unassigned</span>
                </div>
              </div>

              <div style={tableWrapperStyle}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={tableHeaderStyle}>Code</th>
                      <th style={tableHeaderStyle}>Course Name</th>
                      <th style={tableHeaderStyle}>Department</th>
                      <th style={tableHeaderStyle}>Instructor</th>
                      <th style={tableHeaderStyle}>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map(course => (
                      <tr key={course.id} style={tableRowStyle}>
                        <td style={tableCellStyle}>
                          <strong>{course.code}</strong>
                        </td>

                        <td style={tableCellStyle}>{course.name}</td>

                        <td style={tableCellStyle}>{course.department}</td>

                        <td style={tableCellStyle}>
                          <span
                            style={{
                              ...statusBadgeStyle,
                              backgroundColor: course.instructorEmail ? '#EAF6EA' : '#F5EFE7',
                              color: course.instructorEmail ? '#2F6B3F' : '#C17F3E',
                            }}
                          >
                            {getInstructorName(course.instructorEmail)}
                          </span>
                        </td>

                        <td style={tableCellStyle}>
                          <div style={courseActionRowStyle}>
                            <button
                              type="button"
                              onClick={() => handleEditCourse(course)}
                              style={editCourseButtonStyle}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteCourse(course.id)}
                              style={deleteCourseButtonStyle}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {courses.length === 0 && (
                <p style={emptyTextStyle}>No courses added yet.</p>
              )}
            </div>
          </div>
        )}

        {selectedSection === 'Instructor Requests' && (
          <div style={cardStyle}>
            <div style={{ ...usersHeaderStyle, justifyContent: 'flex-end' }}>
              <select
                value={instructorRequestFilter}
                onChange={(e) => setInstructorRequestFilter(e.target.value)}
                style={filterSelectStyle}
              >
                <option value="all">All Requests</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
                <option value="Link">Link Requests</option>
                <option value="Unlink">Unlink Requests</option>
              </select>
            </div>

            <div style={userStatsRowStyle}>
              <div style={miniStatCardStyle}>
                <strong>{instructorRequests.length}</strong>
                <span>Total Requests</span>
              </div>

              <div style={miniStatCardStyle}>
                <strong>{pendingInstructorRequests}</strong>
                <span>Pending</span>
              </div>

              <div style={miniStatCardStyle}>
                <strong>{instructorRequests.filter(request => request.status === 'Accepted').length}</strong>
                <span>Accepted</span>
              </div>
            </div>

            {instructorRequestMessage && (
              <p style={successMessageStyle}>{instructorRequestMessage}</p>
            )}

            <div style={tableWrapperStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={tableHeaderStyle}>Instructor</th>
                    <th style={tableHeaderStyle}>Course</th>
                    <th style={tableHeaderStyle}>Request Type</th>
                    <th style={tableHeaderStyle}>Reason</th>
                    <th style={tableHeaderStyle}>Status</th>
                    <th style={tableHeaderStyle}>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredInstructorRequests.map(request => (
                    <tr key={request.id} style={tableRowStyle}>
                      <td style={tableCellStyle}>
                        <strong>{request.instructorName}</strong>
                        <p style={dateTextStyle}>{request.instructorEmail}</p>
                      </td>

                      <td style={tableCellStyle}>
                        <strong>{request.courseCode}</strong>
                        <p style={dateTextStyle}>{request.courseName}</p>
                      </td>

                      <td style={tableCellStyle}>
                        <span
                          style={{
                            ...statusBadgeStyle,
                            backgroundColor: request.requestType === 'Link' ? '#EAF6EA' : '#F5EFE7',
                            color: request.requestType === 'Link' ? '#2F6B3F' : '#C17F3E',
                          }}
                        >
                          {request.requestType}
                        </span>
                      </td>

                      <td style={tableCellStyle}>
                        <p style={reasonTextStyle}>{request.reason}</p>
                        <p style={dateTextStyle}>Requested on {request.requestDate}</p>
                      </td>

                      <td style={tableCellStyle}>
                        <span
                          style={{
                            ...statusBadgeStyle,
                            backgroundColor:
                              request.status === 'Accepted'
                                ? '#EAF6EA'
                                : request.status === 'Rejected'
                                  ? '#FDECEC'
                                  : '#F5EFE7',
                            color:
                              request.status === 'Accepted'
                                ? '#2F6B3F'
                                : request.status === 'Rejected'
                                  ? '#C0392B'
                                  : '#C17F3E',
                          }}
                        >
                          {request.status}
                        </span>
                      </td>

                      <td style={tableCellStyle}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <select
                            value={request.status}
                            onChange={(e) => handleInstructorRequestDecision(request.id, e.target.value)}
                            disabled={loadingAction.startsWith(`instructor-${request.id}`)}
                            style={{
                              ...statusSelectStyle,
                              opacity: loadingAction.startsWith(`instructor-${request.id}`) ? 0.6 : 1,
                              borderColor:
                                request.status === 'Accepted'
                                  ? '#7AA874'
                                  : request.status === 'Rejected'
                                    ? '#C0392B'
                                    : '#C17F3E',
                              color:
                                request.status === 'Accepted'
                                  ? '#2F6B3F'
                                  : request.status === 'Rejected'
                                    ? '#C0392B'
                                    : '#C17F3E',
                            }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Accepted">Accept request</option>
                            <option value="Rejected">Reject request</option>
                          </select>
                          {loadingAction.startsWith(`instructor-${request.id}`) && (
                            <LoadingSpinner size={14} color={colors.accent} style={{ borderTopColor: colors.accent }} />
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredInstructorRequests.length === 0 && (
              <p style={emptyTextStyle}>No instructor requests match this filter.</p>
            )}
          </div>
        )}

        {selectedSection === 'Project Moderation' && (
          <div style={cardStyle}>
            <div style={{ ...usersHeaderStyle, justifyContent: 'flex-end' }}>
              <select
                value={moderationFilter}
                onChange={(e) => setModerationFilter(e.target.value)}
                style={filterSelectStyle}
              >
                <option value="all">All Projects</option>
                <option value="Active">Active Projects</option>
                <option value="Deactivated">Deactivated Projects</option>
                <option value="With Appeal">With Appeal</option>
                <option value="No Appeal">No Appeal</option>
              </select>
            </div>

            <div style={userStatsRowStyle}>
              <div style={miniStatCardStyle}>
                <strong>{flaggedProjects.length}</strong>
                <span>Flagged Projects</span>
              </div>

              <div style={miniStatCardStyle}>
                <strong>{activeProjectsCount}</strong>
                <span>Active Projects</span>
              </div>

              <div style={miniStatCardStyle}>
                <strong>{deactivatedProjectsCount}</strong>
                <span>Deactivated Projects</span>
              </div>
            </div>

            {moderationMessage && <p style={successMessageStyle}>{moderationMessage}</p>}

            <div style={tableWrapperStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={tableHeaderStyle}>Project</th>
                    <th style={tableHeaderStyle}>Student</th>
                    <th style={tableHeaderStyle}>Flag Reason</th>
                    <th style={tableHeaderStyle}>Project Status</th>
                    <th style={tableHeaderStyle}>Appeal</th>
                    <th style={tableHeaderStyle}>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredFlaggedProjects.map(project => (
                    <tr key={project.id} style={tableRowStyle}>
                      <td style={tableCellStyle}>
                        <strong>{project.title}</strong>
                        <p style={dateTextStyle}>Flagged on {project.dateFlagged}</p>
                      </td>

                      <td style={tableCellStyle}>{project.studentName}</td>

                      <td style={tableCellStyle}>
                        <p style={reasonTextStyle}>{project.flagReason}</p>
                      </td>

                      <td style={tableCellStyle}>
                        <span
                          style={{
                            ...statusBadgeStyle,
                            backgroundColor: project.projectStatus === 'Active' ? '#EAF6EA' : '#FDECEC',
                            color: project.projectStatus === 'Active' ? '#2F6B3F' : '#C0392B',
                          }}
                        >
                          {project.projectStatus}
                        </span>
                      </td>

                      <td style={tableCellStyle}>
                        {project.appealMessage ? (
                          <p style={reasonTextStyle}>“{project.appealMessage}”</p>
                        ) : (
                          <span style={noAppealBadgeStyle}>No appeal</span>
                        )}
                      </td>

                      <td style={tableCellStyle}>
                        <select
                          value={project.projectStatus}
                          onChange={(e) => updateProjectStatus(project.id, e.target.value)}
                          style={{
                            ...statusSelectStyle,
                            borderColor: project.projectStatus === 'Active' ? '#7AA874' : '#C0392B',
                            color: project.projectStatus === 'Active' ? '#2F6B3F' : '#C0392B',
                          }}
                        >
                          <option value="Active">Activate project</option>
                          <option value="Deactivated">Deactivate project</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredFlaggedProjects.length === 0 && (
              <p style={emptyTextStyle}>No flagged projects match this filter.</p>
            )}
          </div>
        )}

     


        {selectedSection === 'Statistics' && renderStatisticsSection()}

        {selectedSection === 'Messages' && <MessagesPage embedded />}

        {selectedSection === 'Search' && renderAdminSearchSection()}


        {selectedSection === 'Notifications' && (
          <div>
            <div style={notificationsHeaderStyle}>
              <div>
                <h1 style={titleStyle}>
                  Notifications
                  {notificationsEnabled && unreadNotificationsCount > 0 && (
                    <span style={titleBadgeStyle}>
                      {unreadNotificationsCount} unread
                    </span>
                  )}
                </h1>

              </div>

              <div style={notificationHeaderActionsStyle}>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  disabled={!notifications.some(notification => notification.unread)}
                  title="Mark every notification as read"
                  style={{
                    ...notificationMarkButtonStyle,
                    opacity: notifications.some(notification => notification.unread) ? 1 : 0.45,
                    cursor: notifications.some(notification => notification.unread) ? 'pointer' : 'not-allowed',
                  }}
                >
                  Mark all as read
                </button>

                <button
                  type="button"
                  onClick={markAllNotificationsUnread}
                  disabled={!notifications.some(notification => !notification.unread)}
                  title="Mark every notification as unread"
                  style={{
                    ...notificationMarkButtonStyle,
                    opacity: notifications.some(notification => !notification.unread) ? 1 : 0.45,
                    cursor: notifications.some(notification => !notification.unread) ? 'pointer' : 'not-allowed',
                  }}
                >
                  Mark all as unread
                </button>

                <button
                  type="button"
                  onClick={toggleNotificationsEnabled}
                  style={notificationToggleCardStyle}
                >
                  <span style={notificationToggleLabelStyle}>Notifications</span>
                  <span
                    style={{
                      ...notificationSwitchTrackStyle,
                      backgroundColor: notificationsEnabled ? '#C17F3E' : '#D0C8BF',
                    }}
                  >
                    <span
                      style={{
                        ...notificationSwitchKnobStyle,
                        left: notificationsEnabled ? '27px' : '3px',
                      }}
                    />
                  </span>
                  <span
                    style={{
                      ...notificationToggleStateStyle,
                      color: notificationsEnabled ? '#C17F3E' : '#8A7B6F',
                    }}
                  >
                    {notificationsEnabled ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>
            </div>

            {!notificationsEnabled && (
              <div style={disabledNotificationBannerStyle}>
                <div>
                  <p style={disabledNotificationTitleStyle}>Notifications are turned off</p>
                  <p style={disabledNotificationTextStyle}>
                    You will not receive new request alerts until notifications are turned back on.
                  </p>
                </div>
              </div>
            )}

            <div style={notificationStatsRowStyle}>
              <div style={notificationStatCardStyle}>
                <strong>{adminRequestNotifications.length}</strong>
                <span>Total request notifications</span>
              </div>

              <div style={notificationStatCardStyle}>
                <strong>{unreadNotificationsCount}</strong>
                <span>Unread</span>
              </div>

              <div style={notificationStatCardStyle}>
                <strong>{adminRequestNotifications.length - unreadNotificationsCount}</strong>
                <span>Read</span>
              </div>
            </div>


            {notificationMessage && <p style={successMessageStyle}>{notificationMessage}</p>}

            {filteredNotifications.length === 0 ? (
              <div style={emptyNotificationStateStyle}>
                <p style={{ fontSize: '16px', margin: '0 0 8px 0', color: '#4B3A2F', fontWeight: 'bold' }}>
                  No notifications found
                </p>
                <p style={{ fontSize: '13px', margin: 0, color: '#8A7B6F' }}>
                  You are all caught up.
                </p>
              </div>
            ) : (
              <div style={studentNotificationsListStyle}>
                {filteredNotifications.map(notification => {
                  const isUnread = notification.unread && notificationsEnabled
                  const isLink = notification.type === 'Link Request' || notification.message.toLowerCase().includes(' link ')
                  const typeInfo = isLink
                    ? { label: 'Link Request', bg: '#E8F5E9', color: '#2C7A4B' }
                    : { label: 'Unlink Request', bg: '#FFF3E0', color: '#E65100' }

                  return (
                    <div
                      key={notification.id}
                      onClick={() => openNotificationTarget(notification)}
                      style={{
                        ...studentNotificationCardStyle,
                        backgroundColor: !notificationsEnabled ? '#FFFFFF' : notification.unread ? '#FDFAF5' : '#FFFFFF',
                        borderLeft: !notificationsEnabled
                          ? '3px solid #E0D5C5'
                          : notification.unread
                            ? '3px solid #C17F3E'
                            : '3px solid transparent',
                        opacity: notificationsEnabled ? 1 : 0.55,
                        cursor: notificationsEnabled ? 'pointer' : 'default',
                      }}
                      onMouseEnter={e => {
                        if (notificationsEnabled) e.currentTarget.style.backgroundColor = '#F8F4EE'
                      }}
                      onMouseLeave={e => {
                        if (notificationsEnabled) e.currentTarget.style.backgroundColor = notification.unread ? '#FDFAF5' : '#FFFFFF'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', flex: 1 }}>
                        <div style={{ paddingTop: '5px', flexShrink: 0 }}>
                          {isUnread ? (
                            <div style={unreadDotStyle} />
                          ) : (
                            <div style={{ width: '8px', height: '8px' }} />
                          )}
                        </div>

                        <div style={{ flex: 1 }}>
                          <p
                            style={{
                              color: '#4B3A2F',
                              margin: '0 0 6px 0',
                              fontSize: '14px',
                              fontWeight: isUnread ? 'bold' : 'normal',
                            }}
                          >
                            {notification.message}
                          </p>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                            <span style={{ ...notificationTypeBadgeStyle, backgroundColor: typeInfo.bg, color: typeInfo.color }}>
                              {typeInfo.label}
                            </span>
                            <span style={{ color: '#8A7B6F', fontSize: '12px' }}>{notification.date}</span>
                          </div>
                        </div>
                      </div>

                      {notificationsEnabled && (
                        <span style={{ color: '#8A7B6F', fontSize: '18px', flexShrink: 0 }}>›</span>
                      )}
                    </div>
                  )
                })}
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

/* Styles */

const pageStyle = {
  minHeight: '100vh',
  display: 'flex',
  backgroundColor: '#F8F4EE',
}

const sidebarStyle = {
  width: '250px',
  minHeight: '100vh',
  height: '100vh',
  background: 'linear-gradient(180deg, #2C1810 0%, #1E120D 100%)',
  color: '#FFFFFF',
  padding: '24px 20px',
  position: 'fixed',
  left: 0,
  top: 0,
  zIndex: 100,
  display: 'flex',
  flexDirection: 'column',
  boxSizing: 'border-box',
}

const logoStyle = {
  color: '#C17F3E',
  fontSize: '42px',
  fontWeight: 'bold',
  margin: 0,
}


const sidebarHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  marginBottom: '30px',
}

const sidebarCloseButtonStyle = {
  backgroundColor: 'transparent',
  border: 'none',
  color: 'rgba(255,255,255,0.65)',
  cursor: 'pointer',
  fontSize: '18px',
  padding: '5px 9px',
  borderRadius: '8px',
}

const sidebarLogoutWrapperStyle = {
  borderTop: '1px solid rgba(255,255,255,0.1)',
  paddingTop: '12px',
  marginTop: '12px',
}

const sidebarLogoutButtonStyle = {
  display: 'block',
  width: '100%',
  boxSizing: 'border-box',
  border: 'none',
  backgroundColor: 'transparent',
  color: 'rgba(255,255,255,0.75)',
  padding: '12px 14px',
  borderRadius: '10px',
  textAlign: 'left',
  fontSize: '15px',
  fontWeight: 'bold',
  cursor: 'pointer',
  textDecoration: 'none',
}

const closedSidebarBarStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  backgroundColor: '#2C1810',
  padding: '12px 20px',
  borderRadius: '10px',
  marginBottom: '22px',
}

const closedSidebarButtonStyle = {
  backgroundColor: 'transparent',
  border: 'none',
  color: '#FFFFFF',
  cursor: 'pointer',
  fontSize: '20px',
  padding: 0,
}

const closedSidebarLogoStyle = {
  color: '#C17F3E',
  margin: 0,
  fontSize: '18px',
  fontWeight: 'bold',
}

const adminBoxStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  padding: '14px 0',
  borderTop: '1px solid rgba(255,255,255,0.08)',
  borderBottom: '1px solid rgba(255,255,255,0.08)',
  marginBottom: '20px',
}

const avatarStyle = {
  width: '52px',
  height: '52px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '20px',
}

const adminNameStyle = {
  fontSize: '18px',
  fontWeight: 'bold',
}

const adminRoleStyle = {
  fontSize: '13px',
  color: '#D9C7B8',
}

const menuStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  flex: 1,
  overflowY: 'auto',
  paddingRight: '2px',
}

const menuItemStyle = {
  padding: '12px 14px',
  borderRadius: '10px',
  cursor: 'pointer',
  color: '#F3E9DF',
  fontSize: '15px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
}

const menuItemActiveStyle = {
  padding: '12px 14px',
  borderRadius: '10px',
  cursor: 'pointer',
  backgroundColor: 'rgba(255,255,255,0.08)',
  color: '#FFFFFF',
  fontSize: '15px',
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
}

const mainStyle = (sidebarOpen) => ({
  flex: 1,
  marginLeft: sidebarOpen ? '290px' : '0px',
  padding: '24px 28px',
  transition: 'margin-left 0.3s ease',
})

const topBarStyle = {
  width: '100%',
  height: '18px',
  backgroundColor: '#4B4B4B',
  borderRadius: '6px',
  marginBottom: '22px',
}

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '24px',
}

const titleStyle = {
  fontSize: '32px',
  color: '#4B3A2F',
  margin: 0,
}

const subtitleStyle = {
  color: '#8A7B6F',
  fontSize: '15px',
  marginTop: '6px',
  marginBottom: 0,
}

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '18px',
  marginBottom: '24px',
}

const statCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '22px 20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  borderLeft: '4px solid #C17F3E',
}

const statValueStyle = {
  fontSize: '34px',
  fontWeight: 'bold',
  color: '#4B3A2F',
}

const statTitleStyle = {
  fontSize: '14px',
  color: '#8A7B6F',
}

const contentGridStyle = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr',
  gap: '24px',
}

const coursesGridStyle = {
  display: 'grid',
  gridTemplateColumns: '360px 1fr',
  gap: '24px',
  alignItems: 'start',
}

const applicationsGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1.5fr 1fr',
  gap: '24px',
  alignItems: 'start',
}

const cardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '22px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const sectionTitleStyle = {
  color: '#4B3A2F',
  fontSize: '24px',
  marginTop: 0,
  marginBottom: '8px',
}

const smallTitleStyle = {
  color: '#4B3A2F',
  fontSize: '18px',
  marginTop: '18px',
  marginBottom: '10px',
}

const sectionSubtitleStyle = {
  color: '#8A7B6F',
  fontSize: '14px',
  marginTop: 0,
  marginBottom: 0,
}

const activityItemStyle = {
  display: 'flex',
  gap: '10px',
  alignItems: 'flex-start',
  marginBottom: '14px',
}

const dotStyle = {
  width: '9px',
  height: '9px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  marginTop: '6px',
  flexShrink: 0,
}

const activityTextStyle = {
  color: '#6B5B4E',
  fontSize: '14px',
  margin: 0,
  lineHeight: '1.5',
}

const primaryButtonStyle = {
  width: '100%',
  border: 'none',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '12px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginBottom: '10px',
}

const secondaryButtonStyle = {
  width: '100%',
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '12px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginBottom: '10px',
}

const usersHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '16px',
  marginBottom: '18px',
}

const filterSelectStyle = {
  padding: '10px 12px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  fontSize: '14px',
  minWidth: '170px',
}

const userStatsRowStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '12px',
  marginBottom: '18px',
}

const miniStatCardStyle = {
  backgroundColor: '#F8F4EE',
  borderRadius: '10px',
  padding: '14px',
  color: '#4B3A2F',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  fontSize: '13px',
}

const tableWrapperStyle = {
  overflowX: 'auto',
}

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: '14px',
}

const tableHeaderStyle = {
  textAlign: 'left',
  padding: '12px',
  color: '#4B3A2F',
  borderBottom: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  whiteSpace: 'nowrap',
}

const tableRowStyle = {
  borderBottom: '1px solid #F1E7DC',
}

const tableCellStyle = {
  padding: '12px',
  color: '#6B5B4E',
  verticalAlign: 'middle',
}

const roleBadgeStyle = {
  display: 'inline-block',
  padding: '6px 10px',
  borderRadius: '999px',
  backgroundColor: '#F5EFE7',
  color: '#4B3A2F',
  fontSize: '12px',
  fontWeight: 'bold',
  textTransform: 'capitalize',
}

const statusBadgeStyle = {
  display: 'inline-block',
  padding: '6px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const statusSelectStyle = {
  padding: '9px 12px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#FFFFFF',
  fontSize: '13px',
  fontWeight: 'bold',
  cursor: 'pointer',
  outline: 'none',
}

const noAppealBadgeStyle = {
  display: 'inline-block',
  padding: '6px 10px',
  borderRadius: '999px',
  backgroundColor: '#F3F3F3',
  color: '#8A7B6F',
  fontSize: '12px',
  fontWeight: 'bold',
}

const labelStyle = {
  display: 'block',
  color: '#4B3A2F',
  marginTop: '14px',
  marginBottom: '6px',
  fontSize: '13px',
  fontWeight: 'bold',
}

const inputStyle = {
  width: '100%',
  padding: '11px 12px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
}

const formActionsStyle = {
  display: 'flex',
  gap: '10px',
  marginTop: '18px',
}

const saveButtonStyle = {
  border: 'none',
  backgroundColor: '#7AA874',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const cancelButtonStyle = {
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '10px 14px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const dangerButtonStyle = {
  border: 'none',
  backgroundColor: '#C0392B',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const courseActionRowStyle = {
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
}

const editCourseButtonStyle = {
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '8px 10px',
  borderRadius: '7px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '12px',
}

const deleteCourseButtonStyle = {
  border: 'none',
  backgroundColor: '#C0392B',
  color: '#FFFFFF',
  padding: '8px 10px',
  borderRadius: '7px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '12px',
}

const reasonTextStyle = {
  color: '#6B5B4E',
  fontSize: '13px',
  lineHeight: '1.5',
  marginTop: '6px',
  marginBottom: '5px',
}

const dateTextStyle = {
  color: '#9E8F83',
  fontSize: '12px',
  marginTop: '5px',
}

const detailBlockStyle = {
  color: '#6B5B4E',
  fontSize: '14px',
  lineHeight: '1.6',
  marginTop: '16px',
}

const documentRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '12px',
  alignItems: 'center',
  padding: '12px',
  backgroundColor: '#F8F4EE',
  borderRadius: '10px',
  marginBottom: '10px',
  color: '#4B3A2F',
  fontSize: '14px',
}

const documentActionsStyle = {
  display: 'flex',
  gap: '8px',
}


const adminOverviewGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  gap: '14px',
}

const adminOverviewCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '18px 20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
}

const adminOverviewValueStyle = {
  color: '#4B3A2F',
  fontSize: '28px',
  fontWeight: 'bold',
}

const adminOverviewLabelStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
  fontWeight: 'bold',
}

const employerApplicationsLayoutStyle = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.35fr) minmax(360px, 0.85fr)',
  gap: '24px',
  alignItems: 'start',
}

const sectionHeaderRowStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '16px',
  marginBottom: '18px',
}

const employerApplicationListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
}

const employerApplicationCardStyle = {
  border: '1px solid #F1E7DC',
  borderRadius: '12px',
  padding: '16px',
  cursor: 'pointer',
  transition: 'box-shadow 0.2s ease, transform 0.2s ease, background-color 0.2s ease',
  boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
}

const employerApplicationTitleStyle = {
  color: '#4B3A2F',
  fontSize: '17px',
  margin: 0,
  fontWeight: 'bold',
}

const employerApplicationMetaStyle = {
  color: '#8A7B6F',
  fontSize: '12px',
  margin: '4px 0 0 0',
}

const employerApplicationDescriptionStyle = {
  color: '#6B5B4E',
  fontSize: '13px',
  lineHeight: '1.5',
  margin: '0 0 12px 0',
}

const employerApplicationFooterStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '12px',
  color: '#9E8F83',
  fontSize: '12px',
  borderTop: '1px solid #F1E7DC',
  paddingTop: '10px',
}

const emptyDetailStateStyle = {
  minHeight: '360px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
}

const emptyDetailIconStyle = {
  width: '58px',
  height: '58px',
  borderRadius: '50%',
  backgroundColor: '#F8F4EE',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '26px',
  marginBottom: '14px',
}

const detailHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '12px',
  marginBottom: '14px',
}

const bodyTextStyle = {
  color: '#6B5B4E',
  fontSize: '14px',
  lineHeight: '1.65',
}

const companyDetailsGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '10px',
  marginTop: '16px',
  marginBottom: '16px',
}

const companyDetailItemStyle = {
  backgroundColor: '#F8F4EE',
  border: '1px solid #F1E7DC',
  borderRadius: '10px',
  padding: '12px',
  color: '#4B3A2F',
  fontSize: '13px',
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
}

const companyDetailLabelStyle = {
  color: '#8A7B6F',
  fontSize: '11px',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  letterSpacing: '0.4px',
}

const decisionBoxStyle = {
  display: 'flex',
  gap: '10px',
  flexWrap: 'wrap',
  marginTop: '18px',
  paddingTop: '18px',
  borderTop: '1px solid #F1E7DC',
}

const notificationControlsStyle = {
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  flexWrap: 'wrap',
}

const notificationsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
}

const notificationCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  border: '1px solid #E0D5C5',
  padding: '16px',
}

const notificationTopRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '18px',
  alignItems: 'flex-start',
}

const notificationTitleStyle = {
  color: '#4B3A2F',
  fontSize: '17px',
  margin: 0,
}

const notificationMessageTextStyle = {
  color: '#6B5B4E',
  fontSize: '14px',
  lineHeight: '1.5',
  marginTop: '8px',
  marginBottom: '4px',
}

const notificationRightStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '8px',
  minWidth: '150px',
}

const notificationActionsStyle = {
  display: 'flex',
  gap: '10px',
  marginTop: '14px',
  flexWrap: 'wrap',
}

const smallActionButtonStyle = {
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '9px 12px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '13px',
}

const smallDangerButtonStyle = {
  border: 'none',
  backgroundColor: '#C0392B',
  color: '#FFFFFF',
  padding: '9px 12px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '13px',
}

const successMessageStyle = {
  backgroundColor: '#EAF6EA',
  color: '#2F6B3F',
  padding: '10px 12px',
  borderRadius: '8px',
  fontSize: '14px',
  marginTop: '14px',
  marginBottom: '14px',
}

const errorMessageStyle = {
  backgroundColor: '#FDECEC',
  color: '#C0392B',
  padding: '10px 12px',
  borderRadius: '8px',
  fontSize: '14px',
  marginTop: '14px',
}

const emptyTextStyle = {
  color: '#8A7B6F',
  fontSize: '14px',
}

const searchResultsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  marginTop: '16px',
}

const searchResultCardStyle = {
  backgroundColor: '#F8F4EE',
  border: '1px solid #E0D5C5',
  borderRadius: '10px',
  padding: '14px',
  cursor: 'pointer',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}

const searchResultTypeStyle = {
  display: 'inline-block',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '4px 9px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
  marginBottom: '6px',
}

const searchResultTitleStyle = {
  color: '#4B2A16',
  margin: '4px 0',
  fontSize: '16px',
}

const searchResultSubtitleStyle = {
  color: '#6B5B4E',
  margin: 0,
  fontSize: '13px',
}

const searchResultArrowStyle = {
  color: '#C17F3E',
  fontSize: '26px',
  fontWeight: 'bold',
}
const adminHeroStyle = {
  background: 'linear-gradient(135deg, #2C1810 0%, #5C3D2E 100%)',
  borderRadius: '16px',
  padding: '36px 42px',
  marginBottom: '28px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '20px',
  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
}

const adminHeroAvatarStyle = {
  width: '70px',
  height: '70px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '28px',
  fontWeight: 'bold',
  border: '3px solid rgba(255,255,255,0.3)',
}

const adminHeroEyebrowStyle = {
  color: 'rgba(255,255,255,0.7)',
  margin: '0 0 4px 0',
  fontSize: '14px',
}

const adminHeroTitleStyle = {
  color: '#FFFFFF',
  margin: '0 0 4px 0',
  fontSize: '28px',
  fontWeight: 'bold',
}

const adminHeroSubtitleStyle = {
  color: 'rgba(255,255,255,0.68)',
  margin: 0,
  fontSize: '13px',
  maxWidth: '620px',
  lineHeight: '1.5',
}

const adminHeroPrimaryButtonStyle = {
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
}

const adminHeroSecondaryButtonStyle = {
  backgroundColor: 'transparent',
  color: '#FFFFFF',
  border: '1px solid rgba(255,255,255,0.4)',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
}

const homeContentStyle = {
  paddingBottom: '30px',
}

const adminAlertGridStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  marginBottom: '24px',
}

const adminAlertStyle = (bg, borderColor) => ({
  backgroundColor: bg,
  border: '1px solid ' + borderColor + '33',
  borderLeft: '4px solid ' + borderColor,
  borderRadius: '10px',
  padding: '14px 18px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '16px',
})

const adminAlertTextStyle = {
  color: '#4B3A2F',
  margin: 0,
  fontWeight: 'bold',
  fontSize: '14px',
}

const adminAlertButtonStyle = (bg) => ({
  backgroundColor: bg,
  color: '#FFFFFF',
  border: 'none',
  padding: '7px 14px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
})

const adminStatsRowStyle = {
  display: 'flex',
  gap: '15px',
  marginBottom: '25px',
  flexWrap: 'wrap',
}

const adminStatCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '20px 25px',
  flex: 1,
  minWidth: '180px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  cursor: 'pointer',
  transition: 'transform 0.15s',
}

const adminStatLabelStyle = {
  color: '#4B3A2F',
  margin: '0 0 3px 0',
  fontWeight: 'bold',
  fontSize: '14px',
}

const adminStatSubStyle = {
  color: '#8A7B6F',
  margin: 0,
  fontSize: '12px',
}

const adminHomeGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '20px',
  marginBottom: '25px',
  alignItems: 'start',
}

const adminHomeCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '25px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'all 0.2s ease',
}

const adminCardHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '14px',
  marginBottom: '18px',
}

const adminCardTitleStyle = {
  color: '#4B3A2F',
  fontSize: '16px',
  margin: 0,
}

const adminCardSubtitleStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
  margin: '0 0 12px 0',
  lineHeight: '1.5',
}

const adminTextButtonStyle = {
  backgroundColor: 'transparent',
  color: '#C17F3E',
  border: 'none',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
}

const adminRecentItemStyle = {
  display: 'flex',
  gap: '12px',
  alignItems: 'center',
  borderRadius: '8px',
  padding: '12px 14px',
  cursor: 'pointer',
  transition: 'opacity 0.15s',
}

const adminRecentTitleStyle = {
  color: '#1A1A1A',
  margin: '0 0 5px 0',
  fontSize: '13px',
  lineHeight: '1.4',
}

const adminRecentDateStyle = {
  color: '#8A7B6F',
  fontSize: '11px',
}

const adminMiniBadgeStyle = {
  backgroundColor: '#F5EFE7',
  color: '#C17F3E',
  padding: '2px 8px',
  borderRadius: '10px',
  fontSize: '11px',
  fontWeight: 'bold',
}

const adminQuickActionsStyle = {
  display: 'flex',
  gap: '12px',
  flexWrap: 'wrap',
  marginTop: '18px',
}

const adminQuickActionButtonStyle = {
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  border: '1px solid #E0D5C5',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  transition: 'all 0.15s',
}


const SearchEmptyState = () => (
  <div style={searchEmptyStateStyle}>
    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
    <h3 style={{ color: '#4B3A2F', margin: '0 0 8px 0' }}>No results found</h3>
    <p style={{ color: '#8A7B6F', margin: 0, fontSize: '14px' }}>Try adjusting your search or filters</p>
  </div>
)

const searchCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'box-shadow 0.2s, transform 0.2s',
}

const searchInputStyle = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: '10px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#FFFFFF',
  fontSize: '15px',
  color: '#1A1A1A',
  outline: 'none',
  boxSizing: 'border-box',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  marginBottom: '16px',
}

const searchFilterBarStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '18px',
  marginBottom: '18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  display: 'flex',
  gap: '14px',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
}

const searchFilterItemStyle = {
  flex: 1,
  minWidth: '130px',
}

const searchFilterLabelStyle = {
  display: 'block',
  color: '#8A7B6F',
  fontSize: '11px',
  marginBottom: '5px',
  fontWeight: 'bold',
}

const searchFilterSelectStyle = {
  width: '100%',
  padding: '9px 10px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  color: '#1A1A1A',
  fontSize: '13px',
  cursor: 'pointer',
  boxSizing: 'border-box',
}

const searchClearButtonStyle = {
  backgroundColor: 'transparent',
  border: '1px solid #E0D5C5',
  color: '#8A7B6F',
  padding: '9px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
}

const searchResultCountStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
  margin: '0 0 14px 0',
}

const searchTagStyle = {
  backgroundColor: '#F8F4EE',
  color: '#C17F3E',
  padding: '3px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  border: '1px solid #E0D5C5',
  fontWeight: 'bold',
}

const searchSmallTagStyle = {
  backgroundColor: '#F8F4EE',
  color: '#C17F3E',
  padding: '2px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  border: '1px solid #E0D5C5',
  fontWeight: 'bold',
}

const searchBackButtonEvents = {
  onMouseEnter: event => {
    event.currentTarget.style.backgroundColor = '#2C1810'
    event.currentTarget.style.color = '#FFFFFF'
    event.currentTarget.style.borderColor = '#2C1810'
  },
  onMouseLeave: event => {
    event.currentTarget.style.backgroundColor = '#FFFFFF'
    event.currentTarget.style.color = '#4B3A2F'
    event.currentTarget.style.borderColor = '#E0D5C5'
  },
}

const searchBackBtnStyle = {
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  border: '1px solid #E0D5C5',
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

const searchPrimaryLinkStyle = {
  backgroundColor: '#2C1810',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
}

const searchAccentLinkStyle = {
  backgroundColor: '#C17F3E',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
}

const searchBlueButtonStyle = {
  backgroundColor: '#3F51B5',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const searchAvatarStyle = (size) => ({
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

const searchTypeBadgeStyle = (type) => ({
  backgroundColor: type === 'bachelor' ? '#E8F0FE' : '#E8F5E9',
  color: type === 'bachelor' ? '#3F51B5' : '#2C7A4B',
  padding: '2px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
})

const searchTabsStyle = {
  display: 'flex',
  gap: '8px',
  marginBottom: '24px',
}

const searchTabButtonStyle = (active) => ({
  padding: '10px 24px',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  backgroundColor: active ? '#2C1810' : '#FFFFFF',
  color: active ? 'white' : '#8A7B6F',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
})

const searchDetailHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '20px',
}

const searchDetailTitleStyle = {
  color: '#4B3A2F',
  fontSize: '24px',
  margin: '0 0 8px 0',
}

const searchInfoGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '12px',
  marginBottom: '20px',
}

const searchInfoBlockStyle = {
  backgroundColor: '#F8F4EE',
  borderRadius: '8px',
  padding: '12px',
}

const searchInfoLabelStyle = {
  color: '#8A7B6F',
  fontSize: '11px',
  marginBottom: '4px',
}

const searchInfoValueStyle = {
  color: '#4B3A2F',
  fontWeight: 'bold',
  fontSize: '13px',
}

const searchBodyTextStyle = {
  color: '#1A1A1A',
  fontSize: '14px',
  lineHeight: '1.7',
  margin: '0 0 20px 0',
}

const searchTagRowStyle = {
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
  alignItems: 'center',
}

const searchProfileCoverStyle = {
  height: '130px',
  background: 'linear-gradient(135deg, #2C1810 0%, #5C3D2E 100%)',
}

const searchProfileTopRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  marginBottom: '16px',
}

const searchProfileImageStyle = {
  width: '90px',
  height: '90px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '4px solid #FFFFFF',
}

const searchProfileFallbackStyle = {
  width: '90px',
  height: '90px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '32px',
  fontWeight: 'bold',
  color: 'white',
  border: '4px solid #FFFFFF',
}

const searchProfileNameStyle = {
  color: '#4B3A2F',
  margin: '0 0 3px 0',
  fontSize: '22px',
  fontWeight: 'bold',
}

const searchProfileMajorStyle = {
  color: '#8A7B6F',
  margin: '0 0 4px 0',
  fontSize: '14px',
  fontWeight: '500',
}

const searchProfileMetaStyle = {
  color: '#8A7B6F',
  margin: 0,
  fontSize: '13px',
}

const searchLinkedInButtonStyle = {
  backgroundColor: '#0077B5',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
}

const searchSectionTitleStyle = {
  color: '#4B3A2F',
  margin: '0 0 12px 0',
  fontSize: '16px',
  fontWeight: 'bold',
}

const searchProfileSkillStyle = {
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  padding: '5px 14px',
  borderRadius: '20px',
  fontSize: '13px',
  border: '1px solid #E0D5C5',
  fontWeight: '500',
}

const searchCountInlineStyle = {
  color: '#8A7B6F',
  fontWeight: 'normal',
  fontSize: '14px',
  marginLeft: '8px',
}

const searchEmptyInlineStyle = {
  textAlign: 'center',
  padding: '30px 0',
  borderTop: '1px solid #E0D5C5',
  color: '#8A7B6F',
  fontSize: '14px',
}

const searchFeaturedProjectRowStyle = {
  padding: '18px 0',
  borderTop: '1px solid #E0D5C5',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '20px',
}

const searchFeaturedProjectTitleStyle = {
  color: '#4B3A2F',
  margin: '0 0 4px 0',
  fontSize: '15px',
  fontWeight: 'bold',
}

const searchFeaturedProjectTextStyle = {
  color: '#1A1A1A',
  margin: '0 0 10px 0',
  fontSize: '13px',
  lineHeight: '1.5',
}

const searchCoursePillStyle = (course) => ({
  backgroundColor: course === 'Bachelor Project' ? '#E8F0FE' : '#F8F4EE',
  border: `1px solid ${course === 'Bachelor Project' ? '#3F51B5' : '#E0D5C5'}`,
  color: course === 'Bachelor Project' ? '#3F51B5' : '#4B3A2F',
  padding: '8px 16px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 'bold',
})


const searchProfileBannerStyle = {
  height: '130px',
  background: 'linear-gradient(135deg, #2C1810 0%, #5C3D2E 100%)',
}

const searchInstructorBadgeStyle = {
  backgroundColor: '#E8F5E9',
  color: '#2C7A4B',
  padding: '7px 14px',
  borderRadius: '20px',
  fontSize: '12px',
  fontWeight: 'bold',
  border: '1px solid #B9E0C0',
}

const searchLinkedCourseRowStyle = {
  padding: '16px 0',
  borderTop: '1px solid #E0D5C5',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '20px',
}

const searchCourseCodeBadgeStyle = {
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  padding: '6px 12px',
  borderRadius: '10px',
  fontSize: '12px',
  fontWeight: 'bold',
  border: '1px solid #E0D5C5',
  whiteSpace: 'nowrap',
}

const searchPortfolioProjectCountStyle = {
  backgroundColor: '#F8F4EE',
  borderRadius: '8px',
  padding: '8px 12px',
  marginBottom: '12px',
  display: 'flex',
  justifyContent: 'space-between',
}

const searchEmptyStateStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '60px',
  textAlign: 'center',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const sidebarBadgeStyle = {
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  borderRadius: '12px',
  padding: '1px 8px',
  fontSize: '11px',
  fontWeight: 'bold',
}

const notificationsHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '20px',
  marginBottom: '24px',
  flexWrap: 'wrap',
}

const titleBadgeStyle = {
  backgroundColor: '#2C1810',
  color: '#FFFFFF',
  borderRadius: '12px',
  padding: '2px 10px',
  fontSize: '14px',
  marginLeft: '10px',
  fontWeight: 'normal',
  verticalAlign: 'middle',
}

const notificationHeaderActionsStyle = {
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  flexWrap: 'wrap',
}

const notificationToggleCardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  border: '1px solid #E0D5C5',
  padding: '8px 12px',
  borderRadius: '12px',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  fontFamily: 'inherit',
  minHeight: '44px',
}

const notificationMarkButtonStyle = {
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  border: '1px solid #E0D5C5',
  padding: '10px 14px',
  borderRadius: '10px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  fontFamily: 'inherit',
  minHeight: '42px',
  transition: 'all 0.15s ease',
}

const notificationToggleLabelStyle = {
  color: '#2C1810',
  fontSize: '14px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
}

const notificationSwitchTrackStyle = {
  width: '52px',
  height: '28px',
  borderRadius: '999px',
  position: 'relative',
  transition: 'background-color 0.2s ease',
  flexShrink: 0,
}

const notificationSwitchKnobStyle = {
  position: 'absolute',
  top: '3px',
  width: '22px',
  height: '22px',
  borderRadius: '50%',
  backgroundColor: '#FFFFFF',
  boxShadow: '0 2px 6px rgba(0,0,0,0.16)',
  transition: 'left 0.2s ease',
}

const notificationToggleStateStyle = {
  fontSize: '12px',
  fontWeight: 'bold',
  minWidth: '48px',
  textAlign: 'left',
}

const disabledNotificationBannerStyle = {
  backgroundColor: '#FFF3E0',
  border: '1px solid #FFE0B2',
  borderRadius: '10px',
  padding: '16px 20px',
  marginBottom: '20px',
}

const disabledNotificationTitleStyle = {
  color: '#E65100',
  fontWeight: 'bold',
  margin: '0 0 3px 0',
  fontSize: '14px',
}

const disabledNotificationTextStyle = {
  color: '#BF360C',
  margin: 0,
  fontSize: '13px',
}

const notificationStatsRowStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(150px, 1fr))',
  gap: '14px',
  marginBottom: '20px',
}

const notificationStatCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '16px 20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  borderLeft: '4px solid #C17F3E',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  color: '#8A7B6F',
  fontSize: '13px',
}

const notificationTabsStyle = {
  display: 'flex',
  gap: '8px',
  marginBottom: '20px',
  flexWrap: 'wrap',
}

const notificationTabStyle = {
  padding: '7px 16px',
  borderRadius: '20px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'normal',
  backgroundColor: '#FFFFFF',
  color: '#8A7B6F',
}

const activeNotificationTabStyle = {
  ...notificationTabStyle,
  backgroundColor: '#2C1810',
  color: '#FFFFFF',
  fontWeight: 'bold',
}

const emptyNotificationStateStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '50px',
  textAlign: 'center',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const studentNotificationsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
}

const studentNotificationCardStyle = {
  borderRadius: '10px',
  padding: '16px 20px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '15px',
  transition: 'background-color 0.15s',
}

const unreadDotStyle = {
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
}

const notificationTypeBadgeStyle = {
  padding: '2px 8px',
  borderRadius: '10px',
  fontSize: '11px',
  fontWeight: 'bold',
}


const searchProjectDetailShellStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '24px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const searchProjectHeroStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '20px',
  borderBottom: '1px solid #E0D5C5',
  paddingBottom: '18px',
  marginBottom: '18px',
}

const searchProjectBadgeRowStyle = {
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
  marginBottom: '10px',
}

const searchProjectHeroTitleStyle = {
  color: '#4B3A2F',
  fontSize: '28px',
  margin: '0 0 8px 0',
}

const searchProjectHeroMetaStyle = {
  color: '#8A7B6F',
  fontSize: '14px',
  margin: 0,
}

const searchProjectRatingBoxStyle = {
  textAlign: 'right',
  backgroundColor: '#F8F4EE',
  borderRadius: '12px',
  padding: '12px 16px',
  minWidth: '120px',
}

const searchProjectStatsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
  gap: '12px',
  marginBottom: '18px',
}

const searchProjectTwoColumnStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '16px',
  marginTop: '16px',
}

const searchProjectPanelStyle = {
  backgroundColor: '#FDFAF5',
  border: '1px solid #E0D5C5',
  borderRadius: '12px',
  padding: '18px',
}

const searchProjectPanelTitleStyle = {
  color: '#4B3A2F',
  fontSize: '16px',
  margin: '0 0 12px 0',
}

const searchMutedTextStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
  lineHeight: '1.5',
  margin: '0 0 10px 0',
}

const searchFormLabelStyle = {
  display: 'block',
  color: '#4B3A2F',
  fontSize: '13px',
  fontWeight: 'bold',
  marginBottom: '6px',
}

const searchTextareaStyle = {
  width: '100%',
  minHeight: '95px',
  padding: '12px',
  borderRadius: '10px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#FFFFFF',
  color: '#1A1A1A',
  fontSize: '14px',
  outline: 'none',
  resize: 'vertical',
  boxSizing: 'border-box',
}

const searchDangerButtonStyle = {
  backgroundColor: '#C62828',
  color: '#FFFFFF',
  border: 'none',
  padding: '10px 16px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const searchSecondaryButtonStyle = {
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  border: '1px solid #E0D5C5',
  padding: '10px 16px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const searchAccentButtonStyle = {
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  border: 'none',
  padding: '10px 16px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const searchSuccessMessageStyle = {
  backgroundColor: '#EAF6EA',
  color: '#2F6B3F',
  borderRadius: '10px',
  padding: '12px 14px',
  fontSize: '14px',
  margin: '0 0 16px 0',
}

const searchExistingFlagBoxStyle = {
  backgroundColor: '#FFEBEE',
  border: '1px solid #FFCDD2',
  color: '#C62828',
  borderRadius: '10px',
  padding: '12px',
  marginBottom: '12px',
  fontSize: '13px',
}

const searchMiniStatsRowStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
  gap: '10px',
  marginBottom: '14px',
}

const searchMiniStatStyle = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E0D5C5',
  borderRadius: '10px',
  padding: '12px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  color: '#8A7B6F',
  fontSize: '12px',
}

const searchProgressTrackStyle = {
  width: '100%',
  height: '8px',
  backgroundColor: '#E0D5C5',
  borderRadius: '999px',
  overflow: 'hidden',
  marginBottom: '10px',
}

const searchProgressFillStyle = {
  height: '100%',
  backgroundColor: '#2C7A4B',
  borderRadius: '999px',
}

const searchTaskRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '12px',
  backgroundColor: '#FFFFFF',
  border: '1px solid #E0D5C5',
  borderRadius: '10px',
  padding: '12px',
}

const searchCollaboratorRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  backgroundColor: '#FFFFFF',
  border: '1px solid #E0D5C5',
  borderRadius: '10px',
  padding: '12px',
}

const searchCollaboratorAvatarStyle = {
  width: '36px',
  height: '36px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '12px',
  flexShrink: 0,
}

const searchStatusBadgeStyle = (visibility) => ({
  backgroundColor: String(visibility).toLowerCase() === 'public' ? '#E8F5E9' : '#FFF3E0',
  color: String(visibility).toLowerCase() === 'public' ? '#2C7A4B' : '#E65100',
  padding: '2px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
})

const searchFlaggedBadgeStyle = {
  backgroundColor: '#FFEBEE',
  color: '#C62828',
  padding: '2px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
}

const searchStatusPillStyle = (status) => {
  const normalized = String(status).toLowerCase()
  const color = normalized === 'completed' ? '#2C7A4B' : normalized === 'postponed' ? '#E65100' : '#1565C0'
  const bg = normalized === 'completed' ? '#E8F5E9' : normalized === 'postponed' ? '#FFF3E0' : '#E3F2FD'
  return {
    backgroundColor: bg,
    color,
    padding: '3px 10px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'capitalize',
    flexShrink: 0,
  }
}


const adminUsersAdminAccessCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '22px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  borderLeft: '4px solid #C17F3E',
}

const adminUsersAdminAccessHeaderStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '16px',
  marginBottom: '16px',
}

const adminUsersAdminAccessSubtitleStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
  margin: '5px 0 0 0',
}

const adminUsersAdminAccessBadgeStyle = {
  backgroundColor: '#F5EFE7',
  color: '#C17F3E',
  padding: '6px 12px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
}

const adminUsersAdminFormGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '14px',
}

const adminUsersCreateAdminButtonStyle = {
  border: 'none',
  backgroundColor: '#2C1810',
  color: '#FFFFFF',
  padding: '11px 18px',
  borderRadius: '10px',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '16px',
}

const adminUsersRestrictedTextStyle = {
  backgroundColor: '#F8F4EE',
  color: '#8A7B6F',
  padding: '14px 16px',
  borderRadius: '10px',
  margin: 0,
  fontSize: '14px',
  lineHeight: '1.5',
}

const adminUsersPageStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',
}

const adminUsersToolbarStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '20px 22px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  flexWrap: 'wrap',
}

const adminUsersSectionTitleStyle = {
  color: '#4B3A2F',
  fontSize: '22px',
  margin: 0,
}

const adminUsersSectionSubtitleStyle = {
  color: '#8A7B6F',
  fontSize: '14px',
  margin: '6px 0 0 0',
}

const adminUsersRoleSelectStyle = {
  padding: '11px 14px',
  borderRadius: '10px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  fontSize: '14px',
  minWidth: '180px',
  outline: 'none',
  cursor: 'pointer',
}

const adminUsersStatsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
  gap: '14px',
}

const adminUsersStatCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '18px 20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
}

const adminUsersStatValueStyle = {
  color: '#4B3A2F',
  fontSize: '28px',
  lineHeight: '1',
}

const adminUsersStatLabelStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
}

const adminUsersListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
}

const adminUserCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '18px 20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  display: 'grid',
  gridTemplateColumns: 'minmax(260px, 1.4fr) minmax(260px, 1fr) minmax(190px, 220px)',
  alignItems: 'center',
  gap: '18px',
  borderLeft: '4px solid #C17F3E',
}

const adminUserIdentityStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  minWidth: 0,
}

const adminUserAvatarStyle = {
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#FFFFFF',
  fontSize: '16px',
  fontWeight: 'bold',
  flexShrink: 0,
}

const adminUserNameStyle = {
  color: '#4B3A2F',
  margin: '0 0 4px 0',
  fontSize: '16px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}

const adminUserEmailStyle = {
  color: '#8A7B6F',
  margin: 0,
  fontSize: '13px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}

const adminUserMetaGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '12px',
}

const adminUserMetaItemStyle = {
  backgroundColor: '#F8F4EE',
  borderRadius: '10px',
  padding: '10px 12px',
  minWidth: 0,
}

const adminUserMetaLabelStyle = {
  display: 'block',
  color: '#8A7B6F',
  fontSize: '11px',
  fontWeight: 'bold',
  marginBottom: '6px',
  textTransform: 'uppercase',
}

const adminUserRoleBadgeStyle = {
  display: 'inline-block',
  padding: '5px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  textTransform: 'capitalize',
}

const adminUserStatusBadgeStyle = {
  display: 'inline-block',
  padding: '5px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const adminUserActionStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
}

const adminUserActionSelectStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '10px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#FFFFFF',
  fontSize: '13px',
  fontWeight: 'bold',
  cursor: 'pointer',
  outline: 'none',
}

const adminUsersEmptyStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '50px 24px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  textAlign: 'center',
}

const adminUsersEmptyTitleStyle = {
  color: '#4B3A2F',
  margin: '0 0 8px 0',
  fontSize: '18px',
}

const adminUsersEmptyTextStyle = {
  color: '#8A7B6F',
  margin: 0,
  fontSize: '14px',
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

export default AdminDashboard
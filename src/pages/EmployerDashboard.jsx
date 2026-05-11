import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import colors from '../colors'
import { allProjects, allPortfolios, allInstructors, allCourses, allMajors } from '../data/searchDummyData'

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

const renderStars = (rating = 0) =>
  '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))

const recommendedProjects = [...allProjects]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 4)

function EmployerDashboard() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const companyName = currentUser?.companyName || currentUser?.firstName || 'Employer'
  const companyInitial = companyName.charAt(0).toUpperCase()
  const companyEmail = currentUser?.email || 'employer@guc.edu.eg'

  const [selectedSection, setSelectedSection] = useState('Home')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const [companyProfile, setCompanyProfile] = useState(() => {
    const saved = localStorage.getItem('employer_company_profile_' + companyEmail)
    return saved
      ? JSON.parse(saved)
      : {
          biography: '',
          address: '',
          contactEmail: companyEmail,
          phone: '',
          website: '',
          location: '',
        }
  })

  const [profileDraft, setProfileDraft] = useState(companyProfile)
  const [profileMessage, setProfileMessage] = useState('')
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  const [profilePhoto, setProfilePhoto] = useState(() => {
    return localStorage.getItem('employer_company_photo_' + companyEmail) || ''
  })

  const [showCamera, setShowCamera] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [showPhotoMenu, setShowPhotoMenu] = useState(false)
  const [showPhotoViewer, setShowPhotoViewer] = useState(false)

  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)

  const [internships, setInternships] = useState([
    {
      id: 1,
      title: 'Frontend Developer Intern',
      details: 'Build and improve user interfaces using React.',
      deadline: '2026-06-30',
      duration: '1 month',
      languages: 'JavaScript, React',
      skills: 'UI/UX, React, CSS',
      favoriteTags: 'React, UI/UX, Frontend',
      status: 'Currently Hiring',
      archived: false,
      createdAt: '2026-04-30',
    },
    {
      id: 2,
      title: 'Backend Developer Intern',
      details: 'Develop APIs and support backend services.',
      deadline: '2026-07-15',
      duration: '2 months',
      languages: 'Java, Spring Boot',
      skills: 'APIs, Databases, Backend',
      favoriteTags: 'Java, Backend, APIs',
      status: 'Currently Hiring',
      archived: false,
      createdAt: '2026-04-28',
    },
    {
      id: 3,
      title: 'Data Analyst Intern',
      details: 'Analyze datasets and create reports.',
      deadline: '2026-05-20',
      duration: '1 month',
      languages: 'Python, SQL',
      skills: 'Data Analysis, SQL, Python',
      favoriteTags: 'Python, Data, Research',
      status: 'Currently Hiring',
      archived: false,
      createdAt: '2026-04-25',
    },
  ])

  const [selectedInternshipId, setSelectedInternshipId] = useState(1)
  const [internshipMessage, setInternshipMessage] = useState('')
  const [showApplicants, setShowApplicants] = useState(false)
  const [applicantSort, setApplicantSort] = useState('top')
  const [internshipView, setInternshipView] = useState('list')
  const [selectedApplicant, setSelectedApplicant] = useState(null)

  const [applications, setApplications] = useState([
    // Frontend Developer Intern applicants
    { id: 1, internshipId: 1, applicantName: 'Ahmed Ali', major: 'Computer Science', portfolioTags: ['React', 'UI/UX', 'Frontend'], contributions: 18, favoriteMatch: 95, status: 'Nominated', submittedAt: 'Today, 10:30 AM' },
    { id: 2, internshipId: 1, applicantName: 'Omar Hassan', major: 'Business Informatics', portfolioTags: ['React', 'Marketing', 'Research'], contributions: 11, favoriteMatch: 78, status: 'Nominated', submittedAt: 'Apr 28, 2026' },
    { id: 6, internshipId: 1, applicantName: 'Karim Adel', major: 'Media Engineering and Technology', portfolioTags: ['React', 'Web3.js', 'Solidity'], contributions: 24, favoriteMatch: 89, status: 'Accepted', submittedAt: 'Apr 29, 2026' },
    { id: 7, internshipId: 1, applicantName: 'Layla Hassan', major: 'Computer Science', portfolioTags: ['Vue.js', 'Firebase', 'UI/UX'], contributions: 14, favoriteMatch: 84, status: 'Nominated', submittedAt: 'Apr 27, 2026' },
    { id: 8, internshipId: 1, applicantName: 'Nour Ibrahim', major: 'Computer Engineering', portfolioTags: ['C++', 'Arduino', 'IoT'], contributions: 7, favoriteMatch: 52, status: 'Rejected', submittedAt: 'Apr 25, 2026' },

    // Backend Developer Intern applicants
    { id: 3, internshipId: 2, applicantName: 'Sara Mohamed', major: 'Computer Engineering', portfolioTags: ['Java', 'Backend', 'APIs'], contributions: 22, favoriteMatch: 91, status: 'Nominated', submittedAt: 'Yesterday, 4:15 PM' },
    { id: 4, internshipId: 2, applicantName: 'Youssef Adel', major: 'Computer Science', portfolioTags: ['Databases', 'Backend', 'Node.js'], contributions: 9, favoriteMatch: 72, status: 'Rejected', submittedAt: 'Apr 26, 2026' },
    { id: 9, internshipId: 2, applicantName: 'Hana Mostafa', major: 'Business Informatics', portfolioTags: ['Java', 'Spring Boot', 'MySQL'], contributions: 20, favoriteMatch: 94, status: 'Accepted', submittedAt: 'Apr 30, 2026' },
    { id: 10, internshipId: 2, applicantName: 'Mostafa Samy', major: 'Computer Science', portfolioTags: ['Node.js', 'MongoDB', 'APIs'], contributions: 15, favoriteMatch: 86, status: 'Nominated', submittedAt: 'Apr 29, 2026' },
    { id: 11, internshipId: 2, applicantName: 'Dina Farouk', major: 'Data Science', portfolioTags: ['Python', 'Flask', 'Databases'], contributions: 6, favoriteMatch: 61, status: 'Rejected', submittedAt: 'Apr 24, 2026' },

    // Data Analyst Intern applicants
    { id: 5, internshipId: 3, applicantName: 'Mariam Samir', major: 'Data Science', portfolioTags: ['Python', 'SQL', 'Research'], contributions: 16, favoriteMatch: 88, status: 'Accepted', submittedAt: 'Apr 27, 2026' },
    { id: 12, internshipId: 3, applicantName: 'Farida Nabil', major: 'Data Science', portfolioTags: ['Python', 'TensorFlow', 'SQL'], contributions: 21, favoriteMatch: 96, status: 'Nominated', submittedAt: 'Today, 9:20 AM' },
    { id: 13, internshipId: 3, applicantName: 'Tarek Mahmoud', major: 'Computer Science', portfolioTags: ['Python', 'Flask', 'NLP'], contributions: 13, favoriteMatch: 82, status: 'Nominated', submittedAt: 'Apr 29, 2026' },
    { id: 14, internshipId: 3, applicantName: 'Salma Kamal', major: 'Business Informatics', portfolioTags: ['MySQL', 'Research', 'UI/UX'], contributions: 10, favoriteMatch: 74, status: 'Rejected', submittedAt: 'Apr 26, 2026' },
    { id: 15, internshipId: 3, applicantName: 'Ziad Tamer', major: 'Computer Engineering', portfolioTags: ['C++', 'Arduino', 'IoT'], contributions: 5, favoriteMatch: 49, status: 'Rejected', submittedAt: 'Apr 23, 2026' },
  ])

  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem('employer_notifications_enabled_' + companyEmail)
    return saved === null ? true : saved === 'true'
  })

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      message: 'Ahmed Ali sent you a private message about the Frontend Developer Intern role.',
      type: 'message',
      createdAt: 'Today, 10:30 AM',
      read: false,
      chat: { id: 'ahmed-ali', name: 'Ahmed Ali', email: 'ahmed@student.guc.edu.eg', role: 'Student', avatar: 'AA' },
    },
    {
      id: 2,
      message: 'Mariam Samir sent you a private message about the Data Analyst Intern role.',
      type: 'message',
      createdAt: 'Yesterday, 4:15 PM',
      read: false,
      chat: { id: 'mariam-samir', name: 'Mariam Samir', email: 'mariam@student.guc.edu.eg', role: 'Student', avatar: 'MS' },
    },
    {
      id: 3,
      message: 'Omar Hassan sent you a private message asking about application requirements.',
      type: 'message',
      createdAt: 'Apr 28, 2026',
      read: true,
      chat: { id: 'omar-hassan', name: 'Omar Hassan', email: 'omar@student.guc.edu.eg', role: 'Student', avatar: 'OH' },
    },
  ])

  const [notificationFilter, setNotificationFilter] = useState('all')
  const [activeSearchTab, setActiveSearchTab] = useState('projects')
  const [activeFavoritesTab, setActiveFavoritesTab] = useState('projects')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedPortfolio, setSelectedPortfolio] = useState(null)
  const [selectedInstructorDetail, setSelectedInstructorDetail] = useState(null)
  const [selectedRecommendedProject, setSelectedRecommendedProject] = useState(null)

  const [projectQuery, setProjectQuery] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedInstructor, setSelectedInstructor] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [projectSort, setProjectSort] = useState('date_desc')

  const [portfolioQuery, setPortfolioQuery] = useState('')
  const [selectedMajor, setSelectedMajor] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('')
  const [portfolioSort, setPortfolioSort] = useState('projects_desc')

  const [instructorQuery, setInstructorQuery] = useState('')
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('')

  const [favoriteProjectIds, setFavoriteProjectIds] = useState(() =>
    JSON.parse(localStorage.getItem('employer_fav_projects') || '[]')
  )

  const [favoritePortfolioIds, setFavoritePortfolioIds] = useState(() =>
    JSON.parse(localStorage.getItem('employer_fav_portfolios') || '[]')
  )

  const [selectedChatId, setSelectedChatId] = useState('ahmed-ali')
  const [messageDraft, setMessageDraft] = useState('')
  const [messageThreads, setMessageThreads] = useState([
    {
      id: 'ahmed-ali',
      name: 'Ahmed Ali',
      email: 'ahmed@student.guc.edu.eg',
      role: 'Student',
      avatar: 'AA',
      messages: [
        { from: 'them', text: 'Hello! I am interested in the Frontend Developer Intern role.', time: 'Today, 10:30 AM' },
        { from: 'me', text: 'Hi Ahmed! Thanks for your interest. Please send your portfolio link.', time: 'Today, 10:42 AM' },
      ],
    },
    {
      id: 'mariam-samir',
      name: 'Mariam Samir',
      email: 'mariam@student.guc.edu.eg',
      role: 'Student',
      avatar: 'MS',
      messages: [
        { from: 'them', text: 'Hello, I wanted to ask about the Data Analyst Intern role.', time: 'Yesterday, 4:15 PM' },
      ],
    },
    {
      id: 'omar-hassan',
      name: 'Omar Hassan',
      email: 'omar@student.guc.edu.eg',
      role: 'Student',
      avatar: 'OH',
      messages: [
        { from: 'them', text: 'Do I need a public portfolio before applying?', time: 'Apr 28, 2026' },
      ],
    },
  ])

  const selectedInternship = internships.find(internship => internship.id === selectedInternshipId) || internships[0]
  const activeInternships = internships.filter(internship => !internship.archived).length
  const archivedInternships = internships.filter(internship => internship.archived).length
  const totalApplications = applications.length
  const studentsInternedWithCompany = applications.filter(a => a.status === 'Accepted').length
  const unreadNotificationsCount = notifications.filter(n => !n.read).length
  const unreadMessagesCount = notifications.filter(n => !n.read && n.type === 'message').length

  const selectedInternshipApplicants = applications.filter(application => application.internshipId === selectedInternship?.id)
  const sortedSelectedApplicants = [...selectedInternshipApplicants].sort((a, b) => {
    if (applicantSort === 'top') return b.contributions - a.contributions
    if (applicantSort === 'match') return b.favoriteMatch - a.favoriteMatch
    return a.applicantName.localeCompare(b.applicantName)
  })

  const suggestedApplicants = sortedSelectedApplicants.filter(application => application.favoriteMatch >= 80).sort((a, b) => b.favoriteMatch - a.favoriteMatch)

  const getApplicantPortfolio = (application) => {
    if (!application) return null
    const exactPortfolio = allPortfolios.find(portfolio =>
      portfolio.studentName.toLowerCase() === application.applicantName.toLowerCase()
    )

    if (exactPortfolio) return exactPortfolio

    return {
      id: application.id + 1000,
      studentName: application.applicantName,
      email: application.applicantName.toLowerCase().replaceAll(' ', '.') + '@student.guc.edu.eg',
      major: application.major,
      projectCount: Math.max(1, Math.round(application.contributions / 4)),
      skills: application.portfolioTags || [],
      bio: application.applicantName + ' is a ' + application.major + ' student interested in internships related to ' + (application.portfolioTags || []).join(', ') + '.',
      linkedIn: 'https://www.linkedin.com/',
    }
  }

  const profileCompletionFields = Object.values(companyProfile).filter(value => value).length
  const profileCompletionPercent = Math.round((profileCompletionFields / 6) * 100)
  const instructorNames = allInstructors.map(i => i.name)
  const favProjects = allProjects.filter(p => favoriteProjectIds.includes(p.id))
  const favPortfolios = allPortfolios.filter(p => favoritePortfolioIds.includes(p.id))

  const filteredProjects = allProjects
    .filter(p => {
      const matchesSearch = projectQuery === '' || p.title.toLowerCase().includes(projectQuery.toLowerCase())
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
    .sort((a, b) => portfolioSort === 'projects_desc' ? b.projectCount - a.projectCount : a.projectCount - b.projectCount)

  const filteredInstructors = allInstructors.filter(inst => {
    const normalizedQuery = instructorQuery.trim().toLowerCase()

    const matchesSearch =
      normalizedQuery === '' ||
      inst.name.toLowerCase().includes(normalizedQuery) ||
      inst.email.toLowerCase().includes(normalizedQuery) ||
      inst.courses.some(course => course.toLowerCase().includes(normalizedQuery))

    const matchesCourse = selectedCourseFilter === '' || inst.courses.includes(selectedCourseFilter)

    return matchesSearch && matchesCourse
  })

  const filteredNotifications = notifications.filter(n => {
    if (notificationFilter === 'unread') return !n.read
    if (notificationFilter === 'messages') return n.type === 'message'
    return true
  })

  const menuItems = ['Home', 'Company Profile', 'Search', 'My Internships', 'Applications', 'Favorites', 'Recommended', 'Statistics', 'Notifications', 'Messages']

  const getPageSubtitle = () => ''

  const handleLogout = () => {
    logout?.()
    navigate('/login')
  }

  const saveCompanyProfile = () => {
    setCompanyProfile(profileDraft)
    localStorage.setItem('employer_company_profile_' + companyEmail, JSON.stringify(profileDraft))
    setProfileMessage('Company profile saved successfully.')
    setIsEditingProfile(false)
  }

  const cancelProfileChanges = () => {
    setProfileDraft(companyProfile)
    setProfileMessage('')
    setIsEditingProfile(false)
  }

  const removeCompanyInformation = () => {
    const empty = {
      biography: '',
      address: '',
      contactEmail: companyEmail,
      phone: '',
      website: '',
      location: '',
    }
    setCompanyProfile(empty)
    setProfileDraft(empty)
    localStorage.setItem('employer_company_profile_' + companyEmail, JSON.stringify(empty))
    setProfileMessage('Company information removed. Contact email was kept from your account.')
    setIsEditingProfile(true)
  }

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfileDraft({ ...profileDraft, [name]: value })
  }

  const openCamera = async () => {
    setCameraError('')
    setShowPhotoMenu(false)
    setShowCamera(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      if (videoRef.current) videoRef.current.srcObject = stream
    } catch (error) {
      setCameraError('Camera access was denied or is not available.')
    }
  }

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject
    if (stream) stream.getTracks().forEach(track => track.stop())
    if (videoRef.current) videoRef.current.srcObject = null
    setShowCamera(false)
  }

  const takePhoto = () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const context = canvas.getContext('2d')
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    const imageData = canvas.toDataURL('image/png')
    setProfilePhoto(imageData)
    localStorage.setItem('employer_company_photo_' + companyEmail, imageData)
    stopCamera()
  }

  const choosePhoto = (event) => {
    const file = event.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setProfilePhoto(reader.result)
      localStorage.setItem('employer_company_photo_' + companyEmail, reader.result)
      setShowPhotoMenu(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
    reader.readAsDataURL(file)
  }

  const removeProfilePhoto = () => {
    setProfilePhoto('')
    localStorage.removeItem('employer_company_photo_' + companyEmail)
    setShowPhotoMenu(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleInternshipChange = (e) => {
    const { name, value } = e.target
    setInternships(internships.map(internship =>
      internship.id === selectedInternship.id ? { ...internship, [name]: value } : internship
    ))
  }

  const addInternship = () => {
    const newInternship = {
      id: Date.now(),
      title: 'New Internship',
      details: '',
      deadline: '',
      duration: '',
      languages: '',
      skills: '',
      favoriteTags: '',
      status: 'Currently Hiring',
      archived: false,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    setInternships([newInternship, ...internships])
    setSelectedInternshipId(newInternship.id)
    setShowApplicants(false)
    setSelectedApplicant(null)
    setInternshipView('details')
    setInternshipMessage('New internship created. Add the details and save your changes.')
  }

  const saveInternshipChanges = () => setInternshipMessage('Internship changes saved successfully.')

  const deleteInternship = () => {
    if (!selectedInternship) return
    const confirmed = window.confirm('Are you sure you want to delete this internship?')
    if (!confirmed) return
    const remainingInternships = internships.filter(internship => internship.id !== selectedInternship.id)
    setInternships(remainingInternships)
    setSelectedInternshipId(remainingInternships[0]?.id || null)
    setShowApplicants(false)
    setSelectedApplicant(null)
    setInternshipView('list')
    setInternshipMessage('Internship deleted successfully.')
  }

  const toggleArchiveInternship = () => {
    if (!selectedInternship) return
    setInternships(internships.map(internship =>
      internship.id === selectedInternship.id ? { ...internship, archived: !internship.archived } : internship
    ))
    setInternshipMessage(selectedInternship.archived ? 'Internship unarchived successfully.' : 'Internship archived successfully.')
  }

  const updateApplicationStatus = (applicationId, newStatus) => {
    setApplications(applications.map(application =>
      application.id === applicationId ? { ...application, status: newStatus } : application
    ))
  }

  const toggleFavProject = (id) => {
    const updated = favoriteProjectIds.includes(id)
      ? favoriteProjectIds.filter(f => f !== id)
      : [...favoriteProjectIds, id]
    setFavoriteProjectIds(updated)
    localStorage.setItem('employer_fav_projects', JSON.stringify(updated))
  }

  const toggleFavPortfolio = (id) => {
    const updated = favoritePortfolioIds.includes(id)
      ? favoritePortfolioIds.filter(f => f !== id)
      : [...favoritePortfolioIds, id]
    setFavoritePortfolioIds(updated)
    localStorage.setItem('employer_fav_portfolios', JSON.stringify(updated))
  }

  const startChatWithPortfolio = (portfolio) => {
    if (!portfolio) return

    const chat = {
      id: 'student-portfolio-' + portfolio.id,
      name: portfolio.studentName,
      email: portfolio.email,
      role: 'Student',
      avatar: getInitials(portfolio.studentName),
    }

    setMessageThreads(prevThreads => {
      const exists = prevThreads.some(thread => thread.id === chat.id)
      if (exists) return prevThreads

      return [
        ...prevThreads,
        {
          ...chat,
          messages: [
            {
              from: 'me',
              text: 'Hello ' + portfolio.studentName + ', I would like to discuss a possible internship opportunity with you.',
              time: 'Just now',
            },
          ],
        },
      ]
    })

    setSelectedChatId(chat.id)
    setSelectedPortfolio(null)
    setSelectedSection('Messages')
  }

  const toggleNotifications = () => {
    const next = !notificationsEnabled
    setNotificationsEnabled(next)
    localStorage.setItem('employer_notifications_enabled_' + companyEmail, String(next))
  }

  const markAllNotificationsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const markAllNotificationsUnread = () => {
    setNotifications(notifications.map(n => ({ ...n, read: false })))
  }

  const openNotification = (notification) => {
    if (!notificationsEnabled) return
    setNotifications(notifications.map(item =>
      item.id === notification.id ? { ...item, read: true } : item
    ))
    if (notification.type === 'message') {
      ensureChatExists(notification.chat)
      setSelectedChatId(notification.chat.id)
      setSelectedSection('Messages')
    }
  }

  const ensureChatExists = (chat) => {
    if (!chat) return
    const exists = messageThreads.some(thread => thread.id === chat.id)
    if (exists) return
    setMessageThreads([
      ...messageThreads,
      {
        id: chat.id,
        name: chat.name,
        email: chat.email,
        role: chat.role,
        avatar: chat.avatar,
        messages: [{ from: 'them', text: 'Hello, I wanted to ask about one of your internship opportunities.', time: 'Just now' }],
      },
    ])
  }

  const sendMessage = () => {
    if (!messageDraft.trim()) return
    setMessageThreads(messageThreads.map(thread =>
      thread.id === selectedChatId
        ? {
            ...thread,
            messages: [...thread.messages, { from: 'me', text: messageDraft.trim(), time: 'Just now' }],
          }
        : thread
    ))
    setMessageDraft('')
  }

  const getTypeLabel = (type) => {
    if (type === 'message') return { label: 'Message', bg: '#EDE7F6', color: '#4527A0' }
    return { label: 'General', bg: colors.background, color: colors.secondaryText }
  }

  const backButtonEvents = {
    onMouseEnter: e => {
      e.currentTarget.style.backgroundColor = colors.primary
      e.currentTarget.style.color = 'white'
      e.currentTarget.style.borderColor = colors.primary
    },
    onMouseLeave: e => {
      e.currentTarget.style.backgroundColor = colors.card
      e.currentTarget.style.color = colors.primary
      e.currentTarget.style.borderColor = colors.border
    },
  }

  const clearSearchSelections = () => {
    setSelectedProject(null)
    setSelectedPortfolio(null)
    setSelectedInstructorDetail(null)
    setSelectedRecommendedProject(null)
  }

  const handleMenuClick = (item) => {
    clearSearchSelections()
    if (item === 'My Internships') {
      setInternshipView('list')
      setSelectedApplicant(null)
      setInternshipMessage('')
    }
    setSelectedSection(item)
  }

  const renderProjectDetail = (project, backLabel, onBack) => (
    <>
      <button onClick={onBack} style={backBtn} {...backButtonEvents}>← {backLabel}</button>
      <div style={detailCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <h1 style={{ color: colors.primary, fontSize: '24px', margin: '0 0 8px 0' }}>{project.title}</h1>
            <span style={typeBadge(project.type)}>{project.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <div style={{ color: '#F5A623', fontSize: '20px' }}>{renderStars(project.rating)}</div>
            <div style={{ color: colors.secondaryText, fontSize: '13px' }}>{project.rating}/5</div>
            <button onClick={() => toggleFavProject(project.id)} style={favBtnStyle(favoriteProjectIds.includes(project.id))}>
              {favoriteProjectIds.includes(project.id) ? '♥ Saved' : '♡ Save to Favorites'}
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
          {[
            ['Course', project.course],
            ['Instructor', project.instructor],
            ['Student', project.studentName],
            ['Created', project.createdAt],
          ].map(([label, value], i) => (
            <div key={i} style={infoBox}>
              <div style={infoLabel}>{label}</div>
              <div style={infoValue}>{value}</div>
            </div>
          ))}
        </div>

        <p style={{ color: colors.text, fontSize: '14px', lineHeight: '1.7', marginBottom: '20px' }}>{project.description}</p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {project.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer" style={darkBtn}>GitHub →</a>}
          {project.demoVideo && <a href={project.demoVideo} target="_blank" rel="noreferrer" style={accentBtn}>Demo →</a>}
          {project.thesis && <button style={blueBtn}>Download Thesis</button>}
        </div>
      </div>
    </>
  )

  const renderPortfolioDetail = (portfolio, onBack) => (
    <>
      <button onClick={onBack} style={backBtn} {...backButtonEvents}>← Back to Results</button>
      <div style={{ maxWidth: '900px' }}>
        <div style={{ ...card, padding: 0, overflow: 'hidden', marginBottom: '16px' }}>
          <div style={profileCover} />
          <div style={{ padding: '0 30px 25px', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
              <div style={{ position: 'relative', marginTop: '-45px' }}>
                <div style={{ ...avatarCircle(90), backgroundColor: avatarColors[portfolio.id % avatarColors.length], fontSize: '32px', border: '4px solid ' + colors.card }}>
                  {getInitials(portfolio.studentName)}
                </div>
              </div>
              <button onClick={() => toggleFavPortfolio(portfolio.id)} style={favBtnStyle(favoritePortfolioIds.includes(portfolio.id))}>
                {favoritePortfolioIds.includes(portfolio.id) ? '♥ Saved' : '♡ Save to Favorites'}
              </button>
            </div>
            <h2 style={{ color: colors.primary, margin: '0 0 3px 0', fontSize: '22px', fontWeight: 'bold' }}>{portfolio.studentName}</h2>
            <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '14px', fontWeight: '500' }}>{portfolio.major || 'No major added'}</p>
            <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>{portfolio.email} • German University in Cairo</p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
              {portfolio.linkedIn && <a href={portfolio.linkedIn} target="_blank" rel="noreferrer" style={linkedInBtn}>LinkedIn Profile →</a>}
              <button type="button" onClick={() => startChatWithPortfolio(portfolio)} style={messageBtn}>Send Message</button>
            </div>
          </div>
        </div>

        <div style={profileInfoCard}>
          <h3 style={profileSectionTitle}>About</h3>
          <p style={{ color: portfolio.bio ? colors.text : colors.secondaryText, margin: 0, fontSize: '14px', lineHeight: '1.6', fontStyle: portfolio.bio ? 'normal' : 'italic' }}>
            {portfolio.bio || 'No bio added yet'}
          </p>
        </div>

        <div style={profileInfoCard}>
          <h3 style={profileSectionTitle}>Skills</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {portfolio.skills?.length ? portfolio.skills.map((skill, i) => <span key={i} style={profileTag}>{skill}</span>) : <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>No skills added yet</p>}
          </div>
        </div>
      </div>
    </>
  )

  const renderHomeSection = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
    const recentApplications = applications.slice(0, 4)
    const recentNotifications = notifications.slice(0, 4)
    const openInternships = internships.filter(item => !item.archived && item.status === 'Currently Hiring').length
    const acceptedStudents = applications.filter(item => item.status === 'Accepted').length
    const nominatedApplications = applications.filter(item => item.status === 'Nominated').length

    const homeStats = [
      {
        label: 'Internships Offered',
        value: internships.length,
        sub: openInternships + ' currently hiring',
        color: colors.accent,
        onClick: () => setSelectedSection('My Internships'),
      },
      {
        label: 'Applications',
        value: totalApplications,
        sub: nominatedApplications + ' nominated',
        color: '#1565C0',
        onClick: () => setSelectedSection('Applications'),
      },
      {
        label: 'Students Interned',
        value: acceptedStudents,
        sub: 'accepted students',
        color: '#2C7A4B',
        onClick: () => setSelectedSection('Statistics'),
      },
      {
        label: 'Messages',
        value: unreadMessagesCount,
        sub: unreadMessagesCount > 0 ? 'unread messages' : 'all caught up!',
        color: unreadMessagesCount > 0 ? '#C62828' : '#2C7A4B',
        onClick: () => setSelectedSection('Messages'),
      },
    ]

    const quickActions = [
      { label: 'Post Internship', color: colors.accent, onClick: () => setSelectedSection('My Internships') },
      { label: 'Review Applications', color: '#1565C0', onClick: () => setSelectedSection('Applications') },
      { label: 'Search Portfolios', color: '#4527A0', onClick: () => setSelectedSection('Search') },
      { label: 'Favorites', color: '#E65100', onClick: () => setSelectedSection('Favorites') },
      { label: 'Statistics', color: '#6A1B9A', onClick: () => setSelectedSection('Statistics') },
    ]

    return (
      <div>
        <div style={homeHeroStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt="Company"
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid ' + colors.accent,
                }}
              />
            ) : (
              <div style={homeHeroAvatarStyle}>
                {companyInitial}
              </div>
            )}

            <div>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0 0 4px 0', fontSize: '14px' }}>
                {greeting},
              </p>

              <h1 style={{ color: 'white', margin: '0 0 4px 0', fontSize: '26px', fontWeight: 'bold' }}>
                {companyName}
              </h1>

              <p style={{ color: 'rgba(255,255,255,0.6)', margin: 0, fontSize: '13px' }}>
                Employer Account • {companyEmail}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setSelectedSection('My Internships')}
              style={homeHeroPrimaryButtonStyle}
            >
              + New Internship
            </button>

            <button
              type="button"
              onClick={() => setSelectedSection('Company Profile')}
              style={homeHeroSecondaryButtonStyle}
            >
              View Company Profile
            </button>
          </div>
        </div>

        <div style={{ paddingTop: '30px' }}>
          {profileCompletionPercent < 80 && (
            <div style={homeWarningBannerStyle}>
              <p style={{ color: '#E65100', margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                Your company profile is {profileCompletionPercent}% complete. Add your biography, address, contact details, and location to make your profile more professional.
              </p>

              <button
                type="button"
                onClick={() => setSelectedSection('Company Profile')}
                style={homeWarningButtonStyle}
              >
                Complete Profile
              </button>
            </div>
          )}

          {unreadMessagesCount > 0 && (
            <div style={homeMessageBannerStyle}>
              <p style={{ color: '#1565C0', margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                You have {unreadMessagesCount} unread private message{unreadMessagesCount > 1 ? 's' : ''} from students.
              </p>

              <button
                type="button"
                onClick={() => setSelectedSection('Messages')}
                style={homeMessageButtonStyle}
              >
                Open Messages
              </button>
            </div>
          )}

          <div style={homeStatsRowStyle}>
            {homeStats.map((stat, index) => (
              <div
                key={index}
                onClick={stat.onClick}
                style={{ ...homeStatCardStyle, borderTop: '3px solid ' + stat.color }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
                  <span style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold' }}>
                    {stat.value}
                  </span>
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

          <div style={homeMainGridStyle}>
            <div style={homePanelStyle}>
              <div style={homePanelHeaderStyle}>
                <h2 style={homePanelTitleStyle}>Recent Applications</h2>

                <button
                  type="button"
                  onClick={() => setSelectedSection('Applications')}
                  style={sectionLinkButton}
                >
                  View All →
                </button>
              </div>

              {recentApplications.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <p style={{ color: colors.secondaryText, fontSize: '14px', marginBottom: '15px' }}>
                    No applications yet
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedSection('My Internships')}
                    style={homeSmallAccentButtonStyle}
                  >
                    Manage Internships
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {recentApplications.map(application => {
                    const internship = internships.find(item => item.id === application.internshipId)

                    return (
                      <div
                        key={application.id}
                        onClick={() => setSelectedSection('Applications')}
                        style={homeApplicationCardStyle}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '6px' }}>
                          <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                            {application.applicantName}
                          </p>

                          <span style={statusBadge(application.status)}>
                            {application.status}
                          </span>
                        </div>

                        <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '12px' }}>
                          {internship?.title || 'Deleted Internship'} • {application.major}
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
                          <span style={{ color: colors.secondaryText, fontSize: '12px' }}>
                            {application.favoriteMatch}% portfolio match
                          </span>

                          <span style={{ color: colors.secondaryText, fontSize: '12px' }}>
                            {application.submittedAt}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div style={homePanelStyle}>
              <div style={homePanelHeaderStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h2 style={homePanelTitleStyle}>Recent Notifications</h2>

                  {unreadNotificationsCount > 0 && (
                    <span style={homeUnreadBadgeStyle}>
                      {unreadNotificationsCount}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedSection('Notifications')}
                  style={sectionLinkButton}
                >
                  View All →
                </button>
              </div>

              {recentNotifications.length === 0 ? (
                <p style={{ color: colors.secondaryText, textAlign: 'center', fontSize: '14px' }}>
                  No notifications yet
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {recentNotifications.map(notification => {
                    const typeInfo = getTypeLabel(notification.type)

                    return (
                      <div
                        key={notification.id}
                        onClick={() => openNotification(notification)}
                        style={{
                          ...homeNotificationCardStyle,
                          backgroundColor: notification.read ? colors.background : '#FDFAF5',
                          borderLeft: notification.read ? '3px solid transparent' : '3px solid ' + colors.accent,
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                      >
                        <div style={{ paddingTop: '4px', flexShrink: 0 }}>
                          {!notification.read ? (
                            <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: colors.accent }} />
                          ) : (
                            <div style={{ width: '7px', height: '7px' }} />
                          )}
                        </div>

                        <div style={{ flex: 1 }}>
                          <p style={{ color: colors.text, margin: '0 0 5px 0', fontSize: '13px', fontWeight: notification.read ? 'normal' : 'bold' }}>
                            {notification.message}
                          </p>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: typeInfo.color, fontSize: '11px', fontWeight: 'bold' }}>
                              {typeInfo.label}
                            </span>

                            <span style={{ color: colors.secondaryText, fontSize: '11px' }}>
                              {notification.createdAt}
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

          <div style={homeQuickActionsPanelStyle}>
            <h2 style={homePanelTitleStyle}>Quick Actions</h2>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={action.onClick}
                  style={homeQuickActionButtonStyle}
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

  const renderCompanyProfileSection = () => (
    <div style={{ maxWidth: '950px' }}>
      {profileMessage && <p style={successMessageStyle}>{profileMessage}</p>}

      <div style={{ ...profileInfoCard, padding: 0, overflow: 'visible' }}>
        <div style={profileCover} />
        <div style={{ padding: '0 30px 25px', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
            <div style={{ position: 'relative', marginTop: '-45px' }}>
              <div style={{ ...avatarCircle(90), backgroundColor: '#C17F3E', fontSize: '32px', border: '4px solid ' + colors.card, overflow: 'hidden' }}>
                {profilePhoto ? <img src={profilePhoto} alt="Company" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : companyInitial}
              </div>
              <button type="button" onClick={() => setShowPhotoMenu(true)} style={profilePhotoEditButton}>✎</button>
            </div>

            {!isEditingProfile ? (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={() => { setProfileDraft(companyProfile); setIsEditingProfile(true); setProfileMessage('') }} style={outlineActionButton}>Edit Profile</button>
                <button type="button" onClick={removeCompanyInformation} style={dangerOutlineButton}>Remove Info</button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={saveCompanyProfile} style={saveButtonStyle}>Save</button>
                <button type="button" onClick={cancelProfileChanges} style={cancelButtonStyle}>Cancel</button>
              </div>
            )}
          </div>

          <h2 style={{ color: colors.primary, margin: '0 0 3px 0', fontSize: '24px', fontWeight: 'bold' }}>{companyName}</h2>
          <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '14px', fontWeight: '500' }}>Employer Account</p>
          <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>{companyProfile.contactEmail || companyEmail}</p>
        </div>
      </div>

      <div style={profileInfoCard}>
        <h3 style={profileSectionTitle}>Company Biography</h3>
        {isEditingProfile ? (
          <textarea name="biography" value={profileDraft.biography} onChange={handleProfileChange} placeholder="Write a short description about your company" style={profileTextarea} />
        ) : (
          <p style={{ color: companyProfile.biography ? colors.text : colors.secondaryText, margin: 0, fontSize: '14px', lineHeight: '1.7', fontStyle: companyProfile.biography ? 'normal' : 'italic' }}>
            {companyProfile.biography || 'No company biography added yet.'}
          </p>
        )}
      </div>

      <div style={profileInfoCard}>
        <h3 style={profileSectionTitle}>Contact Information</h3>
        {isEditingProfile ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <Field label="Company Address" name="address" value={profileDraft.address} onChange={handleProfileChange} placeholder="Enter company address" />
            <Field label="Contact Email" name="contactEmail" value={profileDraft.contactEmail} onChange={handleProfileChange} placeholder="example@company.com" />
            <Field label="Phone Number" name="phone" value={profileDraft.phone} onChange={handleProfileChange} placeholder="Enter company phone number" />
            <Field label="Website" name="website" value={profileDraft.website} onChange={handleProfileChange} placeholder="https://company.com" />
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <InfoTile label="Address" value={companyProfile.address || 'No address added'} />
            <InfoTile label="Contact Email" value={companyProfile.contactEmail || companyEmail} />
            <InfoTile label="Phone" value={companyProfile.phone || 'No phone added'} />
            <InfoTile label="Website" value={companyProfile.website || 'No website added'} />
          </div>
        )}
      </div>

      <div style={profileInfoCard}>
        <h3 style={profileSectionTitle}>Company Location on Google Maps</h3>
        {isEditingProfile ? (
          <Field label="Google Maps Location" name="location" value={profileDraft.location} onChange={handleProfileChange} placeholder="Example: Cairo Festival City, New Cairo" />
        ) : (
          <p style={{ color: companyProfile.location ? colors.text : colors.secondaryText, margin: '0 0 14px', fontSize: '14px', fontStyle: companyProfile.location ? 'normal' : 'italic' }}>
            {companyProfile.location || 'No Google Maps location added yet.'}
          </p>
        )}
        {(isEditingProfile ? profileDraft.location : companyProfile.location) && (
          <div style={mapPreviewStyle}>
            <iframe title="Company Location" src={`https://www.google.com/maps?q=${encodeURIComponent(isEditingProfile ? profileDraft.location : companyProfile.location)}&output=embed`} style={mapIframeStyle} loading="lazy" />
          </div>
        )}
      </div>
    </div>
  )

  const renderMyInternshipsSection = () => {
    const openInternshipDetails = (internship) => {
      setSelectedInternshipId(internship.id)
      setInternshipView('details')
      setSelectedApplicant(null)
      setInternshipMessage('')
    }

    const openApplicants = () => {
      setApplicantSort('top')
      setSelectedApplicant(null)
      setInternshipView('applicants')
    }

    const openApplicantProfile = (application) => {
      setSelectedApplicant(application)
      setInternshipView('applicantProfile')
    }

    if (internshipView === 'applicantProfile' && selectedApplicant) {
      const portfolio = getApplicantPortfolio(selectedApplicant)
      return renderPortfolioDetail(portfolio, () => setInternshipView('applicants'))
    }

    if (internshipView === 'applicants' && selectedInternship) {
      return (
        <>
          <button onClick={() => setInternshipView('details')} style={backBtn} {...backButtonEvents}>← Back to Internship</button>

          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ color: colors.primary, fontSize: '26px', margin: '0 0 6px 0' }}>
              Applicants for {selectedInternship.title}
            </h1>
            <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>
              Review applicants, sort by contribution level or portfolio match, and update their status.
            </p>
          </div>

          <div style={{ ...card, marginBottom: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
              <div>
                <h2 style={{ color: colors.primary, fontSize: '18px', margin: '0 0 4px 0' }}>Top Suggested Applicants</h2>
                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>
                  Suggested using your favorite portfolio tags for this internship.
                </p>
              </div>
              <select value={applicantSort} onChange={(e) => setApplicantSort(e.target.value)} style={selectStyle}>
                <option value="top">Top Contributors</option>
                <option value="match">Suggested by Favorite Tags</option>
                <option value="name">Name</option>
              </select>
            </div>

            {suggestedApplicants.length === 0 ? (
              <p style={{ ...textStyle, marginTop: '16px' }}>No suggested applicants yet.</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginTop: '16px' }}>
                {suggestedApplicants.map(applicant => (
                  <div key={applicant.id} onClick={() => openApplicantProfile(applicant)} style={{ ...suggestedApplicantCard, cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ ...avatarCircle(42), backgroundColor: avatarColors[applicant.id % avatarColors.length], fontSize: '14px' }}>
                        {getInitials(applicant.applicantName)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <strong style={{ color: colors.primary }}>{applicant.applicantName}</strong>
                        <p style={dateTextStyle}>{applicant.major}</p>
                      </div>
                      <span style={tagStyle}>{applicant.favoriteMatch}% match</span>
                    </div>
                    <p style={{ ...dateTextStyle, marginTop: '10px' }}>{applicant.contributions} contributions • {applicant.portfolioTags.join(', ')}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={card}>
            <div style={sectionHeaderStyle}>
              <div>
                <h2 style={sectionTitleStyle}>All Applicants</h2>
                <p style={sectionSubtitleStyle}>Click an applicant to view the student profile.</p>
              </div>
            </div>

            {sortedSelectedApplicants.length === 0 ? (
              <EmptyState icon="👤" message="No applicants yet" sub="Applicants will appear here once students apply." />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {sortedSelectedApplicants.map(applicant => (
                  <div key={applicant.id} style={applicantReviewCard}>
                    <div onClick={() => openApplicantProfile(applicant)} style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, cursor: 'pointer' }}>
                      <div style={{ ...avatarCircle(48), backgroundColor: avatarColors[applicant.id % avatarColors.length], fontSize: '16px' }}>
                        {getInitials(applicant.applicantName)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ color: colors.primary, margin: '0 0 4px', fontSize: '15px' }}>{applicant.applicantName}</h3>
                        <p style={{ color: colors.secondaryText, margin: '0 0 8px', fontSize: '13px' }}>{applicant.major} • Submitted {applicant.submittedAt}</p>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {applicant.portfolioTags.map((tagName, i) => <span key={i} style={tag}>{tagName}</span>)}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ color: colors.accent, fontWeight: 'bold', margin: 0 }}>{applicant.favoriteMatch}% match</p>
                        <p style={{ color: colors.secondaryText, fontSize: '12px', margin: '3px 0 0' }}>{applicant.contributions} contributions</p>
                      </div>
                      <span style={statusBadge(applicant.status)}>{applicant.status}</span>
                      <select value={applicant.status} onChange={(e) => updateApplicationStatus(applicant.id, e.target.value)} style={selectStyle}>
                        <option value="Nominated">Nominated</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )
    }

    if (internshipView === 'details' && selectedInternship) {
      const applicantCount = applications.filter(application => application.internshipId === selectedInternship.id).length

      return (
        <>
          <button onClick={() => { setInternshipView('list'); setInternshipMessage('') }} style={backBtn} {...backButtonEvents}>← Back to My Internships</button>

          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ color: colors.primary, fontSize: '26px', margin: '0 0 6px 0' }}>{selectedInternship.title}</h1>
            <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>
              Edit internship details and manage applicants for this posting.
            </p>
          </div>

          <div style={detailGridStyle}>
            <div style={card}>
              <div style={sectionHeaderStyle}>
                <div>
                  <h2 style={sectionTitleStyle}>Internship Details</h2>
                  <p style={sectionSubtitleStyle}>Created on {selectedInternship.createdAt}</p>
                </div>
                <span style={{ ...statusBadgeStyle, backgroundColor: selectedInternship.archived ? '#F3F3F3' : '#EAF6EA', color: selectedInternship.archived ? '#6B5B4E' : '#2F6B3F' }}>
                  {selectedInternship.archived ? 'Archived' : selectedInternship.status}
                </span>
              </div>

              {internshipMessage && <p style={successMessageStyle}>{internshipMessage}</p>}

              <label style={labelStyle}>Internship Title</label>
              <input name="title" value={selectedInternship.title} onChange={handleInternshipChange} style={inputStyle} />

              <label style={labelStyle}>Details / Responsibilities</label>
              <textarea name="details" value={selectedInternship.details} onChange={handleInternshipChange} style={textareaStyle} />

              <div style={twoColumnStyle}>
                <div><label style={labelStyle}>Application Deadline</label><input name="deadline" type="date" value={selectedInternship.deadline} onChange={handleInternshipChange} style={inputStyle} /></div>
                <div><label style={labelStyle}>Duration</label><input name="duration" value={selectedInternship.duration} onChange={handleInternshipChange} placeholder="1 month" style={inputStyle} /></div>
              </div>

              <div style={twoColumnStyle}>
                <div><label style={labelStyle}>Programming Languages</label><input name="languages" value={selectedInternship.languages} onChange={handleInternshipChange} style={inputStyle} /></div>
                <div><label style={labelStyle}>Hiring Status</label><select name="status" value={selectedInternship.status} onChange={handleInternshipChange} style={inputStyle}><option value="Currently Hiring">Currently Hiring</option><option value="Closed">Closed</option></select></div>
              </div>

              <label style={labelStyle}>Skills</label>
              <input name="skills" value={selectedInternship.skills} onChange={handleInternshipChange} style={inputStyle} />

              <label style={labelStyle}>Favorite Portfolio Tags for Suggestions</label>
              <input name="favoriteTags" value={selectedInternship.favoriteTags} onChange={handleInternshipChange} placeholder="React, UI/UX, Marketing, Research" style={inputStyle} />

              <div style={buttonRowStyle}>
                <button type="button" onClick={saveInternshipChanges} style={saveButtonStyle}>Save Changes</button>
                <button type="button" onClick={toggleArchiveInternship} style={darkButtonStyle}>{selectedInternship.archived ? 'Unarchive' : 'Archive'}</button>
                <button type="button" onClick={deleteInternship} style={dangerButtonStyle}>Delete</button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={card}>
                <h2 style={sectionTitleStyle}>Applicants</h2>
                <p style={textStyle}>{applicantCount} applicant{applicantCount !== 1 ? 's' : ''} applied to this internship.</p>
                <button type="button" onClick={openApplicants} style={primaryButtonStyle}>View Applicants</button>
              </div>

              <div style={card}>
                <h2 style={sectionTitleStyle}>Posting Summary</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px' }}>
                  <InfoTile label="Deadline" value={selectedInternship.deadline || 'Not set'} />
                  <InfoTile label="Duration" value={selectedInternship.duration || 'Not set'} />
                  <InfoTile label="Skills" value={selectedInternship.skills || 'No skills added'} />
                  <InfoTile label="Suggestion Tags" value={selectedInternship.favoriteTags || 'No tags added'} />
                </div>
              </div>
            </div>
          </div>
        </>
      )
    }

    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={pageTitleStyle}>My Internships</h1>
          </div>
          <button type="button" onClick={addInternship} style={primarySmallButtonStyle}>+ Add Internship</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {internships.map(internship => {
            const applicantCount = applications.filter(application => application.internshipId === internship.id).length
            return (
              <div key={internship.id} style={{ ...card, borderLeft: `4px solid ${internship.archived ? '#9E9E9E' : colors.accent}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <h3 style={{ color: colors.primary, margin: 0, fontSize: '17px' }}>{internship.title}</h3>
                  <span style={{ ...statusBadgeStyle, backgroundColor: internship.archived ? '#F3F3F3' : '#EAF6EA', color: internship.archived ? '#6B5B4E' : '#2F6B3F' }}>
                    {internship.archived ? 'Archived' : internship.status}
                  </span>
                </div>

                <p style={{ color: colors.secondaryText, fontSize: '13px', margin: '0 0 12px' }}>
                  Deadline: {internship.deadline || 'Not set'} • {internship.duration || 'No duration'}
                </p>

                <p style={{ color: colors.text, fontSize: '14px', lineHeight: '1.5', minHeight: '42px', margin: '0 0 12px' }}>
                  {internship.details || 'No details added yet.'}
                </p>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  {(internship.languages || '').split(',').filter(Boolean).slice(0, 3).map((lang, index) => <span key={index} style={tag}>{lang.trim()}</span>)}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid ' + colors.border }}>
                  <span style={{ color: colors.secondaryText, fontSize: '13px' }}>{applicantCount} applicants</span>
                  <button type="button" onClick={() => openInternshipDetails(internship)} style={primarySmallButtonStyle}>View Details</button>
                </div>
              </div>
            )
          })}
        </div>
      </>
    )
  }

  const renderApplicationsSection = () => (
    <section style={cardStyle}>
      <ApplicantsTable applications={applications} internships={internships} updateApplicationStatus={updateApplicationStatus} showInternship />
    </section>
  )

  const renderFavoritesSection = () => {
    if (selectedProject) return renderProjectDetail(selectedProject, 'Back to Favorites', () => setSelectedProject(null))
    if (selectedPortfolio) return renderPortfolioDetail(selectedPortfolio, () => setSelectedPortfolio(null))

    return (
      <>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
          {[
            { label: 'Favorite Projects', value: favProjects.length, color: colors.accent },
            { label: 'Favorite Portfolios', value: favPortfolios.length, color: '#3F51B5' },
          ].map((stat, i) => (
            <div key={i} style={{ ...favoriteStatCard, borderLeft: `4px solid ${stat.color}` }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: colors.primary }}>{stat.value}</div>
              <div style={{ fontSize: '13px', color: colors.secondaryText }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {[
            ['projects', 'Projects'],
            ['portfolios', 'Portfolios'],
          ].map(([key, label]) => (
            <button key={key} onClick={() => setActiveFavoritesTab(key)} style={tabButton(activeFavoritesTab === key)}>{label} ({key === 'projects' ? favProjects.length : favPortfolios.length})</button>
          ))}
        </div>

        {activeFavoritesTab === 'projects' && (
          favProjects.length === 0 ? <EmptyState icon="♡" message="No favorite projects yet" sub="Go to Search to find and save projects you like" /> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {favProjects.map(project => (
                <div key={project.id} style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : colors.accent}` }}>
                  <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setSelectedProject(project)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>{project.title}</h3>
                      <span style={typeBadge(project.type)}>{project.type === 'bachelor' ? 'Bachelor' : 'Course'}</span>
                    </div>
                    <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>{project.course} · {project.studentName}</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>{project.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}</div>
                  </div>
                  <button onClick={() => toggleFavProject(project.id)} style={{ ...favBtn, backgroundColor: '#FFF3E0', color: '#E65100', marginLeft: '16px', flexShrink: 0 }}>♥ Remove</button>
                </div>
              ))}
            </div>
          )
        )}

        {activeFavoritesTab === 'portfolios' && (
          favPortfolios.length === 0 ? <EmptyState icon="♡" message="No favorite portfolios yet" sub="Go to Search to find and save portfolios you like" /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {favPortfolios.map(portfolio => (
                <div key={portfolio.id} style={{ ...card, cursor: 'pointer', position: 'relative' }}>
                  <div onClick={() => setSelectedPortfolio(portfolio)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                      <div style={{ ...avatarCircle(48), backgroundColor: avatarColors[portfolio.id % avatarColors.length], fontSize: '16px' }}>{getInitials(portfolio.studentName)}</div>
                      <div><h3 style={{ color: colors.primary, margin: '0 0 2px 0', fontSize: '14px' }}>{portfolio.studentName}</h3><p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>{portfolio.major}</p></div>
                    </div>
                    <div style={portfolioProjectCount}><span style={{ color: colors.secondaryText, fontSize: '13px' }}>Projects</span><span style={{ color: colors.accent, fontWeight: 'bold' }}>{portfolio.projectCount}</span></div>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {portfolio.skills.slice(0, 3).map((skill, i) => <span key={i} style={tag}>{skill}</span>)}
                      {portfolio.skills.length > 3 && <span style={{ color: colors.secondaryText, fontSize: '11px' }}>+{portfolio.skills.length - 3}</span>}
                    </div>
                  </div>
                  <button onClick={() => toggleFavPortfolio(portfolio.id)} style={{ ...favBtn, backgroundColor: '#FFF3E0', color: '#E65100', width: '100%' }}>♥ Remove from Favorites</button>
                </div>
              ))}
            </div>
          )
        )}
      </>
    )
  }

  const renderRecommendedSection = () => {
    if (selectedRecommendedProject) return renderProjectDetail(selectedRecommendedProject, 'Back to Recommended', () => setSelectedRecommendedProject(null))

    return (
      <>
        <div style={recommendationBanner}>
          <p style={{ color: colors.primary, fontSize: '14px', margin: 0 }}>
            <strong>Why these?</strong> These are highly-rated student projects that can help employers discover strong student talent.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {recommendedProjects.map((project, index) => (
            <div key={project.id} style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : colors.accent}` }}>
              <div style={rankBadge(index)}>#{index + 1}</div>
              <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setSelectedRecommendedProject(project)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>{project.title}</h3>
                  <span style={typeBadge(project.type)}>{project.type === 'bachelor' ? 'Bachelor' : 'Course'}</span>
                </div>
                <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>{project.course} · {project.instructor} · {project.studentName}</p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>{project.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}</div>
              </div>
              <div style={{ textAlign: 'right', marginLeft: '16px', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                <div style={{ color: '#F5A623', fontSize: '16px' }}>{renderStars(project.rating)}</div>
                <div style={{ color: colors.secondaryText, fontSize: '12px' }}>{project.rating}/5</div>
                <button onClick={() => toggleFavProject(project.id)} style={favBtnSmall(favoriteProjectIds.includes(project.id))}>{favoriteProjectIds.includes(project.id) ? '♥ Saved' : '♡ Save'}</button>
              </div>
            </div>
          ))}
        </div>
      </>
    )
  }

  const renderStatisticsSection = () => {
    const offeredByMonth = internships.reduce((acc, internship) => {
      const month = internship.createdAt?.slice(0, 7) || 'Unknown'
      acc[month] = (acc[month] || 0) + 1
      return acc
    }, {})

    const acceptedByInternship = internships.map(internship => ({
      internship,
      accepted: applications.filter(app => app.internshipId === internship.id && app.status === 'Accepted').length,
      total: applications.filter(app => app.internshipId === internship.id).length,
    }))

    const maxMonthly = Math.max(...Object.values(offeredByMonth), 1)
    const maxStudents = Math.max(...acceptedByInternship.map(item => item.accepted), 1)

    return (
      <>
        <div style={statsGridStyle}>
          <div style={statCardStyle}><h2 style={statNumberStyle}>{studentsInternedWithCompany}</h2><p style={statLabelStyle}>Students Interned With Us</p></div>
          <div style={statCardStyle}><h2 style={statNumberStyle}>{internships.length}</h2><p style={statLabelStyle}>Internships Offered</p></div>
          <div style={statCardStyle}><h2 style={statNumberStyle}>{activeInternships}</h2><p style={statLabelStyle}>Active Offers</p></div>
          <div style={statCardStyle}><h2 style={statNumberStyle}>{totalApplications}</h2><p style={statLabelStyle}>Total Applications</p></div>
        </div>

        <div style={cardStyle}>
          <div style={sectionHeaderStyle}>
            <div>
              <h2 style={sectionTitleStyle}>Internships Offered Over Time</h2>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {Object.entries(offeredByMonth).map(([month, count]) => (
              <div key={month}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: colors.text, fontSize: '14px', fontWeight: 'bold' }}>{month}</span>
                  <span style={{ color: colors.secondaryText, fontSize: '13px' }}>{count} internship{count !== 1 ? 's' : ''}</span>
                </div>
                <div style={statBarTrack}><div style={{ ...statBarFill, width: `${Math.round((count / maxMonthly) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...cardStyle, marginTop: '25px' }}>
          <div style={sectionHeaderStyle}>
            <div>
              <h2 style={sectionTitleStyle}>Students Interned With My Company</h2>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {acceptedByInternship.map(({ internship, accepted, total }) => (
              <div key={internship.id} style={{ backgroundColor: colors.background, borderRadius: '10px', padding: '15px 18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', gap: '10px' }}>
                  <div>
                    <p style={{ color: colors.primary, margin: 0, fontSize: '14px', fontWeight: 'bold' }}>{internship.title}</p>
                    <p style={{ color: colors.secondaryText, margin: '4px 0 0', fontSize: '12px' }}>{total} total applications</p>
                  </div>
                  <span style={{ color: '#2C7A4B', fontSize: '22px', fontWeight: 'bold' }}>{accepted}</span>
                </div>
                <div style={statBarTrack}><div style={{ ...statBarFill, width: `${Math.round((accepted / maxStudents) * 100)}%`, backgroundColor: '#2C7A4B' }} /></div>
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }

  const renderNotificationsSection = () => (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={markAllNotificationsRead}
            disabled={unreadNotificationsCount === 0}
            style={notificationBulkButtonStyle(unreadNotificationsCount === 0)}
          >
            Mark all as read
          </button>

          <button
            type="button"
            onClick={markAllNotificationsUnread}
            disabled={notifications.length === unreadNotificationsCount}
            style={notificationBulkButtonStyle(notifications.length === unreadNotificationsCount)}
          >
            Mark all as unread
          </button>

          <div style={toggleCard}>
            <span style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold' }}>Notifications</span>
            <div onClick={toggleNotifications} style={toggleTrack(notificationsEnabled)}>
              <div style={toggleKnob(notificationsEnabled)} />
            </div>
            <span style={{ color: notificationsEnabled ? colors.accent : colors.secondaryText, fontSize: '12px', fontWeight: 'bold', minWidth: '24px' }}>{notificationsEnabled ? 'ON' : 'OFF'}</span>
          </div>
        </div>
      </div>

      {!notificationsEnabled && (
        <div style={disabledBanner}>
          <div>
            <p style={{ color: '#E65100', fontWeight: 'bold', margin: '0 0 3px 0', fontSize: '14px' }}>Notifications are turned off</p>
            <p style={{ color: '#BF360C', margin: 0, fontSize: '13px' }}>You will not receive new notifications. Toggle the switch above to turn them back on.</p>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {[
          { key: 'all', label: 'All' },
          { key: 'unread', label: 'Unread' },
          { key: 'messages', label: 'Messages' },
        ].map(tab => <button key={tab.key} onClick={() => setNotificationFilter(tab.key)} style={pillTab(notificationFilter === tab.key)}>{tab.label}</button>)}
      </div>

      {filteredNotifications.length === 0 ? <EmptyState icon="✓" message="No notifications found" sub="You are all caught up!" /> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredNotifications.map(notif => {
            const typeInfo = getTypeLabel(notif.type)
            return (
              <div key={notif.id} onClick={() => openNotification(notif)} style={notificationRow(notif, notificationsEnabled)}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', flex: 1 }}>
                  <div style={{ paddingTop: '4px', flexShrink: 0 }}>{!notif.read && notificationsEnabled ? <div style={unreadDot} /> : <div style={{ width: '8px', height: '8px' }} />}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ color: colors.text, margin: '0 0 6px 0', fontSize: '14px', fontWeight: (!notificationsEnabled || notif.read) ? 'normal' : 'bold' }}>{notif.message}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ backgroundColor: typeInfo.bg, color: typeInfo.color, padding: '2px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>{typeInfo.label}</span>
                      <span style={{ color: colors.secondaryText, fontSize: '12px' }}>{notif.createdAt}</span>
                    </div>
                  </div>
                </div>
                {notificationsEnabled && <span style={{ color: colors.secondaryText, fontSize: '16px', flexShrink: 0 }}>›</span>}
              </div>
            )
          })}
        </div>
      )}
    </>
  )

  const renderMessagesSection = () => {
    const selectedThread = messageThreads.find(thread => thread.id === selectedChatId) || messageThreads[0]

    return (
      <div style={messagesLayout}>
        <div style={chatListPanel}>
          <h2 style={sectionTitleStyle}>Chats</h2>
          {messageThreads.map(thread => (
            <button key={thread.id} onClick={() => setSelectedChatId(thread.id)} style={selectedChatId === thread.id ? activeChatItem : chatItem}>
              <div style={{ ...avatarCircle(42), backgroundColor: colors.accent, fontSize: '13px' }}>{thread.avatar}</div>
              <div style={{ textAlign: 'left', minWidth: 0 }}>
                <p style={{ color: colors.primary, fontWeight: 'bold', margin: '0 0 3px', fontSize: '14px' }}>{thread.name}</p>
                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>{thread.role}</p>
              </div>
            </button>
          ))}
        </div>

        <div style={chatPanel}>
          <div style={chatHeader}>
            <div style={{ ...avatarCircle(44), backgroundColor: colors.accent, fontSize: '13px' }}>{selectedThread?.avatar}</div>
            <div>
              <h3 style={{ color: colors.primary, margin: 0, fontSize: '16px' }}>{selectedThread?.name}</h3>
              <p style={{ color: colors.secondaryText, margin: '2px 0 0', fontSize: '12px' }}>{selectedThread?.email}</p>
            </div>
          </div>

          <div style={messagesArea}>
            {selectedThread?.messages.map((message, index) => (
              <div key={index} style={{ display: 'flex', justifyContent: message.from === 'me' ? 'flex-end' : 'flex-start' }}>
                <div style={message.from === 'me' ? myBubble : theirBubble}>
                  <p style={{ margin: '0 0 5px', fontSize: '14px' }}>{message.text}</p>
                  <p style={{ margin: 0, fontSize: '11px', opacity: 0.75 }}>{message.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={messageInputRow}>
            <input value={messageDraft} onChange={(e) => setMessageDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') sendMessage() }} placeholder="Type a message..." style={messageInput} />
            <button onClick={sendMessage} style={primarySmallButtonStyle}>Send</button>
          </div>
        </div>
      </div>
    )
  }

  const renderSearchSection = () => {
    if (selectedProject) return renderProjectDetail(selectedProject, 'Back to Results', () => setSelectedProject(null))
    if (selectedPortfolio) return renderPortfolioDetail(selectedPortfolio, () => setSelectedPortfolio(null))
    if (selectedInstructorDetail) {
      const instructorProjects = allProjects.filter(project => project.instructor === selectedInstructorDetail.name)

      return (
        <>
          <button onClick={() => setSelectedInstructorDetail(null)} style={backBtn} {...backButtonEvents}>← Back to Results</button>

          <div style={{ ...detailCard, padding: 0, overflow: 'hidden', marginBottom: '18px' }}>
            <div style={{ height: '120px', background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)' }} />

            <div style={{ padding: '0 30px 28px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '18px', marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '18px', minWidth: 0 }}>
                  <div
                    style={{
                      ...avatarCircle(96),
                      backgroundColor: avatarColors[selectedInstructorDetail.id % avatarColors.length],
                      fontSize: '32px',
                      border: '4px solid ' + colors.card,
                      marginTop: '-48px',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
                    }}
                  >
                    {getInitials(selectedInstructorDetail.name)}
                  </div>

                  <div style={{ paddingTop: '18px', minWidth: 0 }}>
                    <h1 style={{ color: colors.primary, fontSize: '24px', margin: '0 0 4px 0', lineHeight: '1.2' }}>
                      {selectedInstructorDetail.name}
                    </h1>
                    <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '14px' }}>
                      Course Instructor
                    </p>
                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px', wordBreak: 'break-word' }}>
                      {selectedInstructorDetail.email} • German University in Cairo
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const chatId = 'instructor-' + selectedInstructorDetail.id
                    const existingThread = messageThreads.find(thread => thread.id === chatId)

                    if (!existingThread) {
                      setMessageThreads([
                        ...messageThreads,
                        {
                          id: chatId,
                          name: selectedInstructorDetail.name,
                          email: selectedInstructorDetail.email,
                          role: 'Course Instructor',
                          avatar: getInitials(selectedInstructorDetail.name),
                          messages: [],
                        },
                      ])
                    }

                    setSelectedChatId(chatId)
                    setSelectedSection('Messages')
                  }}
                  style={{ ...accentBtn, marginTop: '22px', flexShrink: 0 }}
                >
                  Send Message
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
                <InfoTile label="Email" value={selectedInstructorDetail.email} />
                <InfoTile label="Education" value={selectedInstructorDetail.education || 'Not added'} />
                <InfoTile label="Linked Courses" value={selectedInstructorDetail.courses.length} />
                <InfoTile label="Projects Listed" value={instructorProjects.length} />
              </div>
            </div>
          </div>

          <div style={{ ...detailCard, marginBottom: '16px' }}>
            <h3 style={{ color: colors.primary, margin: '0 0 12px 0', fontSize: '17px' }}>Biography</h3>
            <p style={{ color: colors.text, fontSize: '14px', lineHeight: '1.7', margin: 0 }}>
              {selectedInstructorDetail.bio || 'No biography added yet.'}
            </p>
          </div>

          <div style={{ ...detailCard, marginBottom: '16px' }}>
            <h3 style={{ color: colors.primary, margin: '0 0 14px 0', fontSize: '17px' }}>Linked Courses</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
              {selectedInstructorDetail.courses.map((course, i) => (
                <div key={i} style={{ backgroundColor: colors.background, border: '1px solid ' + colors.border, borderRadius: '10px', padding: '12px 14px' }}>
                  <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '14px' }}>{course}</p>
                  <p style={{ color: colors.secondaryText, margin: '4px 0 0 0', fontSize: '12px' }}>Linked course</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ ...detailCard, marginBottom: '16px' }}>
            <h3 style={{ color: colors.primary, margin: '0 0 14px 0', fontSize: '17px' }}>Research Interests</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {selectedInstructorDetail.researchInterests?.length > 0 ? (
                selectedInstructorDetail.researchInterests.map((interest, i) => <span key={i} style={tag}>{interest}</span>)
              ) : (
                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>No research interests added yet.</p>
              )}
            </div>
          </div>

          <div style={detailCard}>
            <h3 style={{ color: colors.primary, margin: '0 0 14px 0', fontSize: '17px' }}>Projects Under This Instructor</h3>
            {instructorProjects.length === 0 ? (
              <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>No listed projects for this instructor yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {instructorProjects.map(project => (
                  <div
                    key={project.id}
                    onClick={() => { setSelectedInstructorDetail(null); setSelectedProject(project) }}
                    style={{
                      backgroundColor: colors.background,
                      border: '1px solid ' + colors.border,
                      borderLeft: '4px solid ' + (project.type === 'bachelor' ? '#3F51B5' : colors.accent),
                      borderRadius: '10px',
                      padding: '14px',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
                      <div>
                        <h4 style={{ color: colors.primary, margin: '0 0 4px 0', fontSize: '15px' }}>{project.title}</h4>
                        <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>{project.course} • {project.studentName}</p>
                      </div>
                      <span style={{ color: colors.accent, fontWeight: 'bold', fontSize: '13px' }}>⭐ {project.rating}/5</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )
    }

    return (
      <>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {[
            ['projects', 'Projects'],
            ['portfolios', 'Portfolios'],
            ['instructors', 'Instructors'],
          ].map(([key, label]) => <button key={key} onClick={() => setActiveSearchTab(key)} style={tabButton(activeSearchTab === key)}>{label}</button>)}
        </div>

        {activeSearchTab === 'projects' && (
          <>
            <input type="text" placeholder="Search by project title... e.g. E-Commerce Website" value={projectQuery} onChange={e => setProjectQuery(e.target.value)} style={searchInput} />
            <div style={filterBar}>
              <FilterSelect label="COURSE" value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)} options={allCourses} defaultLabel="All Courses" />
              <FilterSelect label="INSTRUCTOR" value={selectedInstructor} onChange={e => setSelectedInstructor(e.target.value)} options={instructorNames} defaultLabel="All Instructors" />
              <div style={filterItem}><label style={filterLabel}>FROM</label><input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={filterSelect} /></div>
              <div style={filterItem}><label style={filterLabel}>TO</label><input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={filterSelect} /></div>
              <div style={filterItem}><label style={filterLabel}>SORT BY</label><select value={projectSort} onChange={e => setProjectSort(e.target.value)} style={filterSelect}><option value="date_desc">Newest First</option><option value="date_asc">Oldest First</option><option value="rating_desc">Highest Rated</option><option value="rating_asc">Lowest Rated</option></select></div>
              <button onClick={() => { setProjectQuery(''); setSelectedCourse(''); setSelectedInstructor(''); setDateFrom(''); setDateTo(''); setProjectSort('date_desc') }} style={clearBtn}>Clear</button>
            </div>
            <p style={resultCount}><strong style={{ color: colors.primary }}>{filteredProjects.length}</strong> project{filteredProjects.length !== 1 ? 's' : ''} found</p>
            {filteredProjects.length === 0 ? <EmptyState /> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredProjects.map(project => <ProjectSearchCard key={project.id} project={project} saved={favoriteProjectIds.includes(project.id)} onOpen={() => setSelectedProject(project)} onSave={(e) => { e.stopPropagation(); toggleFavProject(project.id) }} />)}
              </div>
            )}
          </>
        )}

        {activeSearchTab === 'portfolios' && (
          <>
            <input type="text" placeholder="Search by student name or email... e.g. Ahmed Ali" value={portfolioQuery} onChange={e => setPortfolioQuery(e.target.value)} style={searchInput} />
            <div style={filterBar}>
              <FilterSelect label="MAJOR" value={selectedMajor} onChange={e => setSelectedMajor(e.target.value)} options={allMajors} defaultLabel="All Majors" />
              <FilterSelect label="SKILL" value={selectedSkill} onChange={e => setSelectedSkill(e.target.value)} options={allSkills} defaultLabel="All Skills" />
              <div style={filterItem}><label style={filterLabel}>SORT BY</label><select value={portfolioSort} onChange={e => setPortfolioSort(e.target.value)} style={filterSelect}><option value="projects_desc">Most Projects</option><option value="projects_asc">Least Projects</option></select></div>
              <button onClick={() => { setPortfolioQuery(''); setSelectedMajor(''); setSelectedSkill(''); setPortfolioSort('projects_desc') }} style={clearBtn}>Clear</button>
            </div>
            <p style={resultCount}><strong style={{ color: colors.primary }}>{filteredPortfolios.length}</strong> portfolio{filteredPortfolios.length !== 1 ? 's' : ''} found</p>
            {filteredPortfolios.length === 0 ? <EmptyState /> : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
                {filteredPortfolios.map(portfolio => <PortfolioSearchCard key={portfolio.id} portfolio={portfolio} saved={favoritePortfolioIds.includes(portfolio.id)} onOpen={() => setSelectedPortfolio(portfolio)} onSave={(e) => { e.stopPropagation(); toggleFavPortfolio(portfolio.id) }} />)}
              </div>
            )}
          </>
        )}

        {activeSearchTab === 'instructors' && (
          <>
            <input type="text" placeholder="Search by instructor name or course name... e.g. Dr. Sara Mohamed or Software Engineering" value={instructorQuery} onChange={e => setInstructorQuery(e.target.value)} style={searchInput} />
            <div style={filterBar}>
              <FilterSelect label="FILTER BY COURSE" value={selectedCourseFilter} onChange={e => setSelectedCourseFilter(e.target.value)} options={allCourses} defaultLabel="All Courses" />
              <button onClick={() => { setInstructorQuery(''); setSelectedCourseFilter('') }} style={clearBtn}>Clear</button>
            </div>
            <p style={resultCount}><strong style={{ color: colors.primary }}>{filteredInstructors.length}</strong> instructor{filteredInstructors.length !== 1 ? 's' : ''} found</p>
            {filteredInstructors.length === 0 ? <EmptyState /> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredInstructors.map(instructor => (
                  <div key={instructor.id} onClick={() => setSelectedInstructorDetail(instructor)} style={{ ...card, display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}>
                    <div style={{ ...avatarCircle(52), backgroundColor: avatarColors[instructor.id % avatarColors.length], fontSize: '18px' }}>{getInitials(instructor.name)}</div>
                    <div style={{ flex: 1 }}><h3 style={{ color: colors.primary, margin: '0 0 4px 0', fontSize: '15px' }}>{instructor.name}</h3><p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>{instructor.email}</p><div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>{instructor.courses.map((course, i) => <span key={i} style={courseTag(course)}>{course}</span>)}</div></div>
                    <div style={{ color: colors.secondaryText, fontSize: '20px' }}>›</div>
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
    if (selectedSection === 'Home') return renderHomeSection()
    if (selectedSection === 'Company Profile') return renderCompanyProfileSection()
    if (selectedSection === 'My Internships') return renderMyInternshipsSection()
    if (selectedSection === 'Applications') return renderApplicationsSection()
    if (selectedSection === 'Favorites') return renderFavoritesSection()
    if (selectedSection === 'Recommended') return renderRecommendedSection()
    if (selectedSection === 'Statistics') return renderStatisticsSection()
    if (selectedSection === 'Notifications') return renderNotificationsSection()
    if (selectedSection === 'Messages') return renderMessagesSection()
    if (selectedSection === 'Search') return renderSearchSection()
    return renderHomeSection()
  }

  return (
    <div style={pageStyle}>
      {sidebarOpen && (
      <aside style={sidebarStyle}>
        <div style={sidebarLogoBlock}>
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

        <div style={profileBoxStyle}>
          <div style={sidebarAvatarWrapperStyle}>
            <div style={avatarStyle}>{profilePhoto ? <img src={profilePhoto} alt="Company profile" style={avatarImageStyle} /> : companyInitial}</div>
            <button type="button" onClick={() => setShowPhotoMenu(true)} style={sidebarEditPhotoButtonStyle} title="Edit profile picture">✎</button>
          </div>
          <div style={{ minWidth: 0 }}>
            <h3 style={profileNameStyle}>{companyName}</h3>
            <p style={profileRoleStyle}>Employer</p>
          </div>
        </div>

        <nav style={menuStyle}>
          {menuItems.map(item => (
            <button key={item} type="button" onClick={() => handleMenuClick(item)} style={selectedSection === item ? activeMenuItemStyle : menuItemStyle}>
              <span>{item}</span>
              {item === 'Notifications' && unreadNotificationsCount > 0 && <span style={sidebarBadge}>{unreadNotificationsCount}</span>}
              {item === 'Messages' && unreadMessagesCount > 0 && <span style={sidebarBadge}>{unreadMessagesCount}</span>}
            </button>
          ))}
        </nav>

        <div style={sidebarFooter}><button type="button" onClick={handleLogout} style={logoutButtonStyle}>Logout</button></div>
      </aside>
      )}

      <main style={{ ...(selectedSection === 'Home' ? homeMainStyle : mainStyle), marginLeft: sidebarOpen ? '250px' : '0px', transition: 'margin-left 0.3s ease' }}>
        {!sidebarOpen && (
          <div style={collapsedTopBarStyle}>
            <button type="button" onClick={() => setSidebarOpen(true)} style={collapsedMenuButtonStyle}>☰</button>
            <h2 style={collapsedLogoStyle}>GUCHub</h2>
          </div>
        )}
        {selectedSection !== 'Home' && (
          <div style={topBarStyle} />
        )}

        {selectedSection !== 'Home' && selectedSection !== 'My Internships' && (
          <div style={headerStyle}>
            <div>
              <h1 style={pageTitleStyle}>{selectedSection}</h1>
              {getPageSubtitle() && <p style={pageSubtitleStyle}>{getPageSubtitle()}</p>}
            </div>
          </div>
        )}

        {renderMainContent()}

        <input ref={fileInputRef} type="file" accept="image/*" onChange={choosePhoto} style={{ display: 'none' }} />

        {showPhotoMenu && (
          <div
            onClick={() => setShowPhotoMenu(false)}
            style={modalOverlayStyle}
          >
            <div
              onClick={e => e.stopPropagation()}
              style={photoMenuModalStyle}
            >
              <button
                type="button"
                onClick={() => setShowPhotoMenu(false)}
                style={photoModalCloseButtonStyle}
              >
                ×
              </button>

              <h2 style={photoModalTitleStyle}>Company Photo</h2>
              <p style={photoModalSubtitleStyle}>Update, view, or remove your company profile photo.</p>

              <div style={photoPreviewCircleStyle}>
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Company profile" style={photoPreviewImageStyle} />
                ) : (
                  <span>{companyInitial}</span>
                )}
              </div>

              <div style={photoActionGridStyle}>
                <button type="button" onClick={openCamera} style={photoActionButtonStyle}>
                  Take Photo
                </button>

                <button type="button" onClick={() => fileInputRef.current?.click()} style={photoActionButtonStyle}>
                  Upload Photo
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowPhotoViewer(true)
                    setShowPhotoMenu(false)
                  }}
                  disabled={!profilePhoto}
                  style={{
                    ...photoActionButtonStyle,
                    opacity: profilePhoto ? 1 : 0.45,
                    cursor: profilePhoto ? 'pointer' : 'not-allowed',
                  }}
                >
                  View Photo
                </button>

                <button
                  type="button"
                  onClick={removeProfilePhoto}
                  disabled={!profilePhoto}
                  style={{
                    ...photoRemoveButtonStyle,
                    opacity: profilePhoto ? 1 : 0.45,
                    cursor: profilePhoto ? 'pointer' : 'not-allowed',
                  }}
                >
                  Remove Photo
                </button>
              </div>
            </div>
          </div>
        )}

        {showPhotoViewer && (
          <div
            onClick={() => setShowPhotoViewer(false)}
            style={photoViewerOverlayStyle}
          >
            <div
              onClick={e => e.stopPropagation()}
              style={photoViewerModalStyle}
            >
              <button
                type="button"
                onClick={() => setShowPhotoViewer(false)}
                style={photoViewerCloseButtonStyle}
              >
                ✕
              </button>

              <h2 style={photoViewerTitleStyle}>Company Photo</h2>

              {profilePhoto ? (
                <img src={profilePhoto} alt="Company profile" style={photoViewerLargeImageStyle} />
              ) : (
                <p style={emptyPhotoTextStyle}>No photo uploaded yet</p>
              )}
            </div>
          </div>
        )}

        {showCamera && (
          <div style={photoViewerOverlayStyle}>
            <div style={cameraModalStyle}>
              <button
                type="button"
                onClick={stopCamera}
                style={photoViewerCloseButtonStyle}
              >
                ✕
              </button>

              <h2 style={photoViewerTitleStyle}>Take Company Photo</h2>

              {cameraError ? (
                <p style={errorMessageStyle}>{cameraError}</p>
              ) : (
                <video ref={videoRef} autoPlay playsInline style={cameraVideoStyle} />
              )}

              <canvas ref={canvasRef} style={{ display: 'none' }} />

              {!cameraError && (
                <button type="button" onClick={takePhoto} style={cameraCaptureButtonStyle}>
                  Capture Photo
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

function Field({ label, name, value, onChange, placeholder }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input name={name} value={value} onChange={onChange} placeholder={placeholder} style={inputStyle} />
    </div>
  )
}

function InfoTile({ label, value }) {
  return (
    <div style={infoBox}>
      <div style={infoLabel}>{label}</div>
      <div style={infoValue}>{value}</div>
    </div>
  )
}

function FilterSelect({ label, value, onChange, options, defaultLabel }) {
  return (
    <div style={filterItem}>
      <label style={filterLabel}>{label}</label>
      <select value={value} onChange={onChange} style={filterSelect}>
        <option value="">{defaultLabel}</option>
        {options.map((option, i) => <option key={i} value={option}>{option}</option>)}
      </select>
    </div>
  )
}

function EmptyState({ icon = '🔍', message = 'No results found', sub = 'Try adjusting your search or filters' }) {
  return (
    <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>{icon}</div>
      <h3 style={{ color: colors.primary, margin: '0 0 8px 0' }}>{message}</h3>
      <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px' }}>{sub}</p>
    </div>
  )
}

function ApplicantsTable({ applications, internships, updateApplicationStatus, showInternship = false }) {
  return (
    <div style={tableWrapperStyle}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={tableHeaderStyle}>Applicant</th>
            {showInternship && <th style={tableHeaderStyle}>Internship</th>}
            <th style={tableHeaderStyle}>Major</th>
            <th style={tableHeaderStyle}>Contributions</th>
            <th style={tableHeaderStyle}>Match</th>
            <th style={tableHeaderStyle}>Status</th>
            <th style={tableHeaderStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(application => {
            const internship = internships.find(item => item.id === application.internshipId)
            return (
              <tr key={application.id} style={tableRowStyle}>
                <td style={tableCellStyle}><strong>{application.applicantName}</strong><p style={dateTextStyle}>{application.portfolioTags.join(', ')}</p></td>
                {showInternship && <td style={tableCellStyle}>{internship?.title || 'Deleted Internship'}</td>}
                <td style={tableCellStyle}>{application.major}</td>
                <td style={tableCellStyle}>{application.contributions}</td>
                <td style={tableCellStyle}>{application.favoriteMatch}%</td>
                <td style={tableCellStyle}><span style={statusBadge(application.status)}>{application.status}</span></td>
                <td style={tableCellStyle}>
                  <select value={application.status} onChange={(e) => updateApplicationStatus(application.id, e.target.value)} style={selectStyle}>
                    <option value="Nominated">Nominated</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {applications.length === 0 && <p style={textStyle}>No applicants have applied yet.</p>}
    </div>
  )
}

function ProjectSearchCard({ project, saved, onOpen, onSave }) {
  return (
    <div onClick={onOpen} style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : colors.accent}` }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>{project.title}</h3>
          <span style={typeBadge(project.type)}>{project.type === 'bachelor' ? 'Bachelor' : 'Course'}</span>
        </div>
        <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>{project.course} · {project.instructor} · {project.studentName}</p>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>{project.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', marginLeft: '16px', flexShrink: 0 }}>
        <div style={{ color: '#F5A623' }}>{renderStars(project.rating)}</div>
        <div style={{ color: colors.secondaryText, fontSize: '12px' }}>{project.rating}/5</div>
        <div style={{ color: colors.secondaryText, fontSize: '12px' }}>{project.createdAt}</div>
        <button onClick={onSave} style={favBtnSmall(saved)}>{saved ? '♥ Saved' : '♡ Save'}</button>
      </div>
    </div>
  )
}

function PortfolioSearchCard({ portfolio, saved, onOpen, onSave }) {
  return (
    <div style={{ ...card, cursor: 'pointer', position: 'relative' }}>
      <div onClick={onOpen}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <div style={{ ...avatarCircle(48), backgroundColor: avatarColors[portfolio.id % avatarColors.length], fontSize: '16px' }}>{getInitials(portfolio.studentName)}</div>
          <div><h3 style={{ color: colors.primary, margin: '0 0 2px 0', fontSize: '14px' }}>{portfolio.studentName}</h3><p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>{portfolio.major}</p></div>
        </div>
        <div style={portfolioProjectCount}><span style={{ color: colors.secondaryText, fontSize: '13px' }}>Projects</span><span style={{ color: colors.accent, fontWeight: 'bold' }}>{portfolio.projectCount}</span></div>
        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {portfolio.skills.slice(0, 3).map((skill, i) => <span key={i} style={tag}>{skill}</span>)}
          {portfolio.skills.length > 3 && <span style={{ color: colors.secondaryText, fontSize: '11px' }}>+{portfolio.skills.length - 3}</span>}
        </div>
      </div>
      <button onClick={onSave} style={{ ...favBtnSmall(saved), width: '100%' }}>{saved ? '♥ Saved to Favorites' : '♡ Save to Favorites'}</button>
    </div>
  )
}


const detailGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.7fr) minmax(280px, 0.8fr)',
  gap: '22px',
  alignItems: 'start',
}

const suggestedApplicantCard = {
  backgroundColor: colors.background,
  border: '1px solid ' + colors.border,
  borderRadius: '12px',
  padding: '14px',
  transition: 'transform 0.15s, box-shadow 0.15s',
}

const applicantReviewCard = {
  backgroundColor: colors.card,
  border: '1px solid ' + colors.border,
  borderRadius: '12px',
  padding: '16px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '16px',
  flexWrap: 'wrap',
  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
}

/* Styles */

const homeMainStyle = {
  flex: 1,
  padding: '0 28px 28px',
  overflowX: 'hidden',
  boxSizing: 'border-box',
}

const homeHeroStyle = {
  background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
  padding: '40px 50px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '20px',
  borderRadius: '0 0 14px 14px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
}

const homeHeroAvatarStyle = {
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
  flexShrink: 0,
}

const homeHeroPrimaryButtonStyle = {
  backgroundColor: colors.accent,
  color: 'white',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
}

const homeHeroSecondaryButtonStyle = {
  backgroundColor: 'transparent',
  color: 'white',
  border: '1px solid rgba(255,255,255,0.4)',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
}

const homeWarningBannerStyle = {
  backgroundColor: '#FFF3E0',
  border: '1px solid #FFE0B2',
  borderRadius: '10px',
  padding: '14px 20px',
  marginBottom: '15px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '15px',
}

const homeWarningButtonStyle = {
  backgroundColor: '#E65100',
  color: 'white',
  border: 'none',
  padding: '7px 14px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
}

const homeMessageBannerStyle = {
  backgroundColor: '#E3F2FD',
  border: '1px solid #BBDEFB',
  borderRadius: '10px',
  padding: '14px 20px',
  marginBottom: '20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '15px',
}

const homeMessageButtonStyle = {
  backgroundColor: '#1565C0',
  color: 'white',
  border: 'none',
  padding: '7px 14px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
}

const homeStatsRowStyle = {
  display: 'flex',
  gap: '15px',
  marginBottom: '25px',
  flexWrap: 'wrap',
}

const homeStatCardStyle = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px 25px',
  flex: 1,
  minWidth: '160px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  cursor: 'pointer',
  transition: 'transform 0.15s',
}

const homeMainGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '20px',
  marginBottom: '25px',
}

const homePanelStyle = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '25px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const homePanelHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px',
  gap: '15px',
}

const homePanelTitleStyle = {
  color: colors.primary,
  fontSize: '16px',
  margin: 0,
}

const homeApplicationCardStyle = {
  backgroundColor: colors.background,
  borderRadius: '10px',
  padding: '14px 16px',
  cursor: 'pointer',
  borderLeft: '3px solid ' + colors.accent,
  transition: 'opacity 0.15s',
}

const homeNotificationCardStyle = {
  display: 'flex',
  gap: '12px',
  alignItems: 'flex-start',
  borderRadius: '8px',
  padding: '12px 14px',
  cursor: 'pointer',
  transition: 'opacity 0.15s',
}

const homeUnreadBadgeStyle = {
  backgroundColor: colors.primary,
  color: 'white',
  borderRadius: '12px',
  padding: '1px 8px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const homeQuickActionsPanelStyle = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '25px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const homeQuickActionButtonStyle = {
  backgroundColor: colors.background,
  color: colors.text,
  border: '1px solid ' + colors.border,
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  transition: 'all 0.15s',
}

const homeSmallAccentButtonStyle = {
  backgroundColor: colors.accent,
  color: 'white',
  border: 'none',
  padding: '8px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
}

const pageStyle = { minHeight: '100vh', display: 'flex', backgroundColor: '#F8F4EE' }
const sidebarStyle = { width: '250px', background: 'linear-gradient(180deg, #2C1810 0%, #1E120D 100%)', padding: '0 20px', color: '#FFFFFF', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', position: 'fixed', left: 0, top: 0, bottom: 0, height: '100vh', minHeight: '100vh', zIndex: 100, overflow: 'hidden' }
const sidebarLogoBlock = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 0 20px 5px', borderBottom: '1px solid rgba(255,255,255,0.08)' }
const logoStyle = { color: '#C17F3E', fontSize: '34px', fontWeight: 'bold', margin: 0 }

const sidebarCloseButtonStyle = { backgroundColor: 'transparent', border: 'none', color: 'rgba(255,255,255,0.65)', cursor: 'pointer', fontSize: '18px', padding: '4px 8px', borderRadius: '6px' }
const collapsedTopBarStyle = { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px', backgroundColor: colors.primary, padding: '12px 20px', borderRadius: '10px' }
const collapsedMenuButtonStyle = { backgroundColor: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px', padding: 0 }
const collapsedLogoStyle = { color: colors.accent, margin: 0, fontSize: '18px', fontWeight: 'bold' }

const profileBoxStyle = { display: 'flex', alignItems: 'center', gap: '14px', padding: '18px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '14px' }
const sidebarAvatarWrapperStyle = { position: 'relative', width: '54px', height: '54px', flexShrink: 0 }
const sidebarEditPhotoButtonStyle = { position: 'absolute', right: '-3px', bottom: '-3px', width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #FFFFFF', backgroundColor: '#FFFFFF', color: '#4B3A2F', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0, boxShadow: '0 2px 6px rgba(0,0,0,0.22)' }
const avatarStyle = { width: '54px', height: '54px', borderRadius: '50%', backgroundColor: '#C17F3E', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', overflow: 'hidden' }
const avatarImageStyle = { width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }
const profileNameStyle = { margin: 0, fontSize: '17px', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }
const profileRoleStyle = { margin: '2px 0 0', fontSize: '13px', color: '#D9C7B8' }
const menuStyle = { display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', paddingRight: '2px', paddingBottom: '12px' }
const menuItemStyle = { border: 'none', backgroundColor: 'transparent', color: '#F3E9DF', padding: '12px 14px', borderRadius: '10px', textAlign: 'left', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'inherit' }
const activeMenuItemStyle = { ...menuItemStyle, backgroundColor: 'rgba(255,255,255,0.12)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.14)' }
const sidebarFooter = { borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '12px', paddingBottom: '14px', flexShrink: 0 }
const logoutButtonStyle = { ...menuItemStyle, width: '100%', justifyContent: 'flex-start' }
const sidebarBadge = { backgroundColor: '#C17F3E', color: 'white', borderRadius: '12px', padding: '2px 8px', fontSize: '12px', fontWeight: 'bold' }
const mainStyle = { flex: 1, padding: '24px 28px', overflowX: 'hidden', boxSizing: 'border-box' }
const topBarStyle = { height: '18px', backgroundColor: '#4B4B4B', borderRadius: '6px', marginBottom: '22px' }
const headerStyle = { display: 'flex', justifyContent: 'space-between', gap: '20px', alignItems: 'center', marginBottom: '24px' }
const pageTitleStyle = { fontSize: '32px', color: '#4B3A2F', margin: 0 }
const pageSubtitleStyle = { color: '#8A7B6F', fontSize: '15px', marginTop: '6px' }
const statsGridStyle = { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '18px', marginBottom: '24px' }
const statCardStyle = { backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '22px', borderLeft: '4px solid #C17F3E', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }
const statNumberStyle = { margin: 0, fontSize: '34px', color: '#4B3A2F' }
const statLabelStyle = { marginTop: '6px', color: '#8A7B6F', fontSize: '14px' }
const homeGridStyle = { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'start' }
const sideColumnStyle = { display: 'flex', flexDirection: 'column', gap: '20px' }
const cardStyle = { backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '22px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }
const sectionHeaderStyle = { display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'center', marginBottom: '18px' }
const sectionTitleStyle = { color: '#4B3A2F', fontSize: '20px', margin: 0 }
const smallTitleStyle = { color: '#4B3A2F', fontSize: '18px', marginTop: '18px', marginBottom: '10px' }
const sectionSubtitleStyle = { color: '#8A7B6F', fontSize: '14px', marginTop: '6px', marginBottom: 0 }
const sectionLinkButton = { backgroundColor: 'transparent', color: '#C17F3E', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }
const notificationListStyle = { display: 'flex', flexDirection: 'column', gap: '14px' }
const notificationTitleStyle = { margin: 0, color: '#4B3A2F', fontSize: '16px' }
const notificationMessageStyle = { color: '#6B5B4E', fontSize: '14px', marginTop: '8px', marginBottom: '6px' }
const dateTextStyle = { color: '#9E8F83', fontSize: '12px', margin: 0 }
const tagStyle = { display: 'inline-block', alignSelf: 'flex-start', padding: '6px 10px', borderRadius: '999px', backgroundColor: '#F5EFE7', color: '#C17F3E', fontSize: '12px', fontWeight: 'bold' }
const progressTrackStyle = { height: '10px', backgroundColor: '#EFE4D8', borderRadius: '999px', overflow: 'hidden', marginBottom: '16px' }
const progressFillStyle = { height: '100%', backgroundColor: '#C17F3E', borderRadius: '999px' }
const textStyle = { color: '#6B5B4E', lineHeight: '1.5', fontSize: '14px' }
const primaryButtonStyle = { width: '100%', border: 'none', backgroundColor: '#C17F3E', color: '#FFFFFF', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '12px' }
const quickActionButton = { border: '1px solid #D7C8B8', backgroundColor: '#F8F4EE', color: '#4B3A2F', padding: '11px 14px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', textAlign: 'left' }
const smallButtonStyle = { border: '1px solid #D7C8B8', backgroundColor: '#FFFFFF', color: '#4B3A2F', padding: '9px 12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }
const notificationBulkButtonStyle = (disabled) => ({
  ...smallButtonStyle,
  opacity: disabled ? 0.45 : 1,
  cursor: disabled ? 'not-allowed' : 'pointer',
  color: disabled ? colors.secondaryText : colors.primary,
  backgroundColor: disabled ? '#F8F4EE' : '#FFFFFF',
})
const primarySmallButtonStyle = { border: 'none', backgroundColor: '#C17F3E', color: '#FFFFFF', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }
const saveButtonStyle = { border: 'none', backgroundColor: '#7AA874', color: '#FFFFFF', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }
const cancelButtonStyle = { border: '1px solid #D7C8B8', backgroundColor: '#FFFFFF', color: '#4B3A2F', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }
const darkButtonStyle = { border: 'none', backgroundColor: '#4B4B4B', color: '#FFFFFF', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }
const dangerButtonStyle = { border: 'none', backgroundColor: '#C0392B', color: '#FFFFFF', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }
const outlineActionButton = { backgroundColor: 'transparent', color: colors.primary, border: '1px solid ' + colors.primary, padding: '8px 18px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', fontFamily: 'inherit' }
const dangerOutlineButton = { backgroundColor: 'transparent', color: '#C0392B', border: '1px solid #C0392B', padding: '8px 18px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', fontFamily: 'inherit' }
const tableWrapperStyle = { overflowX: 'auto' }
const tableStyle = { width: '100%', borderCollapse: 'collapse', fontSize: '14px' }
const tableHeaderStyle = { textAlign: 'left', padding: '12px', backgroundColor: '#F8F4EE', color: '#4B3A2F', borderBottom: '1px solid #E0D5C5' }
const tableRowStyle = { borderBottom: '1px solid #F1E7DC' }
const tableCellStyle = { padding: '12px', color: '#6B5B4E', verticalAlign: 'middle' }
const statusBadgeStyle = { display: 'inline-block', padding: '6px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 'bold' }
const statusBadge = (status) => ({ ...statusBadgeStyle, backgroundColor: status === 'Accepted' ? '#EAF6EA' : status === 'Rejected' ? '#FDECEC' : '#E3F2FD', color: status === 'Accepted' ? '#2F6B3F' : status === 'Rejected' ? '#C0392B' : '#1565C0' })
const selectStyle = { padding: '9px 12px', borderRadius: '8px', border: '1px solid #D7C8B8', backgroundColor: '#FFFFFF', color: '#4B3A2F', fontWeight: 'bold', outline: 'none' }
const labelStyle = { display: 'block', color: '#4B3A2F', marginTop: '14px', marginBottom: '6px', fontSize: '13px', fontWeight: 'bold' }
const inputStyle = { width: '100%', padding: '11px 12px', borderRadius: '8px', border: '1px solid #E0D5C5', backgroundColor: '#F8F4EE', color: '#4B3A2F', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }
const textareaStyle = { ...inputStyle, minHeight: '110px', resize: 'vertical' }
const profileTextarea = { ...inputStyle, minHeight: '100px', resize: 'vertical', lineHeight: '1.6' }
const buttonRowStyle = { display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginTop: '18px' }
const successMessageStyle = { backgroundColor: '#EAF6EA', color: '#2F6B3F', padding: '10px 12px', borderRadius: '8px', fontSize: '14px', marginTop: '0', marginBottom: '14px' }
const errorMessageStyle = { backgroundColor: '#FDECEC', color: '#C0392B', padding: '10px 12px', borderRadius: '8px', fontSize: '14px', marginTop: '14px' }
const mapPreviewStyle = { marginTop: '14px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #E0D5C5' }
const mapIframeStyle = { width: '100%', height: '260px', border: 'none' }
const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }
const photoMenuModalStyle = { backgroundColor: colors.card, borderRadius: '18px', width: '420px', padding: '28px', boxShadow: '0 20px 50px rgba(0,0,0,0.25)', border: '1px solid ' + colors.border, textAlign: 'center', position: 'relative' }
const photoModalCloseButtonStyle = { position: 'absolute', top: '14px', right: '16px', border: 'none', backgroundColor: 'transparent', color: colors.secondaryText, fontSize: '24px', cursor: 'pointer', lineHeight: 1 }
const photoModalTitleStyle = { color: colors.primary, margin: '0 0 6px 0', fontSize: '22px' }
const photoModalSubtitleStyle = { color: colors.secondaryText, margin: '0 0 24px 0', fontSize: '14px' }
const photoPreviewCircleStyle = { width: '150px', height: '150px', borderRadius: '50%', margin: '0 auto 26px auto', overflow: 'hidden', border: '4px solid ' + colors.accent, backgroundColor: colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '46px', fontWeight: 'bold' }
const photoPreviewImageStyle = { width: '100%', height: '100%', objectFit: 'cover' }
const photoActionGridStyle = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }
const photoActionButtonStyle = { backgroundColor: '#F5F0E8', color: colors.primary, border: '1px solid ' + colors.border, padding: '12px 16px', borderRadius: '10px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', fontFamily: 'inherit', textAlign: 'center', boxSizing: 'border-box' }
const photoRemoveButtonStyle = { backgroundColor: '#FFF0F0', color: '#C62828', border: '1px solid #F2C5C5', padding: '12px 16px', borderRadius: '10px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', fontFamily: 'inherit' }
const photoViewerOverlayStyle = { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }
const photoViewerModalStyle = { backgroundColor: 'white', borderRadius: '14px', padding: '24px', width: '360px', textAlign: 'center', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.25)' }
const photoViewerCloseButtonStyle = { position: 'absolute', top: '10px', right: '12px', border: 'none', backgroundColor: 'transparent', fontSize: '22px', cursor: 'pointer', color: colors.secondaryText, lineHeight: 1 }
const photoViewerTitleStyle = { color: colors.primary, marginBottom: '18px', fontSize: '18px' }
const photoViewerLargeImageStyle = { width: '220px', height: '220px', borderRadius: '50%', objectFit: 'cover', border: '3px solid ' + colors.accent }
const emptyPhotoTextStyle = { color: colors.secondaryText, margin: '30px 0' }
const cameraModalStyle = { backgroundColor: 'white', borderRadius: '14px', padding: '24px', width: '480px', textAlign: 'center', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.25)' }
const cameraVideoStyle = { width: '100%', maxHeight: '300px', borderRadius: '12px', backgroundColor: 'black', objectFit: 'cover', marginBottom: '18px' }
const cameraCaptureButtonStyle = { border: 'none', backgroundColor: colors.accent, color: 'white', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }
const internshipsHeaderStyle = { display: 'flex', justifyContent: 'flex-end', marginBottom: '18px' }
const internshipsGridStyle = { display: 'grid', gridTemplateColumns: '380px 1fr', gap: '24px', alignItems: 'start' }
const internshipRightColumnStyle = { display: 'flex', flexDirection: 'column', gap: '20px' }
const internshipListStyle = { display: 'flex', flexDirection: 'column', gap: '12px' }
const internshipItemStyle = { border: '1px solid #E0D5C5', borderRadius: '12px', padding: '14px', cursor: 'pointer', backgroundColor: '#FFFDF9' }
const internshipItemTitleStyle = { color: '#4B3A2F', fontSize: '17px', margin: 0 }
const twoColumnStyle = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }
const applicantListStyle = { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }
const applicantCardStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderRadius: '10px', backgroundColor: '#F8F4EE', color: '#4B3A2F' }
const applicationMiniCard = { display: 'flex', justifyContent: 'space-between', gap: '18px', backgroundColor: '#F8F4EE', border: '1px solid #F1E7DC', borderRadius: '12px', padding: '16px' }
const profileCover = { height: '130px', borderRadius: '12px 12px 0 0', background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)' }
const profileInfoCard = { backgroundColor: colors.card, borderRadius: '12px', padding: '25px 30px', marginBottom: '16px', border: '1px solid ' + colors.border, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }
const profileSectionTitle = { color: colors.primary, margin: '0 0 12px 0', fontSize: '16px', fontWeight: 'bold' }
const profileTag = { backgroundColor: colors.background, color: colors.primary, padding: '5px 14px', borderRadius: '20px', fontSize: '13px', border: '1px solid ' + colors.border, fontWeight: '500' }
const profilePhotoEditButton = { position: 'absolute', right: '-2px', bottom: '2px', width: '28px', height: '28px', borderRadius: '50%', backgroundColor: colors.card, color: colors.primary, border: '1px solid ' + colors.border, cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', zIndex: 12 }
const avatarCircle = (size) => ({ width: `${size}px`, height: `${size}px`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', flexShrink: 0 })
const infoBox = { backgroundColor: colors.background, borderRadius: '8px', padding: '12px' }
const infoLabel = { color: colors.secondaryText, fontSize: '11px', marginBottom: '4px' }
const infoValue = { color: colors.primary, fontWeight: 'bold', fontSize: '13px' }
const favoriteStatCard = { backgroundColor: colors.card, borderRadius: '12px', padding: '16px 24px', flex: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }
const tabButton = (active) => ({ padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', backgroundColor: active ? colors.primary : colors.card, color: active ? 'white' : colors.secondaryText, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' })
const card = { backgroundColor: colors.card, borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', transition: 'box-shadow 0.2s, transform 0.2s' }
const detailCard = { backgroundColor: colors.card, borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }
const tag = { backgroundColor: colors.background, color: colors.accent, padding: '3px 8px', borderRadius: '20px', fontSize: '11px', border: `1px solid ${colors.border}`, fontWeight: 'bold' }
const backBtn = { backgroundColor: colors.card, color: colors.primary, border: '1px solid ' + colors.border, padding: '9px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', marginBottom: '20px', display: 'inline-block', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', transition: 'all 0.2s ease' }
const favBtn = { padding: '8px 14px', borderRadius: '8px', border: `1px solid ${colors.border}`, cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }
const darkBtn = { backgroundColor: colors.primary, color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'inline-block', border: 'none', cursor: 'pointer' }
const accentBtn = { backgroundColor: colors.accent, color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'inline-block', border: 'none', cursor: 'pointer' }
const blueBtn = { backgroundColor: '#3F51B5', color: 'white', padding: '10px 18px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }
const linkedInBtn = { backgroundColor: '#0077B5', color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'inline-block', border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }
const messageBtn = { backgroundColor: colors.accent, color: 'white', padding: '10px 18px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }
const typeBadge = (type) => ({ backgroundColor: type === 'bachelor' ? '#E8F0FE' : '#E8F5E9', color: type === 'bachelor' ? '#3F51B5' : '#2C7A4B', padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' })
const favBtnStyle = (saved) => ({ padding: '8px 14px', borderRadius: '8px', border: '1px solid #E0D5C5', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', backgroundColor: saved ? '#FFF3E0' : '#F5F0E8', color: saved ? '#E65100' : '#6B5B4E' })
const favBtnSmall = (saved) => ({ padding: '6px 12px', borderRadius: '8px', border: '1px solid #E0D5C5', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold', backgroundColor: saved ? '#FFF3E0' : '#F5F0E8', color: saved ? '#E65100' : '#6B5B4E' })
const searchInput = { width: '100%', padding: '14px 18px', borderRadius: '10px', border: '1px solid #E0D5C5', backgroundColor: colors.card, fontSize: '15px', color: '#1A1A1A', outline: 'none', boxSizing: 'border-box', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '16px' }
const filterBar = { backgroundColor: colors.card, borderRadius: '12px', padding: '18px', marginBottom: '18px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'flex-end' }
const filterItem = { flex: '1', minWidth: '130px' }
const filterLabel = { display: 'block', color: '#6B5B4E', fontSize: '11px', marginBottom: '5px', fontWeight: 'bold' }
const filterSelect = { width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #E0D5C5', backgroundColor: '#F5F0E8', color: '#1A1A1A', fontSize: '13px', cursor: 'pointer', boxSizing: 'border-box' }
const clearBtn = { backgroundColor: 'transparent', border: '1px solid #E0D5C5', color: '#6B5B4E', padding: '9px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }
const resultCount = { color: '#6B5B4E', fontSize: '13px', marginBottom: '14px' }
const portfolioProjectCount = { backgroundColor: colors.background, borderRadius: '8px', padding: '8px 12px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }
const courseTag = (course) => ({ backgroundColor: course === 'Bachelor Project' ? '#E8F0FE' : colors.background, color: course === 'Bachelor Project' ? '#3F51B5' : colors.accent, padding: '2px 8px', borderRadius: '20px', fontSize: '11px', border: `1px solid ${course === 'Bachelor Project' ? '#C5CAE9' : colors.border}`, fontWeight: 'bold' })
const recommendationBanner = { backgroundColor: '#FFF8F0', border: `1px solid ${colors.border}`, borderLeft: `4px solid ${colors.accent}`, borderRadius: '10px', padding: '14px 18px', marginBottom: '24px' }
const rankBadge = (index) => ({ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: index === 0 ? '#F5A623' : index === 1 ? '#9E9E9E' : index === 2 ? '#CD7F32' : colors.background, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: index < 3 ? 'white' : colors.secondaryText, fontSize: '14px', flexShrink: 0, marginRight: '16px' })
const statBarTrack = { backgroundColor: colors.background, borderRadius: '20px', height: '12px', overflow: 'hidden' }
const statBarFill = { height: '100%', backgroundColor: colors.accent, borderRadius: '20px', transition: 'width 0.5s' }
const unreadHeaderBadge = { backgroundColor: colors.primary, color: 'white', borderRadius: '12px', padding: '2px 10px', fontSize: '14px', marginLeft: '10px', fontWeight: 'normal' }
const toggleCard = { display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: colors.card, padding: '8px 16px', borderRadius: '8px', border: '1px solid ' + colors.border }
const toggleTrack = (enabled) => ({ width: '44px', height: '24px', borderRadius: '12px', backgroundColor: enabled ? colors.accent : '#D0C8BF', cursor: 'pointer', position: 'relative', transition: 'background-color 0.25s', flexShrink: 0 })
const toggleKnob = (enabled) => ({ position: 'absolute', top: '3px', left: enabled ? '23px' : '3px', width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'white', transition: 'left 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' })
const disabledBanner = { backgroundColor: '#FFF3E0', border: '1px solid #FFE0B2', borderRadius: '10px', padding: '16px 20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }
const pillTab = (active) => ({ padding: '7px 16px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: active ? 'bold' : 'normal', backgroundColor: active ? colors.primary : colors.card, color: active ? 'white' : colors.secondaryText })
const notificationRow = (notif, enabled) => ({ backgroundColor: !enabled ? colors.card : notif.read ? colors.card : '#FDFAF5', borderRadius: '10px', padding: '16px 20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', borderLeft: !enabled ? '3px solid ' + colors.border : notif.read ? '3px solid transparent' : '3px solid ' + colors.accent, cursor: enabled ? 'pointer' : 'default', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px', opacity: enabled ? 1 : 0.5, transition: 'background-color 0.15s' })
const unreadDot = { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: colors.accent }
const messagesLayout = { display: 'grid', gridTemplateColumns: '310px 1fr', gap: '18px', minHeight: '620px' }
const chatListPanel = { backgroundColor: colors.card, borderRadius: '14px', padding: '18px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }
const chatItem = { width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '10px', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', marginBottom: '8px', fontFamily: 'inherit' }
const activeChatItem = { ...chatItem, backgroundColor: colors.background, borderLeft: '4px solid ' + colors.accent }
const chatPanel = { backgroundColor: colors.card, borderRadius: '14px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }
const chatHeader = { padding: '18px 22px', borderBottom: '1px solid ' + colors.border, display: 'flex', alignItems: 'center', gap: '12px' }
const messagesArea = { flex: 1, padding: '22px', display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: colors.background }
const myBubble = { maxWidth: '62%', backgroundColor: colors.accent, color: 'white', borderRadius: '14px 14px 4px 14px', padding: '11px 14px' }
const theirBubble = { maxWidth: '62%', backgroundColor: colors.card, color: colors.text, borderRadius: '14px 14px 14px 4px', padding: '11px 14px', border: '1px solid ' + colors.border }
const messageInputRow = { padding: '16px', borderTop: '1px solid ' + colors.border, display: 'flex', gap: '10px' }
const messageInput = { flex: 1, padding: '12px 14px', borderRadius: '8px', border: '1px solid ' + colors.border, outline: 'none', fontSize: '14px' }

export default EmployerDashboard

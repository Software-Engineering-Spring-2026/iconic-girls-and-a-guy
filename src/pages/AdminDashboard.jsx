import { useState } from 'react'
import { useAuth } from '../AuthContext'

function AdminDashboard() {
  const { users, currentUser, createAdminAccount } = useAuth()

  const [selectedSection, setSelectedSection] = useState('Home')
  const [adminSearchQuery, setAdminSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [moderationFilter, setModerationFilter] = useState('all')
  const [notificationFilter, setNotificationFilter] = useState('all')
  const [instructorRequestFilter, setInstructorRequestFilter] = useState('all')
  const [selectedEmployer, setSelectedEmployer] = useState(null)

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
      title: 'New flagged project',
      message: 'AI Chatbot was flagged and needs admin review.',
      type: 'Project Moderation',
      date: '2026-04-28',
      unread: true,
      targetSection: 'Project Moderation',
    },
    {
      id: 2,
      title: 'New student appeal',
      message: 'Omar Samir submitted an appeal for a flagged project.',
      type: 'Appeal',
      date: '2026-04-28',
      unread: true,
      targetSection: 'Project Moderation',
    },
    {
      id: 3,
      title: 'New employer application',
      message: 'Microsoft applied to use the platform.',
      type: 'Employer Applications',
      date: '2026-04-28',
      unread: true,
      targetSection: 'Employer Applications',
    },
    {
      id: 4,
      title: 'Course has no instructor',
      message: 'One or more courses are currently unassigned.',
      type: 'Course',
      date: '2026-04-26',
      unread: false,
      targetSection: 'Courses',
    },
    {
      id: 5,
      title: 'Instructor request submitted',
      message: 'Sara Mohamed requested to link to Software Engineering.',
      type: 'Instructor Requests',
      date: '2026-04-29',
      unread: true,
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
    return JSON.parse(localStorage.getItem('admin_notifications')) || defaultNotifications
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
    currentUser?.email === 'admin@guc.edu.eg'

  const students = users.filter(user => user.role === 'student')
  const instructors = users.filter(user => user.role === 'instructor')
  const employers = users.filter(user => user.role === 'employer')
  const admins = users.filter(user => user.role === 'admin')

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

  const filteredUsers = users.filter(user => {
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

  const filteredNotifications = notifications.filter(notification => {
    if (notificationFilter === 'all') return true
    if (notificationFilter === 'unread') return notification.unread
    if (notificationFilter === 'read') return !notification.unread
    return notification.type === notificationFilter
  })

  const activeUsersCount = users.filter(user => getUserStatus(user) === 'Active').length
  const deactivatedUsersCount = users.filter(user => getUserStatus(user) === 'Deactivated').length
  const pendingEmployerApplications = employerApplications.filter(app => app.status === 'Pending').length
  const pendingInstructorRequests = instructorRequests.filter(request => request.status === 'Pending').length
  const activeProjectsCount = flaggedProjects.filter(project => project.projectStatus === 'Active').length
  const deactivatedProjectsCount = flaggedProjects.filter(project => project.projectStatus === 'Deactivated').length
  const unreadNotificationsCount = notifications.filter(notification => notification.unread).length

  const totalProjectsCount = flaggedProjects.length
const totalCoursesCount = courses.length

const adminSearchText = adminSearchQuery.toLowerCase().trim()

const adminSearchResults = [
  ...users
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
    { title: 'Total Users', value: users.length },
    { title: 'Employers', value: employers.length },
    { title: 'Students', value: students.length },
    { title: 'Course Instructors', value: instructors.length },
    { title: 'Total Projects', value: totalProjectsCount },
    { title: 'Total Courses', value: totalCoursesCount },
  ]

  const getPageSubtitle = () => {
    if (selectedSection === 'Home') {
      return 'View platform usage statistics and manage admin workflows.'
    }

    if (selectedSection === 'Users') {
      return 'View platform users and activate or deactivate accounts.'
    }

    if (selectedSection === 'Employer Applications') {
      return 'Review companies applying to use the platform and manage uploaded documents.'
    }

    if (selectedSection === 'Courses') {
      return 'Add courses, edit course details, and assign instructors.'
    }

    if (selectedSection === 'Instructor Requests') {
      return 'Accept, reject, or change course link and unlink requests from instructors.'
    }

    if (selectedSection === 'Project Moderation') {
      return 'View flagged projects, view student appeals, and activate or deactivate projects.'
    }

    if (selectedSection === 'Search') {
      return 'Search across projects, portfolios, and instructors on the platform.'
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

    if (!adminForm.username.trim()) {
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

    const result = createAdminAccount({
      username: adminForm.username.trim(),
      password: adminForm.password,
    })

    if (!result.success) {
      setAdminError(result.message)
      return
    }

    setAdminMessage(result.message)

    setAdminForm({
      username: '',
      password: '',
      confirmPassword: '',
    })
  }

  const updateEmployerApplicationStatus = (applicationId, newStatus) => {
    const updatedApplications = employerApplications.map(application =>
      application.id === applicationId
        ? { ...application, status: newStatus }
        : application
    )

    saveEmployerApplications(updatedApplications)
    setEmployerMessage(`Employer application ${newStatus.toLowerCase()} successfully`)

    if (selectedEmployer?.id === applicationId) {
      setSelectedEmployer({ ...selectedEmployer, status: newStatus })
    }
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
    const confirmed = window.confirm('Are you sure you want to delete this course?')
    if (!confirmed) return

    const updatedCourses = courses.filter(course => course.id !== courseId)
    saveCourses(updatedCourses)
    setCourseMessage('Course deleted successfully')

    if (editingCourseId === courseId) resetCourseForm()
  }

  const handleInstructorRequestDecision = (requestId, decision) => {
    const selectedRequest = instructorRequests.find(request => request.id === requestId)

    if (!selectedRequest) return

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
        return {
          ...course,
          instructorEmail: selectedRequest.instructorEmail,
        }
      }

      if (decision === 'Accepted' && selectedRequest.requestType === 'Unlink') {
        return {
          ...course,
          instructorEmail: '',
        }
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
        return {
          ...course,
          instructorEmail: selectedRequest.instructorEmail,
        }
      }

      return course
    })

    saveCourses(updatedCourses)

    if (decision === 'Accepted') {
      setInstructorRequestMessage(
        selectedRequest.requestType === 'Link'
          ? 'Link request accepted and instructor assigned to course'
          : 'Unlink request accepted and instructor removed from course'
      )
    } else if (decision === 'Rejected') {
      setInstructorRequestMessage('Instructor request rejected successfully')
    } else {
      setInstructorRequestMessage('Instructor request moved back to pending')
    }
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

  const deleteNotification = (notificationId) => {
    const confirmed = window.confirm('Are you sure you want to delete this notification?')
    if (!confirmed) return

    const updatedNotifications = notifications.filter(notification => notification.id !== notificationId)
    saveNotifications(updatedNotifications)
    setNotificationMessage('Notification deleted successfully')
  }

  return (
    <div style={pageStyle}>
      <div style={sidebarStyle}>
        <h1 style={logoStyle}>GUCHub</h1>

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
            'Users',
            'Employer Applications',
            'Courses',
            'Instructor Requests',
            'Project Moderation',
            'Search',
            'Notifications',
            'Settings',
          ].map(item => (
            <div
              key={item}
              onClick={() => setSelectedSection(item)}
              style={selectedSection === item ? menuItemActiveStyle : menuItemStyle}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div style={mainStyle}>
        <div style={topBarStyle}></div>

        <div style={headerStyle}>
          <div>
            <h1 style={titleStyle}>
              {selectedSection === 'Home' ? 'Admin Dashboard' : selectedSection}
            </h1>

            <p style={subtitleStyle}>
              {getPageSubtitle()}
            </p>
          </div>
        </div>

        {selectedSection === 'Home' && (
          <>
            <div style={statsGridStyle}>
              {stats.map(stat => (
                <div key={stat.title} style={statCardStyle}>
                  <div style={statValueStyle}>{stat.value}</div>
                  <div style={statTitleStyle}>{stat.title}</div>
                </div>
              ))}
            </div>

            <div style={contentGridStyle}>
              <div style={cardStyle}>
                <h2 style={sectionTitleStyle}>Platform Usage Overview</h2>

                <div style={activityItemStyle}>
                  <span style={dotStyle}></span>
                  <p style={activityTextStyle}>
                    The platform currently has {users.length} total registered users.
                  </p>
                </div>

                <div style={activityItemStyle}>
                  <span style={dotStyle}></span>
                  <p style={activityTextStyle}>
                    There are {employers.length} employers, {students.length} students, and {instructors.length} course instructors.
                  </p>
                </div>

                <div style={activityItemStyle}>
                  <span style={dotStyle}></span>
                  <p style={activityTextStyle}>
                    The system currently tracks {totalProjectsCount} projects and {totalCoursesCount} courses.
                  </p>
                </div>
              </div>

              <div style={cardStyle}>
                <h2 style={sectionTitleStyle}>Quick Actions</h2>

                <button style={primaryButtonStyle} onClick={() => setSelectedSection('Employer Applications')}>
                  Review Employers
                </button>

                <button style={secondaryButtonStyle} onClick={() => setSelectedSection('Instructor Requests')}>
                  Review Instructor Requests
                </button>

                <button style={secondaryButtonStyle} onClick={() => setSelectedSection('Courses')}>
                  Manage Courses
                </button>

                <button style={secondaryButtonStyle} onClick={() => setSelectedSection('Project Moderation')}>
                  Review Flagged Projects
                </button>
              </div>
            </div>
          </>
        )}

        {selectedSection === 'Users' && (
          <div style={cardStyle}>
            <div style={usersHeaderStyle}>
              <p style={sectionSubtitleStyle}>
                Filter users by role and update their account access status.
              </p>

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                style={filterSelectStyle}
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="instructor">Instructors</option>
                <option value="employer">Employers</option>
                <option value="admin">Admins</option>
              </select>
            </div>

            <div style={userStatsRowStyle}>
              <div style={miniStatCardStyle}>
                <strong>{users.length}</strong>
                <span>Total Users</span>
              </div>

              <div style={miniStatCardStyle}>
                <strong>{activeUsersCount}</strong>
                <span>Active</span>
              </div>

              <div style={miniStatCardStyle}>
                <strong>{deactivatedUsersCount}</strong>
                <span>Deactivated</span>
              </div>
            </div>

            <div style={tableWrapperStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={tableHeaderStyle}>Name / Company</th>
                    <th style={tableHeaderStyle}>Email</th>
                    <th style={tableHeaderStyle}>Role</th>
                    <th style={tableHeaderStyle}>Status</th>
                    <th style={tableHeaderStyle}>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map(user => {
                    const status = getUserStatus(user)

                    return (
                      <tr key={user.email} style={tableRowStyle}>
                        <td style={tableCellStyle}>
                          <strong>{getUserDisplayName(user)}</strong>
                        </td>

                        <td style={tableCellStyle}>{user.email}</td>

                        <td style={tableCellStyle}>
                          <span style={roleBadgeStyle}>{user.role}</span>
                        </td>

                        <td style={tableCellStyle}>
                          <span
                            style={{
                              ...statusBadgeStyle,
                              backgroundColor: status === 'Active' ? '#EAF6EA' : '#FDECEC',
                              color: status === 'Active' ? '#2F6B3F' : '#C0392B',
                            }}
                          >
                            {status}
                          </span>
                        </td>

                        <td style={tableCellStyle}>
                          <select
                            value={status}
                            onChange={(e) => updateUserStatus(user.email, e.target.value)}
                            style={{
                              ...statusSelectStyle,
                              borderColor: status === 'Active' ? '#7AA874' : '#C0392B',
                              color: status === 'Active' ? '#2F6B3F' : '#C0392B',
                            }}
                          >
                            <option value="Active">Activate account</option>
                            <option value="Deactivated">Deactivate account</option>
                          </select>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {filteredUsers.length === 0 && (
              <p style={emptyTextStyle}>No users match this filter.</p>
            )}
          </div>
        )}

        {selectedSection === 'Employer Applications' && (
          <div style={applicationsGridStyle}>
            <div style={cardStyle}>
              <p style={sectionSubtitleStyle}>
                Select a company to view details, uploaded documents, and approval status.
              </p>

              {employerMessage && <p style={successMessageStyle}>{employerMessage}</p>}

              <div style={userStatsRowStyle}>
                <div style={miniStatCardStyle}>
                  <strong>{employerApplications.length}</strong>
                  <span>Total Applications</span>
                </div>

                <div style={miniStatCardStyle}>
                  <strong>{pendingEmployerApplications}</strong>
                  <span>Pending</span>
                </div>

                <div style={miniStatCardStyle}>
                  <strong>{employerApplications.filter(app => app.status === 'Accepted').length}</strong>
                  <span>Accepted</span>
                </div>
              </div>

              <div style={tableWrapperStyle}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={tableHeaderStyle}>Company</th>
                      <th style={tableHeaderStyle}>Email</th>
                      <th style={tableHeaderStyle}>Industry</th>
                      <th style={tableHeaderStyle}>Status</th>
                      <th style={tableHeaderStyle}>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {employerApplications.map(application => (
                      <tr key={application.id} style={tableRowStyle}>
                        <td style={tableCellStyle}>
                          <strong>{application.companyName}</strong>
                          <p style={dateTextStyle}>Applied on {application.appliedDate}</p>
                        </td>

                        <td style={tableCellStyle}>{application.contactEmail}</td>

                        <td style={tableCellStyle}>{application.industry}</td>

                        <td style={tableCellStyle}>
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
                        </td>

                        <td style={tableCellStyle}>
                          <button
                            type="button"
                            onClick={() => setSelectedEmployer(application)}
                            style={smallActionButtonStyle}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={cardStyle}>
              {!selectedEmployer ? (
                <p style={emptyTextStyle}>
                  Select an employer application to view company details and documents.
                </p>
              ) : (
                <>
                  <h2 style={sectionTitleStyle}>{selectedEmployer.companyName}</h2>
                  <p style={sectionSubtitleStyle}>{selectedEmployer.description}</p>

                  <div style={detailBlockStyle}>
                    <p><strong>Email:</strong> {selectedEmployer.contactEmail}</p>
                    <p><strong>Industry:</strong> {selectedEmployer.industry}</p>
                    <p><strong>Company Size:</strong> {selectedEmployer.companySize}</p>
                    <p><strong>Website:</strong> {selectedEmployer.website}</p>
                    <p><strong>Address:</strong> {selectedEmployer.address}</p>
                  </div>

                  <h3 style={smallTitleStyle}>Uploaded Documents</h3>

                  {selectedEmployer.documents.map(document => (
                    <div key={document.id} style={documentRowStyle}>
                      <span>{document.name}</span>

                      <div style={documentActionsStyle}>
                        <button
                          type="button"
                          onClick={() => viewDocument(document)}
                          style={smallActionButtonStyle}
                        >
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => downloadDocument(document)}
                          style={smallActionButtonStyle}
                        >
                          Download
                        </button>
                      </div>
                    </div>
                  ))}

                  <div style={formActionsStyle}>
                    <button
                      type="button"
                      onClick={() => updateEmployerApplicationStatus(selectedEmployer.id, 'Accepted')}
                      style={saveButtonStyle}
                    >
                      Accept
                    </button>

                    <button
                      type="button"
                      onClick={() => updateEmployerApplicationStatus(selectedEmployer.id, 'Rejected')}
                      style={dangerButtonStyle}
                    >
                      Reject
                    </button>
                  </div>
                </>
              )}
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
              <p style={sectionSubtitleStyle}>
                View, edit, delete, and assign instructors to courses.
              </p>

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
            <div style={usersHeaderStyle}>
              <p style={sectionSubtitleStyle}>
                Review course link and unlink requests submitted by instructors.
              </p>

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
                        <select
                          value={request.status}
                          onChange={(e) => handleInstructorRequestDecision(request.id, e.target.value)}
                          style={{
                            ...statusSelectStyle,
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
            <div style={usersHeaderStyle}>
              <p style={sectionSubtitleStyle}>
                Review flagged projects and update project visibility status.
              </p>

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

        {selectedSection === 'Search' && (
  <div style={cardStyle}>
    <h2 style={sectionTitleStyle}>Search</h2>

    <p style={sectionSubtitleStyle}>
      Search users, courses, and flagged projects on the admin platform.
    </p>

    <input
      type="text"
      placeholder="Search users, courses, projects..."
      value={adminSearchQuery}
      onChange={(e) => setAdminSearchQuery(e.target.value)}
      style={inputStyle}
    />

    {adminSearchQuery.trim() === '' && (
      <p style={emptyTextStyle}>
        Start typing to search. Example: CSEN, Sara, student, project, active.
      </p>
    )}

    {adminSearchQuery.trim() !== '' && (
      <>
        <p style={sectionSubtitleStyle}>
          <strong>{adminSearchResults.length}</strong> result
          {adminSearchResults.length !== 1 ? 's' : ''} found
        </p>

        {adminSearchResults.length === 0 ? (
          <p style={emptyTextStyle}>No results found.</p>
        ) : (
          <div style={searchResultsListStyle}>
            {adminSearchResults.map(result => (
              <div
                key={`${result.type}-${result.id}`}
                style={searchResultCardStyle}
                onClick={result.action}
              >
                <div>
                  <span style={searchResultTypeStyle}>{result.type}</span>
                  <h3 style={searchResultTitleStyle}>{result.title}</h3>
                  <p style={searchResultSubtitleStyle}>{result.subtitle}</p>
                </div>

                <span style={searchResultArrowStyle}>›</span>
              </div>
            ))}
          </div>
        )}
      </>
    )}
  </div>
)}

        {selectedSection === 'Notifications' && (
          <div style={cardStyle}>
            <div style={usersHeaderStyle}>
              <p style={sectionSubtitleStyle}>
                Click a notification card to open its related section.
              </p>

              <div style={notificationControlsStyle}>
                <select
                  value={notificationFilter}
                  onChange={(e) => setNotificationFilter(e.target.value)}
                  style={filterSelectStyle}
                >
                  <option value="all">All Notifications</option>
                  <option value="unread">Unread</option>
                  <option value="read">Read</option>
                  <option value="Project Moderation">Project Moderation</option>
                  <option value="Employer Applications">Employer Applications</option>
                  <option value="Instructor Requests">Instructor Requests</option>
                  <option value="Appeal">Appeals</option>
                  <option value="User Account">User Accounts</option>
                  <option value="Course">Courses</option>
                </select>

                <button type="button" onClick={markAllNotificationsRead} style={smallActionButtonStyle}>
                  Mark all as read
                </button>
              </div>
            </div>

            <div style={userStatsRowStyle}>
              <div style={miniStatCardStyle}>
                <strong>{notifications.length}</strong>
                <span>Total Notifications</span>
              </div>

              <div style={miniStatCardStyle}>
                <strong>{unreadNotificationsCount}</strong>
                <span>Unread</span>
              </div>

              <div style={miniStatCardStyle}>
                <strong>{notifications.length - unreadNotificationsCount}</strong>
                <span>Read</span>
              </div>
            </div>

            {notificationMessage && <p style={successMessageStyle}>{notificationMessage}</p>}

            <div style={notificationsListStyle}>
              {filteredNotifications.map(notification => (
                <div
                  key={notification.id}
                  onClick={() => openNotificationTarget(notification)}
                  style={{
                    ...notificationCardStyle,
                    borderLeft: notification.unread ? '4px solid #C17F3E' : '4px solid transparent',
                    cursor: 'pointer',
                  }}
                >
                  <div style={notificationTopRowStyle}>
                    <div>
                      <h3 style={notificationTitleStyle}>{notification.title}</h3>
                      <p style={notificationMessageTextStyle}>{notification.message}</p>
                      <p style={dateTextStyle}>{notification.date}</p>
                    </div>

                    <div style={notificationRightStyle}>
                      <span
                        style={{
                          ...statusBadgeStyle,
                          backgroundColor: notification.unread ? '#F5EFE7' : '#EAF6EA',
                          color: notification.unread ? '#C17F3E' : '#2F6B3F',
                        }}
                      >
                        {notification.unread ? 'Unread' : 'Read'}
                      </span>

                      <span style={roleBadgeStyle}>{notification.type}</span>
                    </div>
                  </div>

                  <div style={notificationActionsStyle}>
                    {notification.unread ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          markNotificationRead(notification.id)
                        }}
                        style={smallActionButtonStyle}
                      >
                        Mark as read
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          markNotificationUnread(notification.id)
                        }}
                        style={smallActionButtonStyle}
                      >
                        Mark as unread
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteNotification(notification.id)
                      }}
                      style={smallDangerButtonStyle}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredNotifications.length === 0 && (
              <p style={emptyTextStyle}>No notifications match this filter.</p>
            )}
          </div>
        )}

        {selectedSection === 'Settings' && (
          <div style={applicationsGridStyle}>
            {isOriginalAdmin ? (
              <div style={cardStyle}>
                <h2 style={sectionTitleStyle}>Create Admin Account</h2>

                <p style={sectionSubtitleStyle}>
                  Only the original administrator can create additional admin accounts.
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

                <div style={formActionsStyle}>
                  <button
                    type="button"
                    onClick={handleCreateAdmin}
                    style={saveButtonStyle}
                  >
                    Create Admin
                  </button>
                </div>
              </div>
            ) : (
              <div style={cardStyle}>
                <h2 style={sectionTitleStyle}>Admin Access</h2>

                <p style={emptyTextStyle}>
                  You are logged in as an administrator, but only the original administrator can create new admin accounts.
                </p>
              </div>
            )}

            <div style={cardStyle}>
              <h2 style={sectionTitleStyle}>Admin Accounts</h2>

              <p style={sectionSubtitleStyle}>
                View existing administrator accounts.
              </p>

              <div style={tableWrapperStyle}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={tableHeaderStyle}>Username</th>
                      <th style={tableHeaderStyle}>Name</th>
                      <th style={tableHeaderStyle}>Email</th>
                      <th style={tableHeaderStyle}>Type</th>
                    </tr>
                  </thead>

                  <tbody>
                    {admins.map(admin => {
                      const isAdminOriginal =
                        admin.isOriginalAdmin === true ||
                        admin.email === 'admin@guc.edu.eg'

                      return (
                        <tr key={admin.id || admin.email} style={tableRowStyle}>
                          <td style={tableCellStyle}>
                            <strong>{admin.username || 'admin'}</strong>
                          </td>

                          <td style={tableCellStyle}>
                            {`${admin.firstName || ''} ${admin.lastName || ''}`.trim() || 'Admin'}
                          </td>

                          <td style={tableCellStyle}>
                            {admin.email}
                          </td>

                          <td style={tableCellStyle}>
                            <span
                              style={{
                                ...statusBadgeStyle,
                                backgroundColor: isAdminOriginal ? '#F5EFE7' : '#EAF6EA',
                                color: isAdminOriginal ? '#C17F3E' : '#2F6B3F',
                              }}
                            >
                              {isAdminOriginal ? 'Original Admin' : 'Admin'}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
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
  background: 'linear-gradient(180deg, #2C1810 0%, #1E120D 100%)',
  color: '#FFFFFF',
  padding: '24px 20px',
}

const logoStyle = {
  color: '#C17F3E',
  fontSize: '42px',
  fontWeight: 'bold',
  marginBottom: '30px',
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
}

const menuItemStyle = {
  padding: '12px 14px',
  borderRadius: '10px',
  cursor: 'pointer',
  color: '#F3E9DF',
  fontSize: '15px',
}

const menuItemActiveStyle = {
  padding: '12px 14px',
  borderRadius: '10px',
  cursor: 'pointer',
  backgroundColor: 'rgba(255,255,255,0.08)',
  color: '#FFFFFF',
  fontSize: '15px',
  fontWeight: 'bold',
}

const mainStyle = {
  flex: 1,
  padding: '24px 28px',
}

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
export default AdminDashboard
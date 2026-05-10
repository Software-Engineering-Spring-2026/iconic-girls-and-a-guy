import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

const defaultUsers = [
  {
    id: 1,
    email: 'ahmed@student.guc.edu.eg',
    password: '123456',
    role: 'student',
    firstName: 'Ahmed',
    lastName: 'Ali',
    otp: '123456',
    major: '',
    skills: [],
    linkedIn: '',
    bio: '',
    profilePicture: null,
  },
  {
    id: 2,
    email: 'sara@student.guc.edu.eg',
    password: '123456',
    role: 'student',
    firstName: 'Sara',
    lastName: 'Mohamed',
    otp: '123456',
    major: 'Computer Science',
    skills: ['React', 'Node.js'],
    linkedIn: '',
    bio: '',
    profilePicture: null,
  },
  {
    id: 3,
    email: 'omar@student.guc.edu.eg',
    password: '123456',
    role: 'student',
    firstName: 'Omar',
    lastName: 'Hassan',
    otp: '123456',
    major: 'Media Engineering',
    skills: ['Python', 'Django'],
    linkedIn: '',
    bio: '',
    profilePicture: null,
  },
  {
    id: 4,
    email: 'nour@student.guc.edu.eg',
    password: '123456',
    role: 'student',
    firstName: 'Nour',
    lastName: 'Khaled',
    otp: '123456',
    major: 'Computer Science',
    skills: ['Java', 'Spring Boot'],
    linkedIn: '',
    bio: '',
    profilePicture: null,
  },
  {
    id: 5,
    email: 'dr.sara@guc.edu.eg',
    password: '123456',
    role: 'instructor',
    firstName: 'Sara',
    lastName: 'Sherif',
    otp: '123456',
    linkedCourses: ['Internet Applications', 'Software Engineering', 'Bachelor Project'],
    bio: 'Professor of Software Engineering',
    researchInterests: 'AI, Software Architecture',
    education: 'PhD Computer Science, Cairo University',
  },
  {
    id: 6,
    email: 'dr.ahmed@guc.edu.eg',
    password: '123456',
    role: 'instructor',
    firstName: 'Ahmed',
    lastName: 'Mostafa',
    otp: '123456',
    linkedCourses: ['Database Applications', 'Networks'],
    bio: 'Professor of Database Systems',
    researchInterests: 'Databases, Cloud Computing',
    education: 'PhD Computer Science, AUC',
  },
  {
    id: 7,
    email: 'admin@guc.edu.eg',
    username: 'admin',
    password: '123456',
    role: 'admin',
    firstName: 'Admin',
    lastName: 'GUC',
    isOriginalAdmin: true,
    otp: '123456',
  },
  {
    id: 8,
    email: 'hr@microsoft.com',
    password: '123456',
    role: 'employer',
    companyName: 'Microsoft',
    otp: '123456',
    approved: true,
  },
  {
    id: 9,
    email: 'hr@google.com',
    password: '123456',
    role: 'employer',
    companyName: 'Google',
    otp: '123456',
    approved: true,
  },
]

const defaultNotifications = [
  {
  id: 1,
  userId: 1,
  type: 'flag',
  message: 'Your project "Hospital Management System" has been flagged by an administrator.',
  projectId: 2,
  projectTitle: 'Hospital Management System',
  flagReason: 'This project contains plagiarized content from another student submission.',
  read: false,
  createdAt: '2024-02-25',
},
{
  id: 14,
  userId: 1,
  type: 'flag',
  message: 'Your appeal for "Hospital Management System" has been received and is under review.',
  projectId: 2,
  projectTitle: 'Hospital Management System',
  read: false,
  createdAt: '2024-02-26',
},
  {
    id: 2,
    userId: 1,
    type: 'invitation',
    message: 'Sara Mohamed invited you to collaborate on "Social Media Dashboard"',
    projectId: 4,
    projectTitle: 'Social Media Dashboard',
    invitedBy: 'Sara Mohamed',
    read: false,
    createdAt: '2024-04-06',
  },
  {
    id: 3,
    userId: 1,
    type: 'invitation',
    message: 'Omar Hassan invited you to collaborate on "Network Monitoring Tool"',
    projectId: 5,
    projectTitle: 'Network Monitoring Tool',
    invitedBy: 'Omar Hassan',
    read: false,
    createdAt: '2024-05-02',
  },
  {
    id: 4,
    userId: 1,
    type: 'feedback',
    message: 'Dr. Sara Sherif commented on task "Design UI" in E-Commerce Website',
    projectId: 1,
    projectTitle: 'E-Commerce Website',
    read: false,
    createdAt: '2024-01-08',
  },
  {
    id: 5,
    userId: 1,
    type: 'feedback',
    message: 'Dr. Sara Sherif commented on task "Testing" in E-Commerce Website',
    projectId: 1,
    projectTitle: 'E-Commerce Website',
    read: false,
    createdAt: '2024-01-15',
  },
  {
    id: 6,
    userId: 1,
    type: 'feedback',
    message: 'Dr. Sara Sherif left general feedback on your E-Commerce Website project',
    projectId: 1,
    projectTitle: 'E-Commerce Website',
    read: true,
    createdAt: '2024-01-18',
  },
  {
    id: 7,
    userId: 1,
    type: 'feedback',
    message: 'Dr. Sara Sherif commented on task "NLP Model Training" in AI Chatbot',
    projectId: 3,
    projectTitle: 'AI Chatbot for Customer Service',
    read: true,
    createdAt: '2024-03-18',
  },
  {
    id: 8,
    userId: 1,
    type: 'feedback',
    message: 'Dr. Sara Sherif commented on task "Frontend Interface" in AI Chatbot',
    projectId: 3,
    projectTitle: 'AI Chatbot for Customer Service',
    read: true,
    createdAt: '2024-03-26',
  },
  {
    id: 9,
    userId: 1,
    type: 'rating',
    message: 'Dr. Sara Sherif rated your project "E-Commerce Website" 4.5/5',
    projectId: 1,
    projectTitle: 'E-Commerce Website',
    read: true,
    createdAt: '2024-01-20',
  },
  {
    id: 10,
    userId: 1,
    type: 'rating',
    message: 'Dr. Sara Sherif rated your project "AI Chatbot for Customer Service" 5/5',
    projectId: 3,
    projectTitle: 'AI Chatbot for Customer Service',
    read: true,
    createdAt: '2024-03-30',
  },
  {
    id: 11,
    userId: 1,
    type: 'message',
    message: 'You have a new message from Microsoft HR regarding an internship opportunity',
    read: true,
    createdAt: '2024-03-13',
  },
  {
    id: 12,
    userId: 1,
    type: 'internship',
    message: 'Your application for Microsoft Frontend Developer Intern has been accepted!',
    read: true,
    createdAt: '2024-03-12',
  },
  {
    id: 13,
    userId: 1,
    type: 'internship',
    message: 'Your application for Google Software Engineer Intern is under review',
    read: false,
    createdAt: '2024-04-01',
  },
  {
    id: 15,
    userId: 1,
    type: 'message',
    message: 'You have 2 unread messages from Ahmed Ali.',
    read: false,
    createdAt: '2026-05-10',
  },
  {
    id: 16,
    userId: 1,
    type: 'message',
    message: 'You have 1 unread message from Omar Hassan.',
    read: false,
    createdAt: '2026-05-10',
  },

  {
  id: 17,
  userId: 3,
  type: 'message',
  message: 'You have 2 unread messages from Ahmed Ali.',
  read: false,
  createdAt: '2026-05-10',
},
{
  id: 18,
  userId: 3,
  type: 'message',
  message: 'You have 1 unread message from Omar Hassan.',
  read: false,
  createdAt: '2026-05-10',
},

]

const defaultInvitations = [
  {
    id: 1,
    userId: 1,
    projectId: 4,
    projectTitle: 'Social Media Dashboard',
    invitedBy: 'Sara Mohamed',
    invitedByEmail: 'sara@student.guc.edu.eg',
    status: 'pending',
    createdAt: '2024-04-06',
  },
  {
    id: 2,
    userId: 1,
    projectId: 5,
    projectTitle: 'Network Monitoring Tool',
    invitedBy: 'Omar Hassan',
    invitedByEmail: 'omar@student.guc.edu.eg',
    status: 'pending',
    createdAt: '2024-05-02',
  },
]

function getStoredUsers() {
  const stored = localStorage.getItem('guchub_users')
  return stored ? JSON.parse(stored) : defaultUsers
}

function getStoredCurrentUser() {
  const stored = localStorage.getItem('guchub_current_user')
  return stored ? JSON.parse(stored) : null
}

function getStoredNotifications() {
  const stored = localStorage.getItem('guchub_notifications')
  return stored ? JSON.parse(stored) : defaultNotifications
}

function getStoredInvitations() {
  const stored = localStorage.getItem('guchub_invitations')
  return stored ? JSON.parse(stored) : defaultInvitations
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(getStoredUsers)
  const [currentUser, setCurrentUser] = useState(getStoredCurrentUser)
  const [notifications, setNotifications] = useState(getStoredNotifications)
  const [invitations, setInvitations] = useState(getStoredInvitations)

  const login = (identifier, password) => {
    const user = users.find(u =>
      (u.email === identifier || u.username === identifier) &&
      u.password === password
    )

    if (user) {
      setCurrentUser(user)
      localStorage.setItem('guchub_current_user', JSON.stringify(user))
      return user
    }

    return null
  }

  const register = (newUser) => {
    const exists = users.find(u => u.email === newUser.email)

    if (exists) return false
    const updated = [...users, {
      ...newUser,
      id: users.length + 1,
      otp: '123456',
      major: '',
      skills: [],
      linkedIn: '',
      bio: '',
      profilePicture: null,
    }]
    setUsers(updated)
    localStorage.setItem('guchub_users', JSON.stringify(updated))
    return true
  }

  const createAdminAccount = ({ username, password }) => {
    const originalAdmin =
      currentUser?.isOriginalAdmin === true ||
      currentUser?.email === 'admin@guc.edu.eg'

    if (!originalAdmin) {
      return {
        success: false,
        message: 'Only the original admin can create new admin accounts',
      }
    }

    const usernameExists = users.find(user => user.username === username)

    if (usernameExists) {
      return {
        success: false,
        message: 'An admin with this username already exists',
      }
    }

    const newAdmin = {
      id: Date.now(),
      username,
      email: `${username}@admin.guchub`,
      password,
      role: 'admin',
      firstName: 'Admin',
      lastName: username,
      isOriginalAdmin: false,
      otp: '123456',
    }

    const updatedUsers = [...users, newAdmin]

    setUsers(updatedUsers)
    localStorage.setItem('guchub_users', JSON.stringify(updatedUsers))

    return {
      success: true,
      message: 'Admin account created successfully',
    }
  }

  const resetPassword = (email, newPassword) => {
    const updated = users.map(u =>
      u.email === email ? { ...u, password: newPassword } : u
    )
    setUsers(updated)
    localStorage.setItem('guchub_users', JSON.stringify(updated))
  }

  const findUser = (email) => {
    return users.find(u => u.email === email)
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('guchub_current_user')
  }

  const updateProfile = (updatedData) => {
    const updated = users.map(u =>
      u.id === currentUser.id ? { ...u, ...updatedData } : u
    )
    const updatedCurrentUser = { ...currentUser, ...updatedData }
    setUsers(updated)
    setCurrentUser(updatedCurrentUser)
    localStorage.setItem('guchub_users', JSON.stringify(updated))
    localStorage.setItem('guchub_current_user', JSON.stringify(updatedCurrentUser))
  }

  const markNotificationRead = (notifId) => {
    const updated = notifications.map(n =>
      n.id === notifId ? { ...n, read: true } : n
    )
    setNotifications(updated)
    localStorage.setItem('guchub_notifications', JSON.stringify(updated))
  }

  const markAllNotificationsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }))
    setNotifications(updated)
    localStorage.setItem('guchub_notifications', JSON.stringify(updated))
  }

  const addNotification = (notification) => {
    const newNotif = { ...notification, id: Date.now(), read: false, createdAt: new Date().toISOString().split('T')[0] }
    const updated = [newNotif, ...notifications]
    setNotifications(updated)
    localStorage.setItem('guchub_notifications', JSON.stringify(updated))
  }

  const acceptInvitation = (invitationId) => {
    const updated = invitations.map(inv =>
      inv.id === invitationId ? { ...inv, status: 'accepted' } : inv
    )
    setInvitations(updated)
    localStorage.setItem('guchub_invitations', JSON.stringify(updated))
  }

  const rejectInvitation = (invitationId) => {
    const updated = invitations.map(inv =>
      inv.id === invitationId ? { ...inv, status: 'rejected' } : inv
    )
    setInvitations(updated)
    localStorage.setItem('guchub_invitations', JSON.stringify(updated))
  }

  const getUserNotifications = (userId) => {
    return notifications.filter(n => n.userId === userId)
  }

  const getUserInvitations = (userId) => {
    return invitations.filter(inv => inv.userId === userId)
  }

  return (
    <AuthContext.Provider value={{
      users,
      currentUser,
      login,
      register,
      resetPassword,
      findUser,
      logout,
      updateProfile,
      notifications,
      invitations,
      markNotificationRead,
      markAllNotificationsRead,
      addNotification,
      acceptInvitation,
      rejectInvitation,
      getUserNotifications,
      getUserInvitations,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
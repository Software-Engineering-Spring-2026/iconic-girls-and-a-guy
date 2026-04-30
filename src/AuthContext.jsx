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
    email: 'sara@guc.edu.eg',
    password: '123456',
    role: 'instructor',
    firstName: 'Sara',
    lastName: 'Mohamed',
    otp: '123456',
  },
  {
    id: 3,
    email: 'admin@guc.edu.eg',
    password: '123456',
    role: 'admin',
    firstName: 'Admin',
    lastName: 'GUC',
    otp: '123456',
  },
  {
    id: 4,
    email: 'hr@microsoft.com',
    password: '123456',
    role: 'employer',
    companyName: 'Microsoft',
    otp: '123456',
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

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(getStoredUsers)
  const [currentUser, setCurrentUser] = useState(getStoredCurrentUser)

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password)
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
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
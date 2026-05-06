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
    username: 'admin',
    password: '123456',
    role: 'admin',
    firstName: 'Admin',
    lastName: 'GUC',
    isOriginalAdmin: true,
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

    const updated = [
      ...users,
      {
        ...newUser,
        id: Date.now(),
        otp: '123456',
      },
    ]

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

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        login,
        register,
        createAdminAccount,
        resetPassword,
        findUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
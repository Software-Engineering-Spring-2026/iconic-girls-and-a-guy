import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([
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
  ])

  const [currentUser, setCurrentUser] = useState(null)

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password)
    if (user) {
      setCurrentUser(user)
      return user
    }
    return null
  }

  const register = (newUser) => {
    const exists = users.find(u => u.email === newUser.email)
    if (exists) return false
    setUsers([...users, { ...newUser, id: users.length + 1, otp: '123456' }])
    return true
  }

  const resetPassword = (email, newPassword) => {
    setUsers(users.map(u =>
      u.email === email ? { ...u, password: newPassword } : u
    ))
  }

  const findUser = (email) => {
    return users.find(u => u.email === email)
  }

  const logout = () => {
    setCurrentUser(null)
  }

  return (
    <AuthContext.Provider value={{ users, currentUser, login, register, resetPassword, findUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
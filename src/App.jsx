import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import colors from './colors'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import RegisterStudentPage from './pages/RegisterStudentPage'
import RegisterInstructorPage from './pages/RegisterInstructorPage'
import RegisterEmployerPage from './pages/RegisterEmployerPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import EmployerDashboard from './pages/EmployerDashboard'
import EmployerProfilePage from './pages/EmployerProfilePage'
import EmployerInternshipsPage from './pages/EmployerInternshipsPage'


function AppContent() {
  const location = useLocation()

 const hideNavbarRoutes = [
  '/employer-dashboard',
  '/employer/profile',
  '/employer/internships',
  
]

  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname)

  return (
    <div style={{ backgroundColor: colors.background, minHeight: '100vh' }}>
      {!shouldHideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<h1 style={{ padding: '40px', color: colors.text }}>Welcome to GUCHub</h1>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/register/student" element={<RegisterStudentPage />} />
        <Route path="/register/instructor" element={<RegisterInstructorPage />} />
        <Route path="/register/employer" element={<RegisterEmployerPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route path="/employer-dashboard" element={<EmployerDashboard />} />
        <Route path="/employer/profile" element={<EmployerProfilePage />} />
        <Route path="/employer/internships" element={<EmployerInternshipsPage />} />
       
      </Routes>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
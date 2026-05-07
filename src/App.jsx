import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import colors from './colors'

import LoginPage from './pages/auth/Login'
import RegisterPage from './pages/auth/Register'
import RegisterStudentPage from './pages/auth/RegisterStudent'
import RegisterInstructorPage from './pages/auth/RegisterInstructor'
import RegisterEmployerPage from './pages/auth/RegisterEmployer'
import ForgotPasswordPage from './pages/auth/ForgotPassword'

import StudentDashboard from './pages/student/Dashboard'
import StudentPortfolioPage from './pages/student/Portfolio'
import MyProjectsPage from './pages/student/Projects'
import CreateProjectPage from './pages/student/CreateProject'
import EditProjectPage from './pages/student/EditProject'
import ProjectDetailsPage from './pages/student/ProjectDetails'
import NotificationsPage from './pages/student/Notifications'
import InvitationsPage from './pages/student/Invitations'
import StatisticsPage from './pages/student/Statistics'

import AdminDashboard from './pages/AdminDashboard'
import EmployerDashboard from './pages/EmployerDashboard'

function Layout() {
  const location = useLocation()
  const hideNavbarRoutes = [
    '/admin-dashboard',
    '/employer-dashboard',
    '/instructor-dashboard',
  ]
  const hideNavbar =
    location.pathname.startsWith('/student') ||
    hideNavbarRoutes.includes(location.pathname)

  return (
    <div style={{ backgroundColor: colors.background, minHeight: '100vh' }}>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<h1 style={{ padding: '40px', color: colors.text }}>Welcome to GUCHub</h1>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/register/student" element={<RegisterStudentPage />} />
        <Route path="/register/instructor" element={<RegisterInstructorPage />} />
        <Route path="/register/employer" element={<RegisterEmployerPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/portfolio" element={<StudentPortfolioPage />} />
        <Route path="/student/projects" element={<MyProjectsPage />} />
        <Route path="/student/create-project" element={<CreateProjectPage />} />
        <Route path="/student/project/:id" element={<ProjectDetailsPage />} />
        <Route path="/student/edit-project/:id" element={<EditProjectPage />} />
        <Route path="/student/notifications" element={<NotificationsPage />} />
        <Route path="/student/invitations" element={<InvitationsPage />} />
        <Route path="/student/statistics" element={<StatisticsPage />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/employer-dashboard" element={<EmployerDashboard />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

export default App
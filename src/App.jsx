import EditProjectPage from './pages/EditProjectPage'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import colors from './colors'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import RegisterStudentPage from './pages/RegisterStudentPage'
import RegisterInstructorPage from './pages/RegisterInstructorPage'
import RegisterEmployerPage from './pages/RegisterEmployerPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import StudentDashboard from './pages/StudentDashboard'
import StudentPortfolioPage from './pages/StudentPortfolioPage'
import MyProjectsPage from './pages/MyProjectsPage'
import CreateProjectPage from './pages/CreateProjectPage'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import NotificationsPage from './pages/NotificationsPage'
import InvitationsPage from './pages/InvitationsPage'
import StatisticsPage from './pages/StatisticsPage'

function Layout() {
  const location = useLocation()
  const hideNavbar = location.pathname.startsWith('/student')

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
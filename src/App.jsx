import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import colors from './colors'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import RegisterStudentPage from './pages/RegisterStudentPage'
import RegisterInstructorPage from './pages/RegisterInstructorPage'
import RegisterEmployerPage from './pages/RegisterEmployerPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import StudentSearchPage from './pages/StudentSearchPage'
import EmployerSearchPage from './pages/EmployerSearchPage'
import AdminSearchPage from './pages/AdminSearchPage'
import InstructorSearchPage from './pages/InstructorSearchPage'
import StudentInternshipsPage from './pages/StudentInternshipsPage'
import StudentFavoritesPage from './pages/StudentFavoritesPage'
import EmployerFavoritesPage from './pages/EmployerFavoritesPage'
import StudentRecommendedPage from './pages/StudentRecommendedPage'

function App() {
  return (
    <BrowserRouter>
      <div style={{ backgroundColor: colors.background, minHeight: '100vh' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<h1 style={{ padding: '40px', color: colors.text }}>Welcome to GUCHub</h1>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register/student" element={<RegisterStudentPage />} />
          <Route path="/register/instructor" element={<RegisterInstructorPage />} />
          <Route path="/register/employer" element={<RegisterEmployerPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/student/search" element={<StudentSearchPage />} />
          <Route path="/employer/search" element={<EmployerSearchPage />} />
          <Route path="/admin/search" element={<AdminSearchPage />} />
          <Route path="/instructor/search" element={<InstructorSearchPage />} />
          <Route path="/student/internships" element={<StudentInternshipsPage />} />
          <Route path="/student/favorites" element={<StudentFavoritesPage />} />
          <Route path="/employer/favorites" element={<EmployerFavoritesPage />} />
          <Route path="/student/recommended" element={<StudentRecommendedPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
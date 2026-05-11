import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import colors from './colors'

import LoginPage from './pages/auth/Login'
import RegisterPage from './pages/auth/Register'
import RegisterStudentPage from './pages/auth/RegisterStudent'
import RegisterInstructorPage from './pages/auth/RegisterInstructor'
import RegisterEmployerPage from './pages/auth/RegisterEmployer'
import ForgotPasswordPage from './pages/auth/ForgotPassword'

import StudentDashboard from './pages/studentDashboard/Dashboard.jsx'
import StudentPortfolioPage from './pages/studentDashboard/Portfolio.jsx'
import MyProjectsPage from './pages/studentDashboard/Projects.jsx'
import CreateProjectPage from './pages/studentDashboard/CreateProject.jsx'
import EditProjectPage from './pages/studentDashboard/EditProject.jsx'
import ProjectDetailsPage from './pages/studentDashboard/ProjectDetails.jsx'
import NotificationsPage from './pages/studentDashboard/Notifications.jsx'
import InvitationsPage from './pages/studentDashboard/Invitations.jsx'
import StatisticsPage from './pages/studentDashboard/Statistics.jsx'

import InstructorDashboard from './pages/InstructorDashboard.jsx'
import AdminDashboard from './pages/AdminDashboard'
import EmployerDashboard from './pages/EmployerDashboard'

import StudentSearchPage from './shahd search/StudentSearchPage.jsx'
import EmployerSearchPage from './shahd search/EmployerSearchPage.jsx'
import AdminSearchPage from './shahd search/AdminSearchPage.jsx'
import InstructorSearchPage from './shahd search/InstructorSearchPage.jsx'
import StudentInternshipsPage from './shahd search/StudentInternshipsPage.jsx'
import StudentFavoritesPage from './shahd search/StudentFavoritesPage.jsx'
import EmployerFavoritesPage from './shahd search/EmployerFavoritesPage.jsx'
import StudentRecommendedPage from './shahd search/StudentRecommendedPage.jsx'
import MessagesPage from "./pages/MessagesPage";

function LandingPage() {
  const navigate = useNavigate()

  const features = [
    {
      title: 'Showcase Your Work',
      description: 'Build a professional portfolio of all your GUC projects in one place. Share it with employers and the world.',
    },
    {
      title: 'Collaborate With Peers',
      description: 'Invite teammates and course instructors to your projects. Manage tasks, track progress, and work together seamlessly.',
    },
    {
      title: 'Get Discovered',
      description: 'Employers browse student portfolios to find talent. Make your projects public and get noticed by top companies.',
    },
    {
      title: 'Track Your Progress',
      description: 'View statistics about your projects, tasks, programming languages, and collaborations all in one dashboard.',
    },
    {
      title: 'Find Internships',
      description: 'Browse and apply for internship opportunities posted by employers directly on the platform.',
    },
    {
      title: 'Bachelor Projects',
      description: 'Manage your thesis drafts, set a final version, and keep your supervisor in the loop — all in one place.',
    },
  ]

  const stats = [
    { value: '500+', label: 'Student Projects' },
    { value: '200+', label: 'Active Students' },
    { value: '50+', label: 'Partner Companies' },
    { value: '100+', label: 'Internships Posted' },
  ]

  const steps = [
    { number: '01', title: 'Create your account', description: 'Sign up as a student, instructor, or employer in under a minute.' },
    { number: '02', title: 'Build your portfolio', description: 'Add your projects, upload demos, link your GitHub, and showcase your skills.' },
    { number: '03', title: 'Get discovered', description: 'Make your projects public and let employers find you based on your work.' },
  ]

  return (
    <div style={{ backgroundColor: colors.background, minHeight: '100vh' }}>
      <div style={{
        background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
        padding: '80px 60px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            backgroundColor: 'rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.9)',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '13px',
            marginBottom: '25px',
            border: '1px solid rgba(255,255,255,0.2)',
          }}>
            The GUC Project Portfolio Platform
          </div>

          <h1 style={{
            color: 'white',
            fontSize: '48px',
            fontWeight: 'bold',
            margin: '0 0 20px 0',
            lineHeight: '1.2',
          }}>
            Showcase your work.<br />
            <span style={{ color: colors.accent }}>Get discovered.</span>
          </h1>

          <p style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: '18px',
            margin: '0 0 35px 0',
            lineHeight: '1.6',
          }}>
            GUCHub is the central platform for GUC students to showcase their projects,
            collaborate with peers, and connect with employers — all in one place.
          </p>

          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/register')}
              style={{
                backgroundColor: colors.accent,
                color: 'white',
                border: 'none',
                padding: '14px 32px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: 'bold',
              }}
            >
              Get Started for Free
            </button>

            <button
              onClick={() => navigate('/login')}
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.4)',
                padding: '14px 32px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '15px',
              }}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: colors.card,
        padding: '30px 60px',
        borderBottom: '1px solid ' + colors.border,
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-around',
          flexWrap: 'wrap',
          gap: '20px',
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <p style={{ color: colors.primary, fontSize: '32px', fontWeight: 'bold', margin: '0 0 4px 0' }}>
                {stat.value}
              </p>
              <p style={{ color: colors.secondaryText, fontSize: '13px', margin: 0 }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '80px 60px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ color: colors.primary, fontSize: '32px', margin: '0 0 12px 0' }}>
              Everything you need in one platform
            </h2>
            <p style={{ color: colors.secondaryText, fontSize: '16px', margin: 0 }}>
              Built specifically for GUC students, instructors, and employers
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
          }}>
            {features.map((feature, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: colors.card,
                  borderRadius: '12px',
                  padding: '25px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  borderTop: '3px solid ' + colors.accent,
                }}
              >
                <h3 style={{ color: colors.primary, fontSize: '16px', margin: '0 0 10px 0' }}>
                  {feature.title}
                </h3>
                <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0, lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: colors.card,
        padding: '80px 60px',
        borderTop: '1px solid ' + colors.border,
        borderBottom: '1px solid ' + colors.border,
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ color: colors.primary, fontSize: '32px', margin: '0 0 12px 0' }}>
              How it works
            </h2>
            <p style={{ color: colors.secondaryText, fontSize: '16px', margin: 0 }}>
              Get up and running in minutes
            </p>
          </div>

          <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {steps.map((step, i) => (
              <div key={i} style={{ flex: 1, minWidth: '220px', textAlign: 'center' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: colors.primary,
                  color: colors.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  margin: '0 auto 15px auto',
                }}>
                  {step.number}
                </div>
                <h3 style={{ color: colors.primary, fontSize: '16px', margin: '0 0 8px 0' }}>
                  {step.title}
                </h3>
                <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0, lineHeight: '1.6' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '80px 60px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ color: colors.primary, fontSize: '32px', margin: '0 0 12px 0' }}>
              Built for everyone at GUC
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {[
              {
                title: 'Students',
                description: 'Build your portfolio, collaborate on projects, manage tasks, and apply for internships.',
                action: 'Join as Student',
                path: '/register/student',
              },
              {
                title: 'Instructors',
                description: 'Review student projects, leave feedback, rate submissions, and track progress.',
                action: 'Join as Instructor',
                path: '/register/instructor',
              },
              {
                title: 'Employers',
                description: 'Browse student portfolios, discover top talent, post internships, and reach out directly.',
                action: 'Join as Employer',
                path: '/register/employer',
              },
            ].map((role, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  minWidth: '220px',
                  backgroundColor: colors.card,
                  borderRadius: '12px',
                  padding: '30px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '15px',
                }}
              >
                <h3 style={{ color: colors.primary, fontSize: '18px', margin: 0 }}>
                  {role.title}
                </h3>
                <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0, lineHeight: '1.6', flex: 1 }}>
                  {role.description}
                </p>
                <button
                  onClick={() => navigate(role.path)}
                  style={{
                    backgroundColor: colors.primary,
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    width: '100%',
                  }}
                >
                  {role.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
        padding: '80px 60px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ color: 'white', fontSize: '32px', margin: '0 0 15px 0' }}>
            Ready to get started?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px', margin: '0 0 30px 0' }}>
            Join hundreds of GUC students already showcasing their work on GUCHub.
          </p>
          <button
            onClick={() => navigate('/register')}
            style={{
              backgroundColor: colors.accent,
              color: 'white',
              border: 'none',
              padding: '14px 40px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '15px',
              fontWeight: 'bold',
            }}
          >
            Create Your Account
          </button>
        </div>
      </div>

      <div style={{
        backgroundColor: colors.primary,
        padding: '25px 60px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
      }}>
        <p style={{ color: colors.accent, fontWeight: 'bold', fontSize: '16px', margin: 0 }}>
          GUCHub
        </p>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', margin: 0 }}>
          © 2026 GUCHub — German University in Cairo
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span
            onClick={() => navigate('/login')}
            style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', cursor: 'pointer' }}
          >
            Sign In
          </span>
          <span
            onClick={() => navigate('/register')}
            style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', cursor: 'pointer' }}
          >
            Register
          </span>
        </div>
      </div>
    </div>
  )
}

function Layout() {
  const location = useLocation()

  const hideNavbarRoutes = [
  '/admin-dashboard',
  '/employer-dashboard',
  '/instructor-dashboard',
  '/instructor/search',
]

  const hideNavbar =
  location.pathname.startsWith('/student') ||
  location.pathname.startsWith('/register') ||
  location.pathname === '/login' ||
  location.pathname === '/forgot-password' ||
  location.pathname === '/messages' ||
  location.pathname === '/' ||
  hideNavbarRoutes.includes(location.pathname)

  return (
    <div style={{ backgroundColor: colors.background, minHeight: '100vh' }}>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<LandingPage />} />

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

        <Route path="/student/search" element={<StudentSearchPage />} />
        <Route path="/student/internships" element={<StudentInternshipsPage />} />
        <Route path="/student/favorites" element={<StudentFavoritesPage />} />
        <Route path="/student/recommended" element={<StudentRecommendedPage />} />

        <Route path="/employer-dashboard" element={<EmployerDashboard />} />
        <Route path="/employer/search" element={<EmployerSearchPage />} />
        <Route path="/employer/favorites" element={<EmployerFavoritesPage />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/search" element={<AdminSearchPage />} />

        <Route path="/instructor-dashboard" element={<InstructorDashboard />} />
        <Route path="/instructor/search" element={<InstructorSearchPage />} />

        <Route path="/messages" element={<MessagesPage />} />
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
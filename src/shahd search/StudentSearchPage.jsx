import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import StudentSidebar from '../components/StudentSidebar'
import colors from '../colors'
import { allProjects, allPortfolios, allInstructors, allCourses, allMajors } from '../data/searchDummyData'

const allSkills = [
  'React', 'Node.js', 'MongoDB', 'Python', 'Java', 'MySQL',
  'TensorFlow', 'Flask', 'C++', 'Arduino', 'IoT', 'Vue.js',
  'Firebase', 'Solidity', 'Web3.js', 'Spring Boot', 'NLP', 'UI/UX Design'
]

const avatarColors = ['#C17F3E', '#2C7A4B', '#3F51B5', '#8E44AD', '#C0392B', '#16A085']

const getInitials = (name) =>
  name
    .replace('Dr. ', '')
    .replace('Eng. ', '')
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

const renderStars = (rating) =>
  '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))

function StudentSearchPage() {
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('projects')

  const [favProjectIds, setFavProjectIds] = useState(() =>
    JSON.parse(localStorage.getItem('student_fav_projects') || '[]')
  )

  const [favPortfolioIds, setFavPortfolioIds] = useState(() =>
    JSON.parse(localStorage.getItem('student_fav_portfolios') || '[]')
  )

  const currentUserFullName = `${currentUser?.firstName || ''} ${currentUser?.lastName || ''}`.trim()

  const isOwnPortfolio = (portfolio) => {
    if (!portfolio) return false

    const sameName =
      portfolio.studentName &&
      currentUserFullName &&
      portfolio.studentName.toLowerCase() === currentUserFullName.toLowerCase()

    const sameEmail =
      portfolio.email &&
      currentUser?.email &&
      portfolio.email.toLowerCase() === currentUser.email.toLowerCase()

    return sameName || sameEmail
  }

  const toggleFavProject = (e, id) => {
    e.stopPropagation()

    const updated = favProjectIds.includes(id)
      ? favProjectIds.filter(f => f !== id)
      : [...favProjectIds, id]

    setFavProjectIds(updated)
    localStorage.setItem('student_fav_projects', JSON.stringify(updated))
  }

  const toggleFavPortfolio = (e, id) => {
    e.stopPropagation()

    const updated = favPortfolioIds.includes(id)
      ? favPortfolioIds.filter(f => f !== id)
      : [...favPortfolioIds, id]

    setFavPortfolioIds(updated)
    localStorage.setItem('student_fav_portfolios', JSON.stringify(updated))
  }

  const backButtonEvents = {
    onMouseEnter: e => {
      e.currentTarget.style.backgroundColor = colors.primary
      e.currentTarget.style.color = 'white'
      e.currentTarget.style.borderColor = colors.primary
    },
    onMouseLeave: e => {
      e.currentTarget.style.backgroundColor = colors.card
      e.currentTarget.style.color = colors.primary
      e.currentTarget.style.borderColor = colors.border
    },
  }

  const [projectQuery, setProjectQuery] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedInstructor, setSelectedInstructor] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [projectSort, setProjectSort] = useState('date_desc')
  const [selectedProject, setSelectedProject] = useState(null)

  const [portfolioQuery, setPortfolioQuery] = useState('')
  const [selectedMajor, setSelectedMajor] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('')
  const [portfolioSort, setPortfolioSort] = useState('projects_desc')
  const [selectedPortfolio, setSelectedPortfolio] = useState(null)

  const [instructorQuery, setInstructorQuery] = useState('')
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('')
  const [selectedInstructorDetail, setSelectedInstructorDetail] = useState(null)

  const filteredProjects = allProjects
    .filter(p => {
      const matchesSearch =
        projectQuery === '' ||
        p.title.toLowerCase().includes(projectQuery.toLowerCase())

      const matchesCourse = selectedCourse === '' || p.course === selectedCourse
      const matchesInstructor = selectedInstructor === '' || p.instructor === selectedInstructor
      const matchesFrom = dateFrom === '' || p.createdAt >= dateFrom
      const matchesTo = dateTo === '' || p.createdAt <= dateTo

      return matchesSearch && matchesCourse && matchesInstructor && matchesFrom && matchesTo
    })
    .sort((a, b) => {
      if (projectSort === 'date_desc') return new Date(b.createdAt) - new Date(a.createdAt)
      if (projectSort === 'date_asc') return new Date(a.createdAt) - new Date(b.createdAt)
      if (projectSort === 'rating_desc') return b.rating - a.rating
      if (projectSort === 'rating_asc') return a.rating - b.rating
      return 0
    })

  const filteredPortfolios = allPortfolios
    .filter(p => {
      const matchesSearch =
        portfolioQuery === '' ||
        p.studentName.toLowerCase().includes(portfolioQuery.toLowerCase()) ||
        p.email.toLowerCase().includes(portfolioQuery.toLowerCase())

      const matchesMajor = selectedMajor === '' || p.major === selectedMajor
      const matchesSkill = selectedSkill === '' || p.skills.includes(selectedSkill)

      return matchesSearch && matchesMajor && matchesSkill
    })
    .sort((a, b) =>
      portfolioSort === 'projects_desc'
        ? b.projectCount - a.projectCount
        : a.projectCount - b.projectCount
    )

  const filteredInstructors = allInstructors.filter(inst => {
    const query = instructorQuery.trim().toLowerCase()

    const matchesSearch =
      query === '' ||
      inst.name.toLowerCase().includes(query) ||
      inst.email.toLowerCase().includes(query) ||
      inst.courses.some(course => course.toLowerCase().includes(query))

    const matchesCourse =
      selectedCourseFilter === '' ||
      inst.courses.includes(selectedCourseFilter)

    return matchesSearch && matchesCourse
  })

  const instructorNames = allInstructors.map(i => i.name)

  const layout = (children) => (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>
      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div
        style={{
          marginLeft: sidebarOpen ? '240px' : '0px',
          flex: 1,
          padding: '30px 40px',
          transition: 'margin-left 0.3s',
        }}
      >
        {!sidebarOpen && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '25px',
              backgroundColor: colors.primary,
              padding: '12px 20px',
              borderRadius: '10px',
            }}
          >
            <button
              onClick={() => setSidebarOpen(true)}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontSize: '20px',
              }}
            >
              ☰
            </button>

            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>
              GUCHub
            </h2>
          </div>
        )}

        {children}
      </div>
    </div>
  )

 if (selectedProject) {
  return layout(
    <>
      <button
        onClick={() => setSelectedProject(null)}
        style={backBtn}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = colors.primary
          e.currentTarget.style.color = 'white'
          e.currentTarget.style.borderColor = colors.primary
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = colors.card
          e.currentTarget.style.color = colors.primary
          e.currentTarget.style.borderColor = colors.border
        }}
      >
        ← Back to Results
      </button>

      {/* Project Header — matches ProjectDetailsPage */}
      <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <h1 style={{ color: colors.primary, margin: 0, fontSize: '24px' }}>{selectedProject.title}</h1>
              <span style={{
                backgroundColor: selectedProject.type === 'bachelor' ? '#EDE7F6' : '#E8F5E9',
                color: selectedProject.type === 'bachelor' ? '#4527A0' : '#2C7A4B',
                padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold',
              }}>
                {selectedProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}
              </span>
            </div>
            <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '14px' }}>
              {selectedProject.course} • by {selectedProject.studentName}
            </p>
            <p style={{ color: colors.text, margin: '0 0 12px 0', fontSize: '14px' }}>
              {selectedProject.description}
            </p>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {selectedProject.programmingLanguages.map((lang, i) => (
                <span key={i} style={{ backgroundColor: colors.background, color: colors.accent, padding: '2px 10px', borderRadius: '20px', fontSize: '12px', border: '1px solid ' + colors.border }}>
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Rating + Favorites */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            {selectedProject.rating > 0 && (
              <>
                <div style={{ color: '#F5A623', fontSize: '20px' }}>{renderStars(selectedProject.rating)}</div>
                <div style={{ color: colors.secondaryText, fontSize: '13px' }}>{selectedProject.rating}/5 ⭐</div>
              </>
            )}
            <button
              onClick={(e) => toggleFavProject(e, selectedProject.id)}
              style={favBtnStyle(favProjectIds.includes(selectedProject.id))}
            >
              {favProjectIds.includes(selectedProject.id) ? '♥ Saved' : '♡ Save to Favorites'}
            </button>
          </div>
        </div>

        {/* Info Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid ' + colors.border }}>
          {[
            ['Course', selectedProject.course],
            ['Instructor', selectedProject.instructor],
            ['Student', selectedProject.studentName],
            ['Created', selectedProject.createdAt],
          ].map(([label, value], i) => (
            <div key={i} style={{ backgroundColor: colors.background, borderRadius: '8px', padding: '12px' }}>
              <div style={{ color: colors.secondaryText, fontSize: '11px', marginBottom: '4px', fontWeight: 'bold' }}>{label}</div>
              <div style={{ color: colors.primary, fontWeight: 'bold', fontSize: '13px' }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid ' + colors.border, flexWrap: 'wrap' }}>
          {selectedProject.githubLink && (
            <a href={selectedProject.githubLink} target="_blank" rel="noreferrer"
              style={{ backgroundColor: colors.primary, color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
              GitHub →
            </a>
          )}
          {selectedProject.demoVideo && (
            <a href={selectedProject.demoVideo} target="_blank" rel="noreferrer"
              style={{ backgroundColor: colors.accent, color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
              Demo →
            </a>
          )}
          {selectedProject.thesis && (
            <button style={{ backgroundColor: '#3F51B5', color: 'white', padding: '10px 18px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
              Download Thesis
            </button>
          )}
        </div>
      </div>

      {/* Details Card */}
      <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        {selectedProject.rating > 0 ? (
          <div>
            <h3 style={{ color: colors.primary, marginBottom: '8px' }}>Project Rating</h3>
            <span style={{ fontSize: '28px', fontWeight: 'bold', color: colors.accent }}>{selectedProject.rating}/5 ⭐</span>
          </div>
        ) : (
          <p style={{ color: colors.secondaryText, textAlign: 'center', margin: 0 }}>No comments or ratings yet</p>
        )}
      </div>
    </>
  )
}

  if (selectedInstructorDetail) {
    return layout(
      <>
        <button
          onClick={() => setSelectedInstructorDetail(null)}
          style={backBtn}
          {...backButtonEvents}
        >
          ← Back to Results
        </button>

        <div style={{ maxWidth: '900px' }}>
          <div style={instructorProfileHeaderCard}>
            <div style={instructorCoverBar}></div>

            <div style={instructorProfileMain}>
              <div
                style={{
                  ...instructorLargeAvatar,
                  backgroundColor: avatarColors[selectedInstructorDetail.id % avatarColors.length],
                }}
              >
                {getInitials(selectedInstructorDetail.name)}
              </div>

              <div style={{ flex: 1 , marginTop: '55px'}}>
                <h1 style={instructorProfileName}>
                  {selectedInstructorDetail.name}
                </h1>

                <p style={instructorProfileRole}>
                  Course Instructor
                </p>

                <p style={instructorProfileEmail}>
                  {selectedInstructorDetail.email}
                </p>
              </div>
            </div>
          </div>

          <div style={instructorProfileSection}>
            <h3 style={instructorSectionTitle}>Biography</h3>
            <p style={instructorSectionText}>
              {selectedInstructorDetail.bio}
            </p>
          </div>

          <div style={instructorProfileSection}>
            <h3 style={instructorSectionTitle}>Research Interests</h3>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {selectedInstructorDetail.researchInterests.map((interest, i) => (
                <span key={i} style={tag}>
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div style={instructorProfileSection}>
            <h3 style={instructorSectionTitle}>Education Background</h3>
            <p style={instructorSectionText}>
              {selectedInstructorDetail.education}
            </p>
          </div>

          <div style={instructorProfileSection}>
            <div style={instructorLinkedCoursesHeader}>
              <h3 style={instructorSectionTitle}>
                Linked Courses ({selectedInstructorDetail.courses.length})
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {selectedInstructorDetail.courses.map((course, i) => (
                <div key={i} style={instructorLinkedCourseItem}>
                  <div>
                    <p style={instructorCourseName}>{course}</p>
                    <p style={instructorCourseSubtitle}>
                      Course instructor / supervisor
                    </p>
                  </div>

                  <span style={instructorLinkedBadge}>
                    Linked
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    )
  }

  return layout(
    <>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ color: colors.primary, fontSize: '26px', margin: '0 0 6px 0' }}>
          Search
        </h1>

        <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>
          Discover projects, portfolios, and instructors across GUC
        </p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {[
          ['projects', 'Projects'],
          ['portfolios', 'Portfolios'],
          ['instructors', 'Instructors'],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            style={{
              padding: '10px 24px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              backgroundColor: activeTab === key ? colors.primary : colors.card,
              color: activeTab === key ? 'white' : colors.secondaryText,
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'projects' && (
        <>
          <input
            type="text"
            placeholder="Search by project title... e.g. E-Commerce Website"
            value={projectQuery}
            onChange={e => setProjectQuery(e.target.value)}
            style={searchInput}
          />

          <div style={filterBar}>
            <div style={filterItem}>
              <label style={filterLabel}>COURSE</label>
              <select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)} style={filterSelect}>
                <option value="">All Courses</option>
                {allCourses.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div style={filterItem}>
              <label style={filterLabel}>INSTRUCTOR</label>
              <select value={selectedInstructor} onChange={e => setSelectedInstructor(e.target.value)} style={filterSelect}>
                <option value="">All Instructors</option>
                {instructorNames.map((n, i) => (
                  <option key={i} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <div style={filterItem}>
              <label style={filterLabel}>FROM</label>
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={filterSelect} />
            </div>

            <div style={filterItem}>
              <label style={filterLabel}>TO</label>
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={filterSelect} />
            </div>

            <div style={filterItem}>
              <label style={filterLabel}>SORT BY</label>
              <select value={projectSort} onChange={e => setProjectSort(e.target.value)} style={filterSelect}>
                <option value="date_desc">Newest First</option>
                <option value="date_asc">Oldest First</option>
                <option value="rating_desc">Highest Rated</option>
                <option value="rating_asc">Lowest Rated</option>
              </select>
            </div>

            <button
              onClick={() => {
                setProjectQuery('')
                setSelectedCourse('')
                setSelectedInstructor('')
                setDateFrom('')
                setDateTo('')
                setProjectSort('date_desc')
              }}
              style={clearBtn}
            >
              Clear
            </button>
          </div>

          <p style={resultCount}>
            <strong style={{ color: colors.primary }}>{filteredProjects.length}</strong>{' '}
            project{filteredProjects.length !== 1 ? 's' : ''} found
          </p>

          {filteredProjects.length === 0 ? (
            <EmptyState />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredProjects.map(project => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  style={{
                    ...card,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : colors.accent}`,
                  }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>
                        {project.title}
                      </h3>

                      <span style={typeBadge(project.type)}>
                        {project.type === 'bachelor' ? 'Bachelor' : 'Course'}
                      </span>
                    </div>

                    <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>
                      {project.course} · {project.instructor} · {project.studentName}
                    </p>

                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {project.programmingLanguages.map((lang, i) => (
                        <span key={i} style={tag}>
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', marginLeft: '16px', flexShrink: 0 }}>
                    <div style={{ color: '#F5A623' }}>
                      {renderStars(project.rating)}
                    </div>

                    <div style={{ color: colors.secondaryText, fontSize: '12px' }}>
                      {project.rating}/5
                    </div>

                    <div style={{ color: colors.secondaryText, fontSize: '12px' }}>
                      {project.createdAt}
                    </div>

                    <button
                      onClick={(e) => toggleFavProject(e, project.id)}
                      style={favBtnSmall(favProjectIds.includes(project.id))}
                    >
                      {favProjectIds.includes(project.id) ? '♥ Saved' : '♡ Save'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'portfolios' && (
        <>
          <input
            type="text"
            placeholder="Search by student name or email... e.g. Ahmed Ali"
            value={portfolioQuery}
            onChange={e => setPortfolioQuery(e.target.value)}
            style={searchInput}
          />

          <div style={filterBar}>
            <div style={filterItem}>
              <label style={filterLabel}>MAJOR</label>
              <select value={selectedMajor} onChange={e => setSelectedMajor(e.target.value)} style={filterSelect}>
                <option value="">All Majors</option>
                {allMajors.map((m, i) => (
                  <option key={i} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div style={filterItem}>
              <label style={filterLabel}>SKILL</label>
              <select value={selectedSkill} onChange={e => setSelectedSkill(e.target.value)} style={filterSelect}>
                <option value="">All Skills</option>
                {allSkills.map((s, i) => (
                  <option key={i} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div style={filterItem}>
              <label style={filterLabel}>SORT BY</label>
              <select value={portfolioSort} onChange={e => setPortfolioSort(e.target.value)} style={filterSelect}>
                <option value="projects_desc">Most Projects</option>
                <option value="projects_asc">Least Projects</option>
              </select>
            </div>

            <button
              onClick={() => {
                setPortfolioQuery('')
                setSelectedMajor('')
                setSelectedSkill('')
                setPortfolioSort('projects_desc')
              }}
              style={clearBtn}
            >
              Clear
            </button>
          </div>

          <p style={resultCount}>
            <strong style={{ color: colors.primary }}>{filteredPortfolios.length}</strong>{' '}
            portfolio{filteredPortfolios.length !== 1 ? 's' : ''} found
          </p>

          {filteredPortfolios.length === 0 ? (
            <EmptyState />
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {filteredPortfolios.map(portfolio => (
                <div
                  key={portfolio.id}
                  style={{ ...card, cursor: 'pointer', position: 'relative' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.12)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div onClick={() => setSelectedPortfolio(portfolio)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                      <div
                        style={{
                          ...avatar(48),
                          backgroundColor: avatarColors[portfolio.id % avatarColors.length],
                          fontSize: '16px',
                        }}
                      >
                        {getInitials(portfolio.studentName)}
                      </div>

                      <div>
                        <h3 style={{ color: colors.primary, margin: '0 0 2px 0', fontSize: '14px' }}>
                          {portfolio.studentName}
                        </h3>

                        <p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>
                          {portfolio.major}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        backgroundColor: colors.background,
                        borderRadius: '8px',
                        padding: '8px 12px',
                        marginBottom: '12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span style={{ color: colors.secondaryText, fontSize: '13px' }}>
                        Projects
                      </span>

                      <span style={{ color: colors.accent, fontWeight: 'bold' }}>
                        {portfolio.projectCount}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {portfolio.skills.slice(0, 3).map((skill, i) => (
                        <span key={i} style={tag}>
                          {skill}
                        </span>
                      ))}

                      {portfolio.skills.length > 3 && (
                        <span style={{ color: colors.secondaryText, fontSize: '11px' }}>
                          +{portfolio.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {!isOwnPortfolio(portfolio) && (
                    <button
                      onClick={(e) => toggleFavPortfolio(e, portfolio.id)}
                      style={{ ...favBtnSmall(favPortfolioIds.includes(portfolio.id)), width: '100%' }}
                    >
                      {favPortfolioIds.includes(portfolio.id) ? '♥ Saved to Favorites' : '♡ Save to Favorites'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'instructors' && (
        <>
          <input
            type="text"
            placeholder="Search by instructor name, email, or course... e.g. Sara, sara.mohamed@guc.edu.eg, Internet Applications"
            value={instructorQuery}
            onChange={e => setInstructorQuery(e.target.value)}
            style={searchInput}
          />

          <div style={filterBar}>
            <div style={filterItem}>
              <label style={filterLabel}>FILTER BY COURSE</label>
              <select value={selectedCourseFilter} onChange={e => setSelectedCourseFilter(e.target.value)} style={filterSelect}>
                <option value="">All Courses</option>
                {allCourses.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => {
                setInstructorQuery('')
                setSelectedCourseFilter('')
              }}
              style={clearBtn}
            >
              Clear
            </button>
          </div>

          <p style={resultCount}>
            <strong style={{ color: colors.primary }}>{filteredInstructors.length}</strong>{' '}
            instructor{filteredInstructors.length !== 1 ? 's' : ''} found
          </p>

          {filteredInstructors.length === 0 ? (
            <EmptyState />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredInstructors.map(instructor => (
                <div
                  key={instructor.id}
                  onClick={() => setSelectedInstructorDetail(instructor)}
                  style={{ ...card, display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'}
                >
                  <div
                    style={{
                      ...avatar(52),
                      backgroundColor: avatarColors[instructor.id % avatarColors.length],
                      fontSize: '18px',
                    }}
                  >
                    {getInitials(instructor.name)}
                  </div>

                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: colors.primary, margin: '0 0 4px 0', fontSize: '15px' }}>
                      {instructor.name}
                    </h3>

                    <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>
                      {instructor.email}
                    </p>

                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {instructor.courses.map((course, i) => (
                        <span
                          key={i}
                          style={{
                            backgroundColor: course === 'Bachelor Project' ? '#E8F0FE' : colors.background,
                            color: course === 'Bachelor Project' ? '#3F51B5' : colors.accent,
                            padding: '2px 8px',
                            borderRadius: '20px',
                            fontSize: '11px',
                            border: `1px solid ${course === 'Bachelor Project' ? '#C5CAE9' : colors.border}`,
                            fontWeight: 'bold',
                          }}
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ color: colors.secondaryText, fontSize: '20px' }}>
                    ›
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}

const EmptyState = () => (
  <div
    style={{
      backgroundColor: '#FDFAF5',
      borderRadius: '12px',
      padding: '60px',
      textAlign: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    }}
  >
    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
    <h3 style={{ color: '#2C1810', margin: '0 0 8px 0' }}>
      No results found
    </h3>
    <p style={{ color: '#6B5B4E', margin: 0, fontSize: '14px' }}>
      Try adjusting your search or filters
    </p>
  </div>
)


const instructorProfileHeaderCard = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  marginBottom: '18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  overflow: 'visible',
}

const instructorCoverBar = {
  height: '75px',
  backgroundColor: colors.primary,
  borderRadius: '12px 12px 0 0',
}

const instructorProfileMain = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '18px',
  padding: '0 25px 25px 25px',
  marginTop: '-38px',
}

const instructorLargeAvatar = {
  width: '82px',
  height: '82px',
  borderRadius: '50%',
  color: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '26px',
  fontWeight: 'bold',
  border: '4px solid white',
  flexShrink: 0,
}

const instructorProfileName = {
  color: colors.primary,
  fontSize: '22px',
  margin: '0 0 4px 0',
  fontWeight: 'bold',
}

const instructorProfileRole = {
  color: colors.text,
  fontSize: '13px',
  margin: '0 0 3px 0',
  fontWeight: 'bold',
}

const instructorProfileEmail = {
  color: colors.secondaryText,
  fontSize: '13px',
  margin: 0,
}

const instructorProfileSection = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px 25px',
  marginBottom: '18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const instructorSectionTitle = {
  color: colors.primary,
  fontSize: '15px',
  margin: '0 0 12px 0',
  fontWeight: 'bold',
}

const instructorSectionText = {
  color: colors.text,
  fontSize: '14px',
  lineHeight: '1.6',
  margin: 0,
}

const instructorLinkedCoursesHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '10px',
}

const instructorLinkedCourseItem = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderTop: '1px solid ' + colors.border,
  padding: '12px 0',
}

const instructorCourseName = {
  color: colors.primary,
  fontSize: '14px',
  fontWeight: 'bold',
  margin: '0 0 3px 0',
}

const instructorCourseSubtitle = {
  color: colors.secondaryText,
  fontSize: '12px',
  margin: 0,
}

const instructorLinkedBadge = {
  backgroundColor: '#E8F5E9',
  color: '#2C7A4B',
  padding: '4px 12px',
  borderRadius: '20px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const card = {
  backgroundColor: '#FDFAF5',
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'box-shadow 0.2s, transform 0.2s',
}

const searchInput = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: '10px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#FDFAF5',
  fontSize: '15px',
  color: '#1A1A1A',
  outline: 'none',
  boxSizing: 'border-box',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  marginBottom: '16px',
}

const filterBar = {
  backgroundColor: '#FDFAF5',
  borderRadius: '12px',
  padding: '18px',
  marginBottom: '18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  display: 'flex',
  gap: '14px',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
}

const filterItem = {
  flex: '1',
  minWidth: '130px',
}

const filterLabel = {
  display: 'block',
  color: '#6B5B4E',
  fontSize: '11px',
  marginBottom: '5px',
  fontWeight: 'bold',
}

const filterSelect = {
  width: '100%',
  padding: '9px 10px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F5F0E8',
  color: '#1A1A1A',
  fontSize: '13px',
  cursor: 'pointer',
  boxSizing: 'border-box',
}

const clearBtn = {
  backgroundColor: 'transparent',
  border: '1px solid #E0D5C5',
  color: '#6B5B4E',
  padding: '9px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
}

const resultCount = {
  color: '#6B5B4E',
  fontSize: '13px',
  marginBottom: '14px',
}

const tag = {
  backgroundColor: '#F5F0E8',
  color: '#C17F3E',
  padding: '3px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  border: '1px solid #E0D5C5',
  fontWeight: 'bold',
}

const backBtn = {
  backgroundColor: colors.card,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '9px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  marginBottom: '20px',
  display: 'inline-block',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'all 0.2s ease',
}

const primaryBtn = {
  backgroundColor: '#2C1810',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
  border: 'none',
  cursor: 'pointer',
}

const accentBtn = {
  backgroundColor: '#C17F3E',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const blueBtn = {
  backgroundColor: '#3F51B5',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const linkedInBtn = {
  backgroundColor: '#0077B5',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
  border: 'none',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
}

const messageBtn = {
  backgroundColor: '#C17F3E',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
}

const avatar = (size) => ({
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  color: 'white',
  flexShrink: 0,
})

const typeBadge = (type) => ({
  backgroundColor: type === 'bachelor' ? '#E8F0FE' : '#E8F5E9',
  color: type === 'bachelor' ? '#3F51B5' : '#2C7A4B',
  padding: '2px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
})

const favBtnStyle = (saved) => ({
  padding: '8px 14px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  backgroundColor: saved ? '#FFF3E0' : '#F5F0E8',
  color: saved ? '#E65100' : '#6B5B4E',
})

const favBtnSmall = (saved) => ({
  padding: '6px 12px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 'bold',
  backgroundColor: saved ? '#FFF3E0' : '#F5F0E8',
  color: saved ? '#E65100' : '#6B5B4E',
})

export default StudentSearchPage
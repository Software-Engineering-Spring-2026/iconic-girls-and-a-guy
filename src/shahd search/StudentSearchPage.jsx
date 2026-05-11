import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import StudentSidebar from '../components/StudentSidebar'
import colors from '../colors'
import { allProjects, allPortfolios, allInstructors, allCourses, allMajors } from '../data/searchDummyData'

const allSkills = [
  'React', 'Node.js', 'MongoDB', 'Python', 'Java', 'MySQL',
  'TensorFlow', 'Flask', 'C++', 'Arduino', 'IoT', 'Vue.js',
  'Firebase', 'Solidity', 'Web3.js', 'Spring Boot', 'NLP', 'UI/UX Design',
  'Blockchain', 'UI/UX Design'
]

const avatarColors = ['#C17F3E', '#2C7A4B', '#3F51B5', '#8E44AD', '#C0392B', '#16A085']

const getInitials = (name = '') =>
  name
    .replace('Dr. ', '')
    .replace('Eng. ', '')
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

const renderStars = (rating = 0) =>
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
    e?.stopPropagation()

    const updated = favProjectIds.includes(id)
      ? favProjectIds.filter(f => f !== id)
      : [...favProjectIds, id]

    setFavProjectIds(updated)
    localStorage.setItem('student_fav_projects', JSON.stringify(updated))
  }

  const toggleFavPortfolio = (e, id) => {
    e?.stopPropagation()

    const updated = favPortfolioIds.includes(id)
      ? favPortfolioIds.filter(f => f !== id)
      : [...favPortfolioIds, id]

    setFavPortfolioIds(updated)
    localStorage.setItem('student_fav_portfolios', JSON.stringify(updated))
  }

  const startMessageWithPortfolio = (portfolio) => {
    if (!portfolio || isOwnPortfolio(portfolio)) return

    navigate('/messages', {
      state: {
        startChatWith: {
          id: portfolio.id,
          name: portfolio.studentName,
          email: portfolio.email,
          role: 'Student',
          avatar: getInitials(portfolio.studentName),
          firstMessage: `Hi ${portfolio.studentName}, I saw your portfolio and wanted to connect.`,
        },
        returnTo: '/student/search',
        returnLabel: 'Back to Search',
      },
    })
  }

  const startMessageWithInstructor = (instructor) => {
    if (!instructor) return

    navigate('/messages', {
      state: {
        startChatWith: {
          id: instructor.id,
          name: instructor.name,
          email: instructor.email,
          role: 'Course Instructor',
          avatar: getInitials(instructor.name),
          firstMessage: `Hi ${instructor.name}, I wanted to connect with you about your courses.`,
        },
        returnTo: '/student/search',
        returnLabel: 'Back to Search',
      },
    })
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
                padding: 0,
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
          {...backButtonEvents}
        >
          ← Back to Results
        </button>

        <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <h1 style={{ color: colors.primary, margin: 0, fontSize: '24px' }}>{selectedProject.title}</h1>
                <span style={typeBadge(selectedProject.type)}>
                  {selectedProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}
                </span>
              </div>
              <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '14px' }}>
                {selectedProject.course} • by {selectedProject.studentName}
              </p>
              <p style={{ color: colors.text, margin: '0 0 12px 0', fontSize: '14px', lineHeight: 1.6 }}>
                {selectedProject.description}
              </p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {selectedProject.programmingLanguages.map((lang, i) => (
                  <span key={i} style={tag}>{lang}</span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              {selectedProject.rating > 0 && (
                <>
                  <div style={{ color: '#F5A623', fontSize: '20px' }}>{renderStars(selectedProject.rating)}</div>
                  <div style={{ color: colors.secondaryText, fontSize: '13px' }}>{selectedProject.rating}/5</div>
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid ' + colors.border }}>
            {[
              ['Course', selectedProject.course],
              ['Instructor', selectedProject.instructor],
              ['Student', selectedProject.studentName],
              ['Created', selectedProject.createdAt],
              ['Visibility', selectedProject.visibility || 'public'],
              ['Project Type', selectedProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'],
            ].map(([label, value], i) => (
              <div key={i} style={{ backgroundColor: colors.background, borderRadius: '8px', padding: '12px' }}>
                <div style={{ color: colors.secondaryText, fontSize: '11px', marginBottom: '4px', fontWeight: 'bold' }}>{label}</div>
                <div style={{ color: colors.primary, fontWeight: 'bold', fontSize: '13px' }}>{value}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid ' + colors.border, flexWrap: 'wrap' }}>
            {selectedProject.githubLink && (
              <a href={selectedProject.githubLink} target="_blank" rel="noreferrer" style={primaryBtn}>
                GitHub →
              </a>
            )}
            {selectedProject.demoVideo && (
              <a href={selectedProject.demoVideo} target="_blank" rel="noreferrer" style={accentBtn}>
                Demo →
              </a>
            )}
            {selectedProject.thesis && (
              <button style={blueBtn}>Download Thesis</button>
            )}
          </div>
        </div>
      </>
    )
  }

  if (selectedPortfolio) {
    const portfolioProjects = allProjects.filter(
      p =>
        p.studentName === selectedPortfolio.studentName ||
        p.studentEmail === selectedPortfolio.email
    )

    const ownPortfolio = isOwnPortfolio(selectedPortfolio)

    return layout(
      <>
        <button
          onClick={() => setSelectedPortfolio(null)}
          style={backBtn}
          {...backButtonEvents}
        >
          ← Back to Results
        </button>

        <div style={{ maxWidth: '900px' }}>
          <div style={{ ...card, padding: 0, overflow: 'hidden', marginBottom: '16px' }}>
            <div style={portfolioCover} />

            <div style={{ padding: '0 30px 25px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', marginTop: '-45px' }}>
                  {selectedPortfolio.photo ? (
                    <img src={selectedPortfolio.photo} alt="Profile" style={portfolioPhoto} />
                  ) : (
                    <div style={{ ...portfolioAvatarLarge, backgroundColor: avatarColors[selectedPortfolio.id % avatarColors.length] }}>
                      {getInitials(selectedPortfolio.studentName)}
                    </div>
                  )}
                </div>

                {!ownPortfolio && (
                  <button
                    onClick={(e) => toggleFavPortfolio(e, selectedPortfolio.id)}
                    style={favBtnStyle(favPortfolioIds.includes(selectedPortfolio.id))}
                  >
                    {favPortfolioIds.includes(selectedPortfolio.id) ? '♥ Saved' : '♡ Save to Favorites'}
                  </button>
                )}
              </div>

              <h2 style={{ color: colors.primary, margin: '0 0 3px 0', fontSize: '22px', fontWeight: 'bold' }}>
                {selectedPortfolio.studentName}
              </h2>

              <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '14px', fontWeight: '500' }}>
                {selectedPortfolio.major || 'No major added'}
              </p>

              <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>
                {selectedPortfolio.email} • German University in Cairo
              </p>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
                {selectedPortfolio.linkedIn && (
                  <a href={selectedPortfolio.linkedIn} target="_blank" rel="noreferrer" style={linkedInBtn}>
                    LinkedIn Profile →
                  </a>
                )}

                {!ownPortfolio && (
                  <button onClick={() => startMessageWithPortfolio(selectedPortfolio)} style={messageBtn}>
                    Send Message
                  </button>
                )}
              </div>
            </div>
          </div>

          <div style={{ ...card, marginBottom: '16px', padding: '25px 30px' }}>
            <h3 style={sectionHeading}>About</h3>
            <p style={{ color: selectedPortfolio.bio ? colors.text : colors.secondaryText, margin: 0, fontSize: '14px', lineHeight: '1.6', fontStyle: selectedPortfolio.bio ? 'normal' : 'italic' }}>
              {selectedPortfolio.bio || 'No bio added yet'}
            </p>
          </div>

          <div style={{ ...card, marginBottom: '16px', padding: '25px 30px' }}>
            <h3 style={sectionHeading}>Skills</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {selectedPortfolio.skills && selectedPortfolio.skills.length > 0 ? (
                selectedPortfolio.skills.map((skill, i) => (
                  <span key={i} style={profileSkillTag}>{skill}</span>
                ))
              ) : (
                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>
                  No skills added yet
                </p>
              )}
            </div>
          </div>

          <div style={{ ...card, padding: '25px 30px' }}>
            <h3 style={{ ...sectionHeading, marginBottom: '20px' }}>
              Featured Projects
              <span style={{ color: colors.secondaryText, fontWeight: 'normal', fontSize: '14px', marginLeft: '8px' }}>
                ({portfolioProjects.length})
              </span>
            </h3>

            {portfolioProjects.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 0', borderTop: '1px solid ' + colors.border }}>
                <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>No featured projects yet</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {portfolioProjects.map((project) => (
                  <div key={project.id} style={portfolioProjectRow}>
                    <div onClick={() => setSelectedProject(project)} style={{ cursor: 'pointer', flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                        <h4 style={{ color: colors.primary, margin: 0, fontSize: '15px', fontWeight: 'bold' }}>
                          {project.title}
                        </h4>

                        {project.type === 'bachelor' && (
                          <span style={{ backgroundColor: '#EDE7F6', color: '#4527A0', padding: '1px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>
                            Bachelor
                          </span>
                        )}

                        {project.rating > 0 && (
                          <span style={{ color: colors.accent, fontSize: '13px', fontWeight: 'bold' }}>
                            ⭐ {project.rating}/5
                          </span>
                        )}
                      </div>

                      <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '12px' }}>
                        {project.course}
                      </p>

                      <p style={{ color: colors.text, margin: '0 0 10px 0', fontSize: '13px', lineHeight: '1.5' }}>
                        {project.description}
                      </p>

                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                        {project.programmingLanguages.map((lang, i) => (
                          <span key={i} style={smallTechTag}>{lang}</span>
                        ))}

                        {project.githubLink && (
                          <a href={project.githubLink} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={inlineLink}>
                            GitHub →
                          </a>
                        )}

                        {project.demoVideo && (
                          <a href={project.demoVideo} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={inlineLink}>
                            Demo →
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Completed Internships */}
          <div style={{ ...card, padding: '25px 30px' }}>
            <h3 style={{ ...sectionHeading, marginBottom: '20px' }}>
              Completed Internships
              <span style={{ color: colors.secondaryText, fontWeight: 'normal', fontSize: '14px', marginLeft: '8px' }}>
                ({(selectedPortfolio.completedInternships || []).length})
              </span>
            </h3>
            {(selectedPortfolio.completedInternships || []).length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px 0', borderTop: '1px solid ' + colors.border }}>
                <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0, fontStyle: 'italic' }}>No completed internships yet</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {(selectedPortfolio.completedInternships || []).map((internship) => (
                  <div key={internship.id} style={{ padding: '16px 0', borderTop: '1px solid ' + colors.border }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <h4 style={{ color: colors.primary, margin: '0 0 3px 0', fontSize: '15px', fontWeight: 'bold' }}>{internship.title}</h4>
                        <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>{internship.company} · {internship.duration} · {internship.year}</p>
                      </div>
                      <span style={{ backgroundColor: '#E8F5E9', color: '#2C7A4B', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', flexShrink: 0 }}>
                        Completed
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {internship.skills.map((skill, i) => (
                        <span key={i} style={profileSkillTag}>{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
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
              <div style={{ ...instructorLargeAvatar, backgroundColor: avatarColors[selectedInstructorDetail.id % avatarColors.length] }}>
                {getInitials(selectedInstructorDetail.name)}
              </div>

              <div style={{ flex: 1, marginTop: '55px' }}>
                <h1 style={instructorProfileName}>{selectedInstructorDetail.name}</h1>
                <p style={instructorProfileRole}>Course Instructor</p>
                <p style={instructorProfileEmail}>{selectedInstructorDetail.email}</p>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
                  <button
                    onClick={() => startMessageWithInstructor(selectedInstructorDetail)}
                    style={messageBtn}
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div style={instructorProfileSection}>
            <h3 style={instructorSectionTitle}>Biography</h3>
            <p style={instructorSectionText}>{selectedInstructorDetail.bio}</p>
          </div>

          <div style={instructorProfileSection}>
            <h3 style={instructorSectionTitle}>Research Interests</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {selectedInstructorDetail.researchInterests.map((interest, i) => (
                <span key={i} style={tag}>{interest}</span>
              ))}
            </div>
          </div>

          <div style={instructorProfileSection}>
            <h3 style={instructorSectionTitle}>Education Background</h3>
            <p style={instructorSectionText}>{selectedInstructorDetail.education}</p>
          </div>

          <div style={instructorProfileSection}>
            <h3 style={instructorSectionTitle}>Linked Courses ({selectedInstructorDetail.courses.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {selectedInstructorDetail.courses.map((course, i) => (
                <div key={i} style={instructorLinkedCourseItem}>
                  <div>
                    <p style={instructorCourseName}>{course}</p>
                    <p style={instructorCourseSubtitle}>Course instructor / supervisor</p>
                  </div>
                  <span style={instructorLinkedBadge}>Linked</span>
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
            style={tabButton(activeTab === key)}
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
            <FilterSelect label="COURSE" value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)} options={allCourses} defaultLabel="All Courses" />
            <FilterSelect label="INSTRUCTOR" value={selectedInstructor} onChange={e => setSelectedInstructor(e.target.value)} options={instructorNames} defaultLabel="All Instructors" />
            <FilterDate label="FROM" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
            <FilterDate label="TO" value={dateTo} onChange={e => setDateTo(e.target.value)} />
            <div style={filterItem}>
              <label style={filterLabel}>SORT BY</label>
              <select value={projectSort} onChange={e => setProjectSort(e.target.value)} style={filterSelect}>
                <option value="date_desc">Newest First</option>
                <option value="date_asc">Oldest First</option>
                <option value="rating_desc">Highest Rated</option>
                <option value="rating_asc">Lowest Rated</option>
              </select>
            </div>

            <button onClick={() => { setProjectQuery(''); setSelectedCourse(''); setSelectedInstructor(''); setDateFrom(''); setDateTo(''); setProjectSort('date_desc') }} style={clearBtn}>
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
                <ProjectCard key={project.id} project={project} saved={favProjectIds.includes(project.id)} onOpen={() => setSelectedProject(project)} onSave={(e) => toggleFavProject(e, project.id)} />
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
            <FilterSelect label="MAJOR" value={selectedMajor} onChange={e => setSelectedMajor(e.target.value)} options={allMajors} defaultLabel="All Majors" />
            <FilterSelect label="SKILL" value={selectedSkill} onChange={e => setSelectedSkill(e.target.value)} options={allSkills} defaultLabel="All Skills" />
            <div style={filterItem}>
              <label style={filterLabel}>SORT BY</label>
              <select value={portfolioSort} onChange={e => setPortfolioSort(e.target.value)} style={filterSelect}>
                <option value="projects_desc">Most Projects</option>
                <option value="projects_asc">Least Projects</option>
              </select>
            </div>

            <button onClick={() => { setPortfolioQuery(''); setSelectedMajor(''); setSelectedSkill(''); setPortfolioSort('projects_desc') }} style={clearBtn}>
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
                <PortfolioCard
                  key={portfolio.id}
                  portfolio={portfolio}
                  saved={favPortfolioIds.includes(portfolio.id)}
                  own={isOwnPortfolio(portfolio)}
                  onOpen={() => setSelectedPortfolio(portfolio)}
                  onSave={(e) => toggleFavPortfolio(e, portfolio.id)}
                />
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'instructors' && (
        <>
          <input
            type="text"
            placeholder="Search by instructor name, email, or course... e.g. Dr. Sara Mohamed or Internet Applications"
            value={instructorQuery}
            onChange={e => setInstructorQuery(e.target.value)}
            style={searchInput}
          />

          <div style={filterBar}>
            <FilterSelect label="FILTER BY COURSE" value={selectedCourseFilter} onChange={e => setSelectedCourseFilter(e.target.value)} options={allCourses} defaultLabel="All Courses" />
            <button onClick={() => { setInstructorQuery(''); setSelectedCourseFilter('') }} style={clearBtn}>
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
                  <div style={{ ...avatar(52), backgroundColor: avatarColors[instructor.id % avatarColors.length], fontSize: '18px' }}>
                    {getInitials(instructor.name)}
                  </div>

                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: colors.primary, margin: '0 0 4px 0', fontSize: '15px' }}>{instructor.name}</h3>
                    <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>{instructor.email}</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {instructor.courses.map((course, i) => (
                        <span key={i} style={{ ...tag, color: course === 'Bachelor Project' ? '#3F51B5' : colors.accent, backgroundColor: course === 'Bachelor Project' ? '#E8F0FE' : colors.background }}>
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ color: colors.secondaryText, fontSize: '20px' }}>›</div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}

const FilterSelect = ({ label, value, onChange, options, defaultLabel }) => (
  <div style={filterItem}>
    <label style={filterLabel}>{label}</label>
    <select value={value} onChange={onChange} style={filterSelect}>
      <option value="">{defaultLabel}</option>
      {options.map((option, i) => (
        <option key={i} value={option}>{option}</option>
      ))}
    </select>
  </div>
)

const FilterDate = ({ label, value, onChange }) => (
  <div style={filterItem}>
    <label style={filterLabel}>{label}</label>
    <input type="date" value={value} onChange={onChange} style={filterSelect} />
  </div>
)

const ProjectCard = ({ project, saved, onOpen, onSave }) => (
  <div
    onClick={onOpen}
    style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : colors.accent}` }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'}
    onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'}
  >
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
        <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>{project.title}</h3>
        <span style={typeBadge(project.type)}>{project.type === 'bachelor' ? 'Bachelor' : 'Course'}</span>
      </div>
      <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>
        {project.course} · {project.instructor} · {project.studentName}
      </p>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {project.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}
      </div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', marginLeft: '16px', flexShrink: 0 }}>
      <div style={{ color: '#F5A623' }}>{renderStars(project.rating)}</div>
      <div style={{ color: colors.secondaryText, fontSize: '12px' }}>{project.rating}/5</div>
      <div style={{ color: colors.secondaryText, fontSize: '12px' }}>{project.createdAt}</div>
      <button onClick={onSave} style={favBtnSmall(saved)}>{saved ? '♥ Saved' : '♡ Save'}</button>
    </div>
  </div>
)

const PortfolioCard = ({ portfolio, saved, own, onOpen, onSave }) => (
  <div
    onClick={onOpen}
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
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
      <div style={{ ...avatar(48), backgroundColor: avatarColors[portfolio.id % avatarColors.length], fontSize: '16px' }}>
        {getInitials(portfolio.studentName)}
      </div>

      <div>
        <h3 style={{ color: colors.primary, margin: '0 0 2px 0', fontSize: '14px' }}>{portfolio.studentName}</h3>
        <p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>{portfolio.major}</p>
      </div>
    </div>

    <div style={projectCountBox}>
      <span style={{ color: colors.secondaryText, fontSize: '13px' }}>Projects</span>
      <span style={{ color: colors.accent, fontWeight: 'bold' }}>{portfolio.projectCount}</span>
    </div>

    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
      {portfolio.skills.slice(0, 3).map((skill, i) => <span key={i} style={tag}>{skill}</span>)}
      {portfolio.skills.length > 3 && <span style={{ color: colors.secondaryText, fontSize: '11px' }}>+{portfolio.skills.length - 3}</span>}
    </div>

    {!own && (
      <button onClick={onSave} style={{ ...favBtnSmall(saved), width: '100%' }}>
        {saved ? '♥ Saved to Favorites' : '♡ Save to Favorites'}
      </button>
    )}
  </div>
)

const EmptyState = () => (
  <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
    <h3 style={{ color: colors.primary, margin: '0 0 8px 0' }}>No results found</h3>
    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px' }}>Try adjusting your search or filters</p>
  </div>
)

const card = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'box-shadow 0.2s, transform 0.2s',
}

const searchInput = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: '10px',
  border: '1px solid ' + colors.border,
  backgroundColor: colors.card,
  fontSize: '15px',
  color: colors.text,
  outline: 'none',
  boxSizing: 'border-box',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  marginBottom: '16px',
}

const filterBar = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '18px',
  marginBottom: '18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  display: 'flex',
  gap: '14px',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
}

const filterItem = { flex: '1', minWidth: '130px' }

const filterLabel = {
  display: 'block',
  color: colors.secondaryText,
  fontSize: '11px',
  marginBottom: '5px',
  fontWeight: 'bold',
}

const filterSelect = {
  width: '100%',
  padding: '9px 10px',
  borderRadius: '8px',
  border: '1px solid ' + colors.border,
  backgroundColor: colors.background,
  color: colors.text,
  fontSize: '13px',
  cursor: 'pointer',
  boxSizing: 'border-box',
}

const clearBtn = {
  backgroundColor: 'transparent',
  border: '1px solid ' + colors.border,
  color: colors.secondaryText,
  padding: '9px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
}

const resultCount = {
  color: colors.secondaryText,
  fontSize: '13px',
  marginBottom: '14px',
}

const tag = {
  backgroundColor: colors.background,
  color: colors.accent,
  padding: '3px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  border: '1px solid ' + colors.border,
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
  backgroundColor: colors.primary,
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
  backgroundColor: colors.accent,
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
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
  backgroundColor: colors.accent,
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
  border: '1px solid ' + colors.border,
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
  backgroundColor: saved ? '#FFF3E0' : colors.background,
  color: saved ? '#E65100' : colors.secondaryText,
})

const favBtnSmall = (saved) => ({
  padding: '6px 12px',
  borderRadius: '8px',
  border: '1px solid ' + colors.border,
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 'bold',
  backgroundColor: saved ? '#FFF3E0' : colors.background,
  color: saved ? '#E65100' : colors.secondaryText,
})

const tabButton = (active) => ({
  padding: '10px 24px',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  backgroundColor: active ? colors.primary : colors.card,
  color: active ? 'white' : colors.secondaryText,
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
})

const portfolioCover = {
  height: '130px',
  background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
}

const portfolioPhoto = {
  width: '90px',
  height: '90px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '4px solid ' + colors.card,
}

const portfolioAvatarLarge = {
  width: '90px',
  height: '90px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '32px',
  fontWeight: 'bold',
  color: 'white',
  border: '4px solid ' + colors.card,
}

const sectionHeading = {
  color: colors.primary,
  margin: '0 0 12px 0',
  fontSize: '16px',
  fontWeight: 'bold',
}

const profileSkillTag = {
  backgroundColor: colors.background,
  color: colors.primary,
  padding: '5px 14px',
  borderRadius: '20px',
  fontSize: '13px',
  border: '1px solid ' + colors.border,
  fontWeight: '500',
}

const portfolioProjectRow = {
  padding: '18px 0',
  borderTop: '1px solid ' + colors.border,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '20px',
}

const smallTechTag = {
  backgroundColor: colors.background,
  color: colors.secondaryText,
  padding: '2px 10px',
  borderRadius: '12px',
  fontSize: '12px',
  border: '1px solid ' + colors.border,
}

const inlineLink = {
  color: colors.accent,
  fontSize: '12px',
  fontWeight: 'bold',
  textDecoration: 'none',
  marginLeft: '4px',
}

const projectCountBox = {
  backgroundColor: colors.background,
  borderRadius: '8px',
  padding: '8px 12px',
  marginBottom: '12px',
  display: 'flex',
  justifyContent: 'space-between',
}

const instructorProfileHeaderCard = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  overflow: 'hidden',
  marginBottom: '16px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const instructorCoverBar = {
  height: '120px',
  background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
}

const instructorProfileMain = {
  padding: '0 30px 25px',
  display: 'flex',
  gap: '20px',
  alignItems: 'flex-start',
}

const instructorLargeAvatar = {
  width: '90px',
  height: '90px',
  borderRadius: '50%',
  border: '4px solid ' + colors.card,
  marginTop: '-45px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  fontSize: '28px',
  fontWeight: 'bold',
  flexShrink: 0,
}

const instructorProfileName = {
  color: colors.primary,
  fontSize: '24px',
  margin: '0 0 4px 0',
}

const instructorProfileRole = {
  color: colors.accent,
  margin: '0 0 4px 0',
  fontSize: '14px',
  fontWeight: 'bold',
}

const instructorProfileEmail = {
  color: colors.secondaryText,
  margin: 0,
  fontSize: '13px',
}

const instructorProfileSection = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '25px 30px',
  marginBottom: '16px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
}

const instructorSectionTitle = {
  color: colors.primary,
  margin: '0 0 12px 0',
  fontSize: '16px',
}

const instructorSectionText = {
  color: colors.text,
  margin: 0,
  fontSize: '14px',
  lineHeight: '1.6',
}

const instructorLinkedCourseItem = {
  backgroundColor: colors.background,
  borderRadius: '10px',
  padding: '14px 16px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '14px',
}

const instructorCourseName = {
  color: colors.primary,
  margin: '0 0 3px 0',
  fontSize: '14px',
  fontWeight: 'bold',
}

const instructorCourseSubtitle = {
  color: colors.secondaryText,
  margin: 0,
  fontSize: '12px',
}

const instructorLinkedBadge = {
  backgroundColor: '#E8F5E9',
  color: '#2C7A4B',
  padding: '3px 10px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
}

export default StudentSearchPage

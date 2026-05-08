import { useState } from 'react'
import { allProjects, allPortfolios, allInstructors, allCourses, allMajors } from '../data/searchDummyData'

const allSkills = ['React', 'Node.js', 'MongoDB', 'Python', 'Java', 'MySQL', 'TensorFlow', 'Flask', 'C++', 'Arduino', 'IoT', 'Vue.js', 'Firebase', 'Solidity', 'Web3.js', 'Spring Boot', 'NLP', 'UI/UX Design']
const avatarColors = ['#C17F3E', '#2C7A4B', '#3F51B5', '#8E44AD', '#C0392B', '#16A085']
const getInitials = (name) => name.replace('Dr. ', '').replace('Eng. ', '').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
const renderStars = (rating) => '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))

function InstructorSearchPage() {
  const [selectedSection, setSelectedSection] = useState('Search')
  const [activeTab, setActiveTab] = useState('projects')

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

  const instructorNames = allInstructors.map(i => i.name)

  const filteredProjects = allProjects
    .filter(p => {
      const matchesSearch = projectQuery === '' || p.title.toLowerCase().includes(projectQuery.toLowerCase())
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
      const matchesSearch = portfolioQuery === '' || p.studentName.toLowerCase().includes(portfolioQuery.toLowerCase()) || p.email.toLowerCase().includes(portfolioQuery.toLowerCase())
      const matchesMajor = selectedMajor === '' || p.major === selectedMajor
      const matchesSkill = selectedSkill === '' || p.skills.includes(selectedSkill)
      return matchesSearch && matchesMajor && matchesSkill
    })
    .sort((a, b) => portfolioSort === 'projects_desc' ? b.projectCount - a.projectCount : a.projectCount - b.projectCount)

  const filteredInstructors = allInstructors.filter(inst => {
    const matchesSearch = instructorQuery === '' || inst.name.toLowerCase().includes(instructorQuery.toLowerCase())
    const matchesCourse = selectedCourseFilter === '' || inst.courses.includes(selectedCourseFilter)
    return matchesSearch && matchesCourse
  })

  // Instructor sidebar menu — same pattern as Admin
  const menuItems = ['Home', 'My Courses', 'My Projects', 'Students', 'Feedback', 'Search', 'Notifications']

  const layout = (children) => (
    <div style={pageStyle}>
      <div style={sidebarStyle}>
        <h1 style={logoStyle}>GUCHub</h1>
        <div style={instrBoxStyle}>
          <div style={avatarStyle}>I</div>
          <div><div style={instrNameStyle}>Instructor</div><div style={instrRoleStyle}>Course Instructor</div></div>
        </div>
        <div style={menuStyle}>
          {menuItems.map(item => (
            <div key={item} onClick={() => setSelectedSection(item)} style={selectedSection === item ? menuItemActiveStyle : menuItemStyle}>{item}</div>
          ))}
        </div>
      </div>
      <div style={mainStyle}>
        <div style={topBarStyle}></div>
        {children}
      </div>
    </div>
  )

  if (selectedProject) return layout(
    <>
      <button onClick={() => setSelectedProject(null)} style={backBtn}>← Back to Results</button>
      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <h1 style={titleStyle}>{selectedProject.title}</h1>
            <span style={typeBadge(selectedProject.type)}>{selectedProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#F5A623', fontSize: '20px' }}>{renderStars(selectedProject.rating)}</div>
            <div style={{ color: '#8A7B6F', fontSize: '13px' }}>{selectedProject.rating}/5</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
          {[['Course', selectedProject.course], ['Instructor', selectedProject.instructor], ['Student', selectedProject.studentName], ['Created', selectedProject.createdAt]].map(([label, value], i) => (
            <div key={i} style={{ backgroundColor: '#F8F4EE', borderRadius: '8px', padding: '12px' }}>
              <div style={{ color: '#8A7B6F', fontSize: '11px', marginBottom: '4px' }}>{label}</div>
              <div style={{ color: '#4B3A2F', fontWeight: 'bold', fontSize: '13px' }}>{value}</div>
            </div>
          ))}
        </div>
        <p style={{ color: '#6B5B4E', fontSize: '14px', lineHeight: '1.7', marginBottom: '16px' }}>{selectedProject.description}</p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {selectedProject.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {selectedProject.githubLink && <a href={selectedProject.githubLink} target="_blank" rel="noreferrer" style={darkLinkBtn}>GitHub →</a>}
          {selectedProject.demoVideo && <a href={selectedProject.demoVideo} target="_blank" rel="noreferrer" style={accentLinkBtn}>Demo →</a>}
          {selectedProject.thesis && <button style={blueBtn}>Download Thesis</button>}
        </div>
      </div>
    </>
  )

  if (selectedPortfolio) return layout(
    <>
      <button onClick={() => setSelectedPortfolio(null)} style={backBtn}>← Back to Results</button>
      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
          <div style={{ ...ac(80), backgroundColor: avatarColors[selectedPortfolio.id % avatarColors.length], fontSize: '28px' }}>{getInitials(selectedPortfolio.studentName)}</div>
          <div>
            <h1 style={titleStyle}>{selectedPortfolio.studentName}</h1>
            <p style={{ color: '#8A7B6F', margin: '4px 0', fontSize: '14px' }}>{selectedPortfolio.email}</p>
            <p style={{ color: '#C17F3E', margin: 0, fontWeight: 'bold', fontSize: '14px' }}>{selectedPortfolio.major}</p>
          </div>
        </div>
        <p style={{ color: '#6B5B4E', fontSize: '14px', lineHeight: '1.7', marginBottom: '16px' }}>{selectedPortfolio.bio}</p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {selectedPortfolio.skills.map((skill, i) => <span key={i} style={tag}>{skill}</span>)}
        </div>
        {selectedPortfolio.linkedIn && <a href={selectedPortfolio.linkedIn} target="_blank" rel="noreferrer" style={{ ...darkLinkBtn, backgroundColor: '#0077B5' }}>LinkedIn →</a>}
      </div>
    </>
  )

  if (selectedInstructorDetail) return layout(
    <>
      <button onClick={() => setSelectedInstructorDetail(null)} style={backBtn}>← Back to Results</button>
      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
          <div style={{ ...ac(80), backgroundColor: avatarColors[selectedInstructorDetail.id % avatarColors.length], fontSize: '26px' }}>{getInitials(selectedInstructorDetail.name)}</div>
          <div>
            <h1 style={titleStyle}>{selectedInstructorDetail.name}</h1>
            <p style={{ color: '#8A7B6F', margin: '4px 0', fontSize: '14px' }}>{selectedInstructorDetail.email}</p>
            <p style={{ color: '#C17F3E', margin: 0, fontSize: '13px' }}>{selectedInstructorDetail.education}</p>
          </div>
        </div>
        <p style={{ color: '#6B5B4E', fontSize: '14px', lineHeight: '1.7', marginBottom: '16px' }}>{selectedInstructorDetail.bio}</p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {selectedInstructorDetail.courses.map((course, i) => (
            <div key={i} style={{ backgroundColor: course === 'Bachelor Project' ? '#E8F0FE' : '#F8F4EE', border: `1px solid ${course === 'Bachelor Project' ? '#3F51B5' : '#E0D5C5'}`, color: course === 'Bachelor Project' ? '#3F51B5' : '#4B3A2F', padding: '6px 14px', borderRadius: '8px', fontSize: '13px', fontWeight: 'bold' }}>{course}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {selectedInstructorDetail.researchInterests.map((interest, i) => <span key={i} style={tag}>{interest}</span>)}
        </div>
      </div>
    </>
  )

  return layout(
    <>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={titleStyle}>Search</h1>
        <p style={{ color: '#8A7B6F', fontSize: '15px', marginTop: '6px' }}>Search projects, student portfolios, and other instructors</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {[['projects', 'Projects'], ['portfolios', 'Portfolios'], ['instructors', 'Instructors']].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)} style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', backgroundColor: activeTab === key ? '#2C1810' : '#FFFFFF', color: activeTab === key ? 'white' : '#8A7B6F', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>{label}</button>
        ))}
      </div>

      {activeTab === 'projects' && (
        <>
          <input type="text" placeholder="Search by project title..." value={projectQuery} onChange={e => setProjectQuery(e.target.value)} style={si} />
          <div style={fb}>
            <div style={fi}><label style={fl}>COURSE</label><select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)} style={fs}><option value="">All Courses</option>{allCourses.map((c, i) => <option key={i} value={c}>{c}</option>)}</select></div>
            <div style={fi}><label style={fl}>INSTRUCTOR</label><select value={selectedInstructor} onChange={e => setSelectedInstructor(e.target.value)} style={fs}><option value="">All Instructors</option>{instructorNames.map((n, i) => <option key={i} value={n}>{n}</option>)}</select></div>
            <div style={fi}><label style={fl}>FROM</label><input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={fs} /></div>
            <div style={fi}><label style={fl}>TO</label><input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={fs} /></div>
            <div style={fi}><label style={fl}>SORT BY</label><select value={projectSort} onChange={e => setProjectSort(e.target.value)} style={fs}><option value="date_desc">Newest First</option><option value="date_asc">Oldest First</option><option value="rating_desc">Highest Rated</option><option value="rating_asc">Lowest Rated</option></select></div>
            <button onClick={() => { setProjectQuery(''); setSelectedCourse(''); setSelectedInstructor(''); setDateFrom(''); setDateTo(''); setProjectSort('date_desc') }} style={cb}>Clear</button>
          </div>
          <p style={rc}><strong>{filteredProjects.length}</strong> project{filteredProjects.length !== 1 ? 's' : ''} found</p>
          {filteredProjects.length === 0 ? <EmptyState /> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredProjects.map(project => (
                <div key={project.id} onClick={() => setSelectedProject(project)}
                  style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : '#C17F3E'}` }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <h3 style={{ color: '#4B3A2F', margin: 0, fontSize: '15px' }}>{project.title}</h3>
                      <span style={typeBadge(project.type)}>{project.type === 'bachelor' ? 'Bachelor' : 'Course'}</span>
                    </div>
                    <p style={{ color: '#8A7B6F', margin: '0 0 8px 0', fontSize: '13px' }}>{project.course} · {project.studentName}</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>{project.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}</div>
                  </div>
                  <div style={{ textAlign: 'right', marginLeft: '16px', flexShrink: 0 }}>
                    <div style={{ color: '#F5A623' }}>{renderStars(project.rating)}</div>
                    <div style={{ color: '#8A7B6F', fontSize: '12px' }}>{project.createdAt}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'portfolios' && (
        <>
          <input type="text" placeholder="Search by student name or email..." value={portfolioQuery} onChange={e => setPortfolioQuery(e.target.value)} style={si} />
          <div style={fb}>
            <div style={fi}><label style={fl}>MAJOR</label><select value={selectedMajor} onChange={e => setSelectedMajor(e.target.value)} style={fs}><option value="">All Majors</option>{allMajors.map((m, i) => <option key={i} value={m}>{m}</option>)}</select></div>
            <div style={fi}><label style={fl}>SKILL</label><select value={selectedSkill} onChange={e => setSelectedSkill(e.target.value)} style={fs}><option value="">All Skills</option>{allSkills.map((s, i) => <option key={i} value={s}>{s}</option>)}</select></div>
            <div style={fi}><label style={fl}>SORT BY</label><select value={portfolioSort} onChange={e => setPortfolioSort(e.target.value)} style={fs}><option value="projects_desc">Most Projects</option><option value="projects_asc">Least Projects</option></select></div>
            <button onClick={() => { setPortfolioQuery(''); setSelectedMajor(''); setSelectedSkill(''); setPortfolioSort('projects_desc') }} style={cb}>Clear</button>
          </div>
          <p style={rc}><strong>{filteredPortfolios.length}</strong> portfolio{filteredPortfolios.length !== 1 ? 's' : ''} found</p>
          {filteredPortfolios.length === 0 ? <EmptyState /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {filteredPortfolios.map(portfolio => (
                <div key={portfolio.id} onClick={() => setSelectedPortfolio(portfolio)}
                  style={{ ...card, cursor: 'pointer' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div style={{ ...ac(48), backgroundColor: avatarColors[portfolio.id % avatarColors.length], fontSize: '16px' }}>{getInitials(portfolio.studentName)}</div>
                    <div>
                      <h3 style={{ color: '#4B3A2F', margin: '0 0 2px 0', fontSize: '14px' }}>{portfolio.studentName}</h3>
                      <p style={{ color: '#8A7B6F', margin: 0, fontSize: '11px' }}>{portfolio.major}</p>
                    </div>
                  </div>
                  <div style={{ backgroundColor: '#F8F4EE', borderRadius: '8px', padding: '8px 12px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#8A7B6F', fontSize: '13px' }}>Projects</span>
                    <span style={{ color: '#C17F3E', fontWeight: 'bold' }}>{portfolio.projectCount}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                    {portfolio.skills.slice(0, 3).map((skill, i) => <span key={i} style={tag}>{skill}</span>)}
                    {portfolio.skills.length > 3 && <span style={{ color: '#8A7B6F', fontSize: '11px' }}>+{portfolio.skills.length - 3}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'instructors' && (
        <>
          <input type="text" placeholder="Search by instructor name..." value={instructorQuery} onChange={e => setInstructorQuery(e.target.value)} style={si} />
          <div style={fb}>
            <div style={fi}><label style={fl}>COURSE</label><select value={selectedCourseFilter} onChange={e => setSelectedCourseFilter(e.target.value)} style={fs}><option value="">All Courses</option>{allCourses.map((c, i) => <option key={i} value={c}>{c}</option>)}</select></div>
            <button onClick={() => { setInstructorQuery(''); setSelectedCourseFilter('') }} style={cb}>Clear</button>
          </div>
          <p style={rc}><strong>{filteredInstructors.length}</strong> instructor{filteredInstructors.length !== 1 ? 's' : ''} found</p>
          {filteredInstructors.length === 0 ? <EmptyState /> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredInstructors.map(instructor => (
                <div key={instructor.id} onClick={() => setSelectedInstructorDetail(instructor)}
                  style={{ ...card, display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'}
                >
                  <div style={{ ...ac(52), backgroundColor: avatarColors[instructor.id % avatarColors.length], fontSize: '18px' }}>{getInitials(instructor.name)}</div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: '#4B3A2F', margin: '0 0 4px 0', fontSize: '15px' }}>{instructor.name}</h3>
                    <p style={{ color: '#8A7B6F', margin: '0 0 8px 0', fontSize: '13px' }}>{instructor.email}</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {instructor.courses.map((course, i) => <span key={i} style={{ backgroundColor: '#F8F4EE', color: '#C17F3E', padding: '2px 8px', borderRadius: '20px', fontSize: '11px', border: '1px solid #E0D5C5', fontWeight: 'bold' }}>{course}</span>)}
                    </div>
                  </div>
                  <div style={{ color: '#8A7B6F', fontSize: '20px' }}>›</div>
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
  <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
    <h3 style={{ color: '#4B3A2F', margin: '0 0 8px 0' }}>No results found</h3>
    <p style={{ color: '#8A7B6F', margin: 0, fontSize: '14px' }}>Try adjusting your search or filters</p>
  </div>
)

const pageStyle = { minHeight: '100vh', display: 'flex', backgroundColor: '#F8F4EE' }
const sidebarStyle = { width: '250px', background: 'linear-gradient(180deg, #2C1810 0%, #1E120D 100%)', color: '#FFFFFF', padding: '24px 20px' }
const logoStyle = { color: '#C17F3E', fontSize: '42px', fontWeight: 'bold', marginBottom: '30px' }
const instrBoxStyle = { display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 0', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '20px' }
const avatarStyle = { width: '52px', height: '52px', borderRadius: '50%', backgroundColor: '#C17F3E', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '20px' }
const instrNameStyle = { fontSize: '18px', fontWeight: 'bold' }
const instrRoleStyle = { fontSize: '13px', color: '#D9C7B8' }
const menuStyle = { display: 'flex', flexDirection: 'column', gap: '8px' }
const menuItemStyle = { padding: '12px 14px', borderRadius: '10px', cursor: 'pointer', color: '#F3E9DF', fontSize: '15px' }
const menuItemActiveStyle = { ...menuItemStyle, backgroundColor: 'rgba(255,255,255,0.08)', color: '#FFFFFF', fontWeight: 'bold' }
const mainStyle = { flex: 1, padding: '24px 28px' }
const topBarStyle = { width: '100%', height: '18px', backgroundColor: '#4B4B4B', borderRadius: '6px', marginBottom: '22px' }
const titleStyle = { fontSize: '32px', color: '#4B3A2F', margin: 0 }
const card = { backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '22px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'box-shadow 0.2s, transform 0.2s', marginBottom: '16px' }
const si = { width: '100%', padding: '14px 18px', borderRadius: '10px', border: '1px solid #E0D5C5', backgroundColor: '#FFFFFF', fontSize: '15px', color: '#4B3A2F', outline: 'none', boxSizing: 'border-box', marginBottom: '16px' }
const fb = { backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '18px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'flex-end' }
const fi = { flex: '1', minWidth: '130px' }
const fl = { display: 'block', color: '#8A7B6F', fontSize: '11px', marginBottom: '5px', fontWeight: 'bold' }
const fs = { width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #E0D5C5', backgroundColor: '#F8F4EE', color: '#4B3A2F', fontSize: '13px', cursor: 'pointer', boxSizing: 'border-box' }
const cb = { backgroundColor: 'transparent', border: '1px solid #E0D5C5', color: '#8A7B6F', padding: '9px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }
const rc = { color: '#8A7B6F', fontSize: '13px', marginBottom: '14px' }
const tag = { backgroundColor: '#F8F4EE', color: '#C17F3E', padding: '3px 8px', borderRadius: '20px', fontSize: '11px', border: '1px solid #E0D5C5', fontWeight: 'bold' }
const backBtn = { backgroundColor: 'transparent', border: '1px solid #E0D5C5', color: '#4B3A2F', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', marginBottom: '20px', display: 'block' }
const darkLinkBtn = { backgroundColor: '#4B3A2F', color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'inline-block' }
const accentLinkBtn = { backgroundColor: '#C17F3E', color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'inline-block' }
const blueBtn = { backgroundColor: '#3F51B5', color: 'white', padding: '10px 18px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }
const typeBadge = (type) => ({ backgroundColor: type === 'bachelor' ? '#E8F0FE' : '#EAF6EA', color: type === 'bachelor' ? '#3F51B5' : '#2F6B3F', padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' })
const ac = (size) => ({ width: `${size}px`, height: `${size}px`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', flexShrink: 0 })

export default InstructorSearchPage
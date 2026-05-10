import { useState } from 'react'
import { useAuth } from '../AuthContext'
import StudentSidebar from '../components/StudentSidebar'
import colors from '../colors'

const dummyInternships = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'Microsoft',
    duration: '1 month',
    skills: 'React, JavaScript, CSS',
    languages: 'JavaScript, TypeScript',
    details: 'Build and improve user interfaces using React. Work with the design team to implement pixel-perfect UIs.',
    deadline: '2026-06-30',
    postedDate: '2026-04-01',
    status: 'Currently Hiring',
  },
  {
    id: 2,
    title: 'Backend Developer Intern',
    company: 'Valeo',
    duration: '2 months',
    skills: 'APIs, Databases, Backend',
    languages: 'Java, Spring Boot',
    details: 'Develop REST APIs and support backend services for automotive software systems.',
    deadline: '2026-07-15',
    postedDate: '2026-04-10',
    status: 'Currently Hiring',
  },
  {
    id: 3,
    title: 'Data Analyst Intern',
    company: 'IBM',
    duration: '3 months',
    skills: 'Data Analysis, SQL, Python',
    languages: 'Python, SQL',
    details: 'Analyze large datasets and create reports to help business decisions.',
    deadline: '2026-05-20',
    postedDate: '2026-03-15',
    status: 'Currently Hiring',
  },
  {
    id: 4,
    title: 'Mobile Developer Intern',
    company: 'Vodafone',
    duration: '1 month',
    skills: 'React Native, Mobile Development',
    languages: 'JavaScript, React Native',
    details: 'Build cross-platform mobile features for Vodafone customer applications.',
    deadline: '2026-06-01',
    postedDate: '2026-04-20',
    status: 'Currently Hiring',
  },
  {
    id: 5,
    title: 'AI Research Intern',
    company: 'Microsoft',
    duration: '3 months',
    skills: 'Machine Learning, Python, TensorFlow',
    languages: 'Python',
    details: 'Work with the AI team on NLP and computer vision research projects.',
    deadline: '2026-07-01',
    postedDate: '2026-04-25',
    status: 'Currently Hiring',
  },
  {
    id: 6,
    title: 'DevOps Intern',
    company: 'Orange',
    duration: '2 months',
    skills: 'Docker, Linux, CI/CD',
    languages: 'Bash, Python',
    details: 'Maintain and improve CI/CD pipelines and cloud infrastructure.',
    deadline: '2026-06-15',
    postedDate: '2026-03-28',
    status: 'Currently Hiring',
  },
]

const allCompanies = [...new Set(dummyInternships.map(i => i.company))]
const allDurations = [...new Set(dummyInternships.map(i => i.duration))]

function StudentInternshipsPage() {
  const { currentUser } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const [searchQuery, setSearchQuery] = useState('')
  const [filterCompany, setFilterCompany] = useState('')
  const [filterDuration, setFilterDuration] = useState('')
  const [sortBy, setSortBy] = useState('date_desc')

  const [selectedInternship, setSelectedInternship] = useState(null)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [coverLetterError, setCoverLetterError] = useState('')
  const [appliedIds, setAppliedIds] = useState(() => {
    return JSON.parse(localStorage.getItem('student_applied_internships') || '[]')
  })
  const [applySuccess, setApplySuccess] = useState(false)

  const [notifications, setNotifications] = useState(() => {
    return JSON.parse(localStorage.getItem('student_internship_notifications') || '[]')
  })

  const filtered = dummyInternships
    .filter(i => {
      const matchesSearch =
        searchQuery === '' ||
        i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.company.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCompany = filterCompany === '' || i.company === filterCompany
      const matchesDuration = filterDuration === '' || i.duration === filterDuration

      return matchesSearch && matchesCompany && matchesDuration
    })
    .sort((a, b) => {
      if (sortBy === 'date_desc') return new Date(b.postedDate) - new Date(a.postedDate)
      if (sortBy === 'date_asc') return new Date(a.postedDate) - new Date(b.postedDate)
      return 0
    })

  const clearFilters = () => {
    setSearchQuery('')
    setFilterCompany('')
    setFilterDuration('')
    setSortBy('date_desc')
  }

  const handleApply = () => {
    setCoverLetterError('')

    if (!coverLetter.trim()) {
      setCoverLetterError('Please write a cover letter before applying.')
      return
    }

    if (coverLetter.trim().length < 20) {
      setCoverLetterError('Cover letter is too short. Please explain why you fit the role.')
      return
    }

    const updatedApplied = [...appliedIds, selectedInternship.id]
    setAppliedIds(updatedApplied)
    localStorage.setItem('student_applied_internships', JSON.stringify(updatedApplied))

    const newNotif = {
      id: Date.now(),
      message: `Your application for "${selectedInternship.title}" at ${selectedInternship.company} has been received. You will be notified of the decision.`,
      type: 'internship',
      read: false,
      date: new Date().toISOString().slice(0, 10),
    }

    const updatedNotifs = [...notifications, newNotif]
    setNotifications(updatedNotifs)
    localStorage.setItem('student_internship_notifications', JSON.stringify(updatedNotifs))

    setApplySuccess(true)
    setCoverLetter('')
  }

  const closeModal = () => {
    setShowApplyModal(false)
    setCoverLetter('')
    setCoverLetterError('')
    setApplySuccess(false)
  }

  const isApplied = (id) => appliedIds.includes(id)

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

  if (selectedInternship) {
    return layout(
      <>
        <button
          onClick={() => {
            setSelectedInternship(null)
            setApplySuccess(false)
          }}
          style={backBtn}
          {...backButtonEvents}
        >
          ← Back to Internships
        </button>

        <div style={card}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '24px',
            }}
          >
            <div>
              <h1 style={{ color: colors.primary, fontSize: '24px', margin: '0 0 8px 0' }}>
                {selectedInternship.title}
              </h1>

              <p style={{ color: colors.accent, fontWeight: 'bold', fontSize: '16px', margin: '0 0 6px 0' }}>
                {selectedInternship.company}
              </p>

              <span
                style={{
                  backgroundColor: '#EAF6EA',
                  color: '#2C7A4B',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              >
                {selectedInternship.status}
              </span>
            </div>

            {isApplied(selectedInternship.id) ? (
              <span
                style={{
                  backgroundColor: '#E8F0FE',
                  color: '#3F51B5',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                }}
              >
                ✓ Applied
              </span>
            ) : (
              <button onClick={() => setShowApplyModal(true)} style={applyBtn}>
                Apply Now
              </button>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '24px' }}>
            {[
              { label: 'Duration', value: selectedInternship.duration },
              { label: 'Deadline', value: selectedInternship.deadline },
              { label: 'Posted', value: selectedInternship.postedDate },
            ].map((item, i) => (
              <div key={i} style={{ backgroundColor: colors.background, borderRadius: '10px', padding: '14px' }}>
                <div style={{ color: colors.secondaryText, fontSize: '11px', marginBottom: '4px' }}>
                  {item.label}
                </div>

                <div style={{ color: colors.primary, fontWeight: 'bold', fontSize: '14px' }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: colors.primary, fontSize: '16px', marginBottom: '10px' }}>
              About the Role
            </h3>

            <p style={{ color: colors.text, fontSize: '14px', lineHeight: '1.7', margin: 0 }}>
              {selectedInternship.details}
            </p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: colors.primary, fontSize: '16px', marginBottom: '10px' }}>
              Skills Required
            </h3>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {selectedInternship.skills.split(', ').map((skill, i) => (
                <span key={i} style={tag}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ color: colors.primary, fontSize: '16px', marginBottom: '10px' }}>
              Programming Languages
            </h3>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {selectedInternship.languages.split(', ').map((lang, i) => (
                <span
                  key={i}
                  style={{
                    ...tag,
                    backgroundColor: colors.primary,
                    color: 'white',
                    border: 'none',
                  }}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {showApplyModal && (
          <div style={modalOverlay}>
            <div style={modal}>
              {applySuccess ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>

                  <h2 style={{ color: colors.primary, margin: '0 0 10px 0' }}>
                    Application Submitted!
                  </h2>

                  <p style={{ color: colors.secondaryText, fontSize: '14px', margin: '0 0 24px 0' }}>
                    Your application for <strong>{selectedInternship.title}</strong> at <strong>{selectedInternship.company}</strong> has been sent. You will be notified of the decision.
                  </p>

                  <button onClick={closeModal} style={applyBtn}>
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <h2 style={{ color: colors.primary, fontSize: '20px', margin: '0 0 6px 0' }}>
                    Apply for {selectedInternship.title}
                  </h2>

                  <p style={{ color: colors.secondaryText, fontSize: '13px', margin: '0 0 20px 0' }}>
                    {selectedInternship.company}
                  </p>

                  <label style={formLabel}>
                    Cover Letter
                  </label>

                  <p style={{ color: colors.secondaryText, fontSize: '12px', margin: '0 0 8px 0' }}>
                    Explain why you think you fit this role. Be specific about your skills and experience.
                  </p>

                  <textarea
                    value={coverLetter}
                    onChange={e => setCoverLetter(e.target.value)}
                    placeholder="e.g. I am a third-year MET student with strong experience in React and Node.js. I have built several full-stack projects and I believe my skills align well with this role because..."
                    style={{
                      width: '100%',
                      minHeight: '140px',
                      padding: '12px',
                      borderRadius: '8px',
                      border: coverLetterError ? '1px solid #C0392B' : `1px solid ${colors.border}`,
                      backgroundColor: colors.background,
                      fontSize: '14px',
                      color: colors.text,
                      outline: 'none',
                      resize: 'vertical',
                      boxSizing: 'border-box',
                      fontFamily: 'inherit',
                    }}
                  />

                  {coverLetterError && (
                    <p style={{ color: '#C0392B', fontSize: '12px', margin: '6px 0 0 0' }}>
                      {coverLetterError}
                    </p>
                  )}

                  <p style={{ color: colors.secondaryText, fontSize: '12px', margin: '6px 0 20px 0', textAlign: 'right' }}>
                    {coverLetter.length} characters
                  </p>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={handleApply} style={applyBtn}>
                      Submit Application
                    </button>

                    <button onClick={closeModal} style={cancelBtn}>
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </>
    )
  }

  return layout(
    <>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ color: colors.primary, fontSize: '26px', margin: '0 0 6px 0' }}>
          Internships
        </h1>

        <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>
          Browse and apply for internships from top companies
        </p>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {[
          { label: 'Available Internships', value: dummyInternships.length, color: colors.accent },
          { label: 'Applied', value: appliedIds.length, color: '#2C7A4B' },
          { label: 'Companies', value: allCompanies.length, color: '#3F51B5' },
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              backgroundColor: colors.card,
              borderRadius: '12px',
              padding: '16px 24px',
              flex: 1,
              minWidth: '140px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              borderLeft: `4px solid ${stat.color}`,
            }}
          >
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: colors.primary }}>
              {stat.value}
            </div>

            <div style={{ fontSize: '13px', color: colors.secondaryText }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Search by internship title or company name... e.g. Frontend Developer or Microsoft"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        style={searchInput}
      />

      <div style={filterBar}>
        <div style={filterItem}>
          <label style={filterLabel}>COMPANY</label>

          <select value={filterCompany} onChange={e => setFilterCompany(e.target.value)} style={filterSelect}>
            <option value="">All Companies</option>
            {allCompanies.map((c, i) => (
              <option key={i} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div style={filterItem}>
          <label style={filterLabel}>DURATION</label>

          <select value={filterDuration} onChange={e => setFilterDuration(e.target.value)} style={filterSelect}>
            <option value="">All Durations</option>
            {allDurations.map((d, i) => (
              <option key={i} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div style={filterItem}>
          <label style={filterLabel}>SORT BY</label>

          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={filterSelect}>
            <option value="date_desc">Newest First</option>
            <option value="date_asc">Oldest First</option>
          </select>
        </div>

        <button onClick={clearFilters} style={clearBtn}>
          Clear All
        </button>
      </div>

      <p style={{ color: colors.secondaryText, fontSize: '13px', marginBottom: '16px' }}>
        Showing <strong style={{ color: colors.primary }}>{filtered.length}</strong> internship{filtered.length !== 1 ? 's' : ''}
      </p>

      {filtered.length === 0 ? (
        <div style={{ ...card, textAlign: 'center', padding: '60px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>

          <h3 style={{ color: colors.primary, margin: '0 0 8px 0' }}>
            No internships found
          </h3>

          <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px' }}>
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {filtered.map(internship => (
            <div
              key={internship.id}
              onClick={() => setSelectedInternship(internship)}
              style={{
                ...card,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                borderLeft: `4px solid ${colors.accent}`,
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <h3 style={{ color: colors.primary, margin: 0, fontSize: '16px' }}>
                    {internship.title}
                  </h3>

                  {isApplied(internship.id) && (
                    <span
                      style={{
                        backgroundColor: '#E8F0FE',
                        color: '#3F51B5',
                        padding: '2px 8px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        fontWeight: 'bold',
                      }}
                    >
                      Applied
                    </span>
                  )}
                </div>

                <p style={{ color: colors.accent, fontWeight: 'bold', margin: '0 0 6px 0', fontSize: '14px' }}>
                  {internship.company}
                </p>

                <p style={{ color: colors.secondaryText, margin: '0 0 10px 0', fontSize: '13px' }}>
                  {internship.duration} · Deadline: {internship.deadline}
                </p>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {internship.skills.split(', ').slice(0, 3).map((skill, i) => (
                    <span key={i} style={tag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ textAlign: 'right', marginLeft: '20px', flexShrink: 0 }}>
                <div style={{ color: colors.secondaryText, fontSize: '12px', marginBottom: '6px' }}>
                  Posted
                </div>

                <div style={{ color: colors.primary, fontSize: '13px', fontWeight: 'bold' }}>
                  {internship.postedDate}
                </div>

                <div style={{ color: '#2C7A4B', fontSize: '12px', fontWeight: 'bold', marginTop: '8px' }}>
                  {internship.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

const card = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'box-shadow 0.2s',
  marginBottom: '14px',
}

const searchInput = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: '10px',
  border: `1px solid ${colors.border}`,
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

const filterItem = {
  flex: '1',
  minWidth: '140px',
}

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
  border: `1px solid ${colors.border}`,
  backgroundColor: colors.background,
  color: colors.text,
  fontSize: '13px',
  cursor: 'pointer',
  boxSizing: 'border-box',
}

const clearBtn = {
  backgroundColor: 'transparent',
  border: `1px solid ${colors.border}`,
  color: colors.secondaryText,
  padding: '9px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '13px',
}

const tag = {
  backgroundColor: colors.background,
  color: colors.accent,
  padding: '3px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  border: `1px solid ${colors.border}`,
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

const applyBtn = {
  backgroundColor: colors.accent,
  color: 'white',
  padding: '10px 20px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const cancelBtn = {
  backgroundColor: 'transparent',
  border: `1px solid ${colors.border}`,
  color: colors.secondaryText,
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
}

const formLabel = {
  display: 'block',
  color: colors.primary,
  fontSize: '14px',
  fontWeight: 'bold',
  marginBottom: '4px',
}

const modalOverlay = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
}

const modal = {
  backgroundColor: colors.card,
  borderRadius: '16px',
  padding: '30px',
  width: '520px',
  maxWidth: '90vw',
  boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
}

export default StudentInternshipsPage
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

function EmployerInternshipsPage() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()

  const companyName = currentUser?.companyName || 'Employer'
  const userEmail = currentUser?.email || 'default'

  const logoStorageKey = `company_logo_${userEmail}`
  const internshipsStorageKey = `company_internships_${userEmail}`

  const defaultInternships = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      responsibilities: 'Build and improve user interfaces using React.',
      skills: 'React, JavaScript, HTML, CSS',
      duration: '3 months',
      deadline: '2026-06-30',
      programmingLanguages: 'JavaScript',
      hiringStatus: 'Currently Hiring',
      archived: false,
      createdAt: '2026-04-30',
      favoritePortfolioTags: ['React', 'UI/UX', 'JavaScript'],
    },
    {
      id: 2,
      title: 'Backend Developer Intern',
      responsibilities: 'Develop APIs and support backend services.',
      skills: 'Node.js, Express, MongoDB',
      duration: '4 months',
      deadline: '2026-07-15',
      programmingLanguages: 'JavaScript',
      hiringStatus: 'Currently Hiring',
      archived: false,
      createdAt: '2026-04-29',
      favoritePortfolioTags: ['Node.js', 'Databases'],
    },
  ]

  const defaultApplications = {
    1: [
      {
        id: 1,
        studentName: 'Ahmed Ali',
        email: 'ahmed@student.guc.edu.eg',
        portfolioTags: ['React', 'JavaScript', 'UI/UX'],
        topContributorScore: 95,
        coverLetter: 'I have worked on multiple React projects and UI dashboards.',
        status: 'Nominated',
      },
      {
        id: 2,
        studentName: 'Mariam Hassan',
        email: 'mariam@student.guc.edu.eg',
        portfolioTags: ['HTML', 'CSS', 'JavaScript'],
        topContributorScore: 82,
        coverLetter: 'I am interested in frontend development and design systems.',
        status: 'Nominated',
      },
      {
        id: 3,
        studentName: 'Omar Samir',
        email: 'omar@student.guc.edu.eg',
        portfolioTags: ['Python', 'Data Analysis'],
        topContributorScore: 70,
        coverLetter: 'I want to gain internship experience in software development.',
        status: 'Rejected',
      },
    ],
    2: [
      {
        id: 4,
        studentName: 'Sara Mohamed',
        email: 'sara@student.guc.edu.eg',
        portfolioTags: ['Node.js', 'Express', 'MongoDB'],
        topContributorScore: 91,
        coverLetter: 'I built backend APIs for my course project.',
        status: 'Nominated',
      },
      {
        id: 5,
        studentName: 'Youssef Adel',
        email: 'youssef@student.guc.edu.eg',
        portfolioTags: ['Java', 'Databases'],
        topContributorScore: 78,
        coverLetter: 'I am comfortable with databases and backend logic.',
        status: 'Accepted',
      },
    ],
  }

  const savedInternships =
    JSON.parse(localStorage.getItem(internshipsStorageKey)) || defaultInternships

  const savedApplications =
    JSON.parse(localStorage.getItem(`${internshipsStorageKey}_applications`)) || defaultApplications

  const [companyLogo] = useState(() => localStorage.getItem(logoStorageKey))
  const [internships, setInternships] = useState(savedInternships)
  const [applications, setApplications] = useState(savedApplications)

  const [selectedInternshipId, setSelectedInternshipId] = useState(savedInternships[0]?.id || null)
  const [selectedDraft, setSelectedDraft] = useState(null)

  const [showApplicants, setShowApplicants] = useState(false)
  const [sortApplications, setSortApplications] = useState(false)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const emptyForm = {
    title: '',
    responsibilities: '',
    skills: '',
    duration: '',
    deadline: '',
    programmingLanguages: '',
    favoritePortfolioTags: '',
  }

  const [form, setForm] = useState(emptyForm)

  const selectedInternship = internships.find(item => item.id === selectedInternshipId)
  const selectedApplications = applications[selectedInternshipId] || []

  useEffect(() => {
    if (!selectedInternship) {
      setSelectedDraft(null)
      return
    }

    setSelectedDraft({
      title: selectedInternship.title,
      responsibilities: selectedInternship.responsibilities,
      skills: selectedInternship.skills,
      duration: selectedInternship.duration,
      deadline: selectedInternship.deadline,
      programmingLanguages: selectedInternship.programmingLanguages,
      hiringStatus: selectedInternship.hiringStatus,
      favoritePortfolioTags: selectedInternship.favoritePortfolioTags?.join(', ') || '',
    })
  }, [selectedInternshipId, internships])

  const suggestedApplications = selectedInternship
    ? selectedApplications
        .map(application => {
          const matchingTags = application.portfolioTags.filter(tag =>
            selectedInternship.favoritePortfolioTags?.includes(tag)
          )

          return {
            ...application,
            matchScore: matchingTags.length,
            matchingTags,
          }
        })
        .filter(application => application.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore || b.topContributorScore - a.topContributorScore)
    : []

  const displayedApplications = sortApplications
    ? [...selectedApplications].sort((a, b) => b.topContributorScore - a.topContributorScore)
    : selectedApplications

  const activeInternships = internships.filter(item => !item.archived).length
  const archivedInternships = internships.filter(item => item.archived).length
  const totalApplications = Object.values(applications).flat().length

  const studentsInternedCount = Object.values(applications)
    .flat()
    .filter(application => application.status === 'Accepted')
    .length

  const saveInternships = (updatedInternships) => {
    setInternships(updatedInternships)
    localStorage.setItem(internshipsStorageKey, JSON.stringify(updatedInternships))
  }

  const saveApplications = (updatedApplications) => {
    setApplications(updatedApplications)
    localStorage.setItem(`${internshipsStorageKey}_applications`, JSON.stringify(updatedApplications))
  }

  const selectInternship = (internshipId) => {
    setSelectedInternshipId(internshipId)
    setShowApplicants(false)
    setSortApplications(false)
    setMessage('')
    setError('')
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSelectedChange = (e) => {
    const { name, value } = e.target
    setSelectedDraft({ ...selectedDraft, [name]: value })
  }

  const openAddForm = () => {
    setForm(emptyForm)
    setIsFormOpen(true)
    setError('')
    setMessage('')
  }

  const closeForm = () => {
    setForm(emptyForm)
    setIsFormOpen(false)
    setError('')
  }

  const handleAddInternship = () => {
    if (!form.title) {
      setError('Please enter the internship title')
      return
    }

    if (!form.responsibilities) {
      setError('Please enter the internship details or responsibilities')
      return
    }

    if (!form.deadline) {
      setError('Please enter the application deadline')
      return
    }

    const newInternship = {
      id: Date.now(),
      title: form.title,
      responsibilities: form.responsibilities,
      skills: form.skills,
      duration: form.duration,
      deadline: form.deadline,
      programmingLanguages: form.programmingLanguages,
      hiringStatus: 'Currently Hiring',
      archived: false,
      createdAt: new Date().toISOString().split('T')[0],
      favoritePortfolioTags: form.favoritePortfolioTags
        .split(',')
        .map(tag => tag.trim())
        .filter(Boolean),
    }

    const updatedInternships = [newInternship, ...internships]

    saveInternships(updatedInternships)
    setSelectedInternshipId(newInternship.id)
    setMessage('Internship added successfully')
    closeForm()
  }

  const handleSaveSelectedChanges = () => {
    if (!selectedInternship || !selectedDraft) return

    if (!selectedDraft.title) {
      setError('Please enter the internship title')
      return
    }

    if (!selectedDraft.responsibilities) {
      setError('Please enter the internship details or responsibilities')
      return
    }

    if (!selectedDraft.deadline) {
      setError('Please enter the application deadline')
      return
    }

    const updatedInternships = internships.map(item =>
      item.id === selectedInternship.id
        ? {
            ...item,
            title: selectedDraft.title,
            responsibilities: selectedDraft.responsibilities,
            skills: selectedDraft.skills,
            duration: selectedDraft.duration,
            deadline: selectedDraft.deadline,
            programmingLanguages: selectedDraft.programmingLanguages,
            hiringStatus: selectedDraft.hiringStatus,
            favoritePortfolioTags: selectedDraft.favoritePortfolioTags
              .split(',')
              .map(tag => tag.trim())
              .filter(Boolean),
          }
        : item
    )

    saveInternships(updatedInternships)
    setError('')
    setMessage('Internship changes saved successfully')
  }

  const handleDeleteInternship = () => {
    if (!selectedInternship) return

    const confirmed = window.confirm('Are you sure you want to delete this internship?')

    if (!confirmed) return

    const updatedInternships = internships.filter(item => item.id !== selectedInternship.id)
    const updatedApplications = { ...applications }

    delete updatedApplications[selectedInternship.id]

    saveInternships(updatedInternships)
    saveApplications(updatedApplications)

    setSelectedInternshipId(updatedInternships[0]?.id || null)
    setShowApplicants(false)
    setMessage('Internship deleted successfully')
  }

  const isDeadlinePassed = (deadline) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)

    today.setHours(0, 0, 0, 0)
    deadlineDate.setHours(0, 0, 0, 0)

    return deadlineDate < today
  }

  const handleArchiveToggle = () => {
    if (!selectedInternship) return

    const deadlineToCheck = selectedDraft?.deadline || selectedInternship.deadline

    if (!selectedInternship.archived && !isDeadlinePassed(deadlineToCheck)) {
      setError('Internships can only be archived after the application deadline has passed')
      setMessage('')
      return
    }

    const updatedInternships = internships.map(item =>
      item.id === selectedInternship.id
        ? { ...item, archived: !item.archived }
        : item
    )

    saveInternships(updatedInternships)
    setError('')
    setMessage(selectedInternship.archived ? 'Internship unarchived successfully' : 'Internship archived successfully')
  }

  const handleApplicantStatusChange = (applicationId, newStatus) => {
    const currentApplications = applications[selectedInternshipId] || []

    const updatedApplicationsForInternship = currentApplications.map(application =>
      application.id === applicationId
        ? { ...application, status: newStatus }
        : application
    )

    const updatedApplications = {
      ...applications,
      [selectedInternshipId]: updatedApplicationsForInternship,
    }

    saveApplications(updatedApplications)
  }

  return (
    <div style={pageStyle}>
      <div style={sidebarStyle}>
        <div>
          <h1 style={logoStyle}>GUCHub</h1>

          <div style={profileBoxStyle}>
            {companyLogo ? (
              <img src={companyLogo} alt="Company Logo" style={companyLogoStyle} />
            ) : (
              <div style={avatarStyle}>
                {companyName.charAt(0).toUpperCase()}
              </div>
            )}

            <div>
              <div style={profileNameStyle}>{companyName}</div>
              <div style={profileRoleStyle}>Employer</div>
            </div>
          </div>

          <div style={menuStyle}>
            <div style={menuItemStyle} onClick={() => navigate('/employer-dashboard')}>
              Home
            </div>

            <div style={menuItemStyle} onClick={() => navigate('/employer/profile')}>
              Company Profile
            </div>

            <div style={menuItemActiveStyle}>My Internships</div>

            <div style={menuItemStyle} onClick={() => navigate('/portfolios')}>
              Student Portfolios
            </div>

            <div style={menuItemStyle} onClick={() => navigate('/projects')}>
              Student Projects
            </div>

            <div style={menuItemStyle}>Messages</div>
            <div style={menuItemStyle}>Notifications</div>
            <div style={menuItemStyle}>Settings</div>
          </div>
        </div>
      </div>

      <div style={mainStyle}>
        <div style={topBarStyle}></div>

        <div style={headerStyle}>
          <div>
            <h1 style={titleStyle}>My Internships</h1>
          </div>

          <button onClick={openAddForm} style={primaryButtonStyle}>
            Add Internship
          </button>
        </div>

        <div style={statsGridStyle}>
          <div style={statCardStyle}>
            <div style={statValueStyle}>{internships.length}</div>
            <div style={statTitleStyle}>Total Internships</div>
          </div>

          <div style={statCardStyle}>
            <div style={statValueStyle}>{activeInternships}</div>
            <div style={statTitleStyle}>Active Internships</div>
          </div>

          <div style={statCardStyle}>
            <div style={statValueStyle}>{archivedInternships}</div>
            <div style={statTitleStyle}>Archived Internships</div>
          </div>

          <div style={statCardStyle}>
            <div style={statValueStyle}>{totalApplications}</div>
            <div style={statTitleStyle}>Applications Received</div>
          </div>

          <div style={statCardStyle}>
            <div style={statValueStyle}>{studentsInternedCount}</div>
            <div style={statTitleStyle}>Students Interned With Us</div>
          </div>
        </div>

        {message && <p style={successMessageStyle}>{message}</p>}
        {error && <p style={errorMessageStyle}>{error}</p>}

        <div style={workspaceGridStyle}>
          <div style={listPanelStyle}>
            <div style={sectionHeaderStyle}>
              <h2 style={sectionTitleStyle}>Internship List</h2>
              <span style={hintStyle}>Click one to manage it</span>
            </div>

            {internships.map(internship => (
              <div
                key={internship.id}
                onClick={() => selectInternship(internship.id)}
                style={{
                  ...compactCardStyle,
                  borderLeft:
                    selectedInternshipId === internship.id
                      ? '4px solid #C17F3E'
                      : '4px solid transparent',
                  backgroundColor:
                    selectedInternshipId === internship.id
                      ? '#FFF9F1'
                      : '#FFFFFF',
                }}
              >
                <div style={compactTopRowStyle}>
                  <div>
                    <h3 style={compactTitleStyle}>{internship.title}</h3>
                    <p style={compactMetaStyle}>
                      Deadline: {internship.deadline}
                    </p>
                  </div>

                  <span
                    style={{
                      ...smallStatusBadgeStyle,
                      backgroundColor:
                        internship.hiringStatus === 'Currently Hiring'
                          ? '#EAF6EA'
                          : '#FDECEC',
                      color:
                        internship.hiringStatus === 'Currently Hiring'
                          ? '#2F6B3F'
                          : '#C0392B',
                    }}
                  >
                    {internship.hiringStatus}
                  </span>
                </div>

                <p style={compactDescriptionStyle}>
                  {internship.responsibilities}
                </p>

                <div style={compactFooterStyle}>
                  <span>{applications[internship.id]?.length || 0} applicants</span>
                  {internship.archived && <span style={archiveTextStyle}>Archived</span>}
                </div>
              </div>
            ))}
          </div>

          <div style={detailsPanelStyle}>
            {!selectedInternship || !selectedDraft ? (
              <div style={emptyStateStyle}>
                Select an internship from the list to manage it.
              </div>
            ) : (
              <>
                <div style={detailsCardStyle}>
                  <div style={detailsHeaderStyle}>
                    <div>
                      <h2 style={selectedTitleStyle}>Internship Details</h2>
                      <p style={selectedSubtitleStyle}>
                        Created on {selectedInternship.createdAt}
                      </p>
                    </div>

                    <span
                      style={{
                        ...statusBadgeStyle,
                        backgroundColor: selectedInternship.archived
                          ? '#F1E7DC'
                          : selectedDraft.hiringStatus === 'Currently Hiring'
                            ? '#EAF6EA'
                            : '#FDECEC',
                        color: selectedInternship.archived
                          ? '#8A7B6F'
                          : selectedDraft.hiringStatus === 'Currently Hiring'
                            ? '#2F6B3F'
                            : '#C0392B',
                      }}
                    >
                      {selectedInternship.archived ? 'Archived' : selectedDraft.hiringStatus}
                    </span>
                  </div>

                  <label style={smallLabelStyle}>
                    Internship Title <span style={requiredStarStyle}>*</span>
                  </label>
                  <input
                    name="title"
                    value={selectedDraft.title}
                    onChange={handleSelectedChange}
                    style={inputStyle}
                  />

                  <label style={smallLabelStyle}>
                    Details / Responsibilities <span style={requiredStarStyle}>*</span>
                  </label>
                  <textarea
                    name="responsibilities"
                    value={selectedDraft.responsibilities}
                    onChange={handleSelectedChange}
                    style={{ ...inputStyle, minHeight: '90px', resize: 'vertical' }}
                  />

                  <div style={detailsFormGridStyle}>
                    <div>
                      <label style={smallLabelStyle}>
                        Application Deadline <span style={requiredStarStyle}>*</span>
                      </label>
                      <input
                        name="deadline"
                        type="date"
                        value={selectedDraft.deadline}
                        onChange={handleSelectedChange}
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={smallLabelStyle}>Duration</label>
                      <input
                        name="duration"
                        value={selectedDraft.duration}
                        onChange={handleSelectedChange}
                        placeholder="3 months"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={smallLabelStyle}>Programming Languages</label>
                      <input
                        name="programmingLanguages"
                        value={selectedDraft.programmingLanguages}
                        onChange={handleSelectedChange}
                        placeholder="JavaScript, Python, Java"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={smallLabelStyle}>Hiring Status</label>
                      <select
                        name="hiringStatus"
                        value={selectedDraft.hiringStatus}
                        onChange={handleSelectedChange}
                        style={inputStyle}
                      >
                        <option>Currently Hiring</option>
                        <option>Position Filled</option>
                      </select>
                    </div>
                  </div>

                  <label style={smallLabelStyle}>Skills</label>
                  <input
                    name="skills"
                    value={selectedDraft.skills}
                    onChange={handleSelectedChange}
                    placeholder="Communication, research, design, programming"
                    style={inputStyle}
                  />

                  <label style={smallLabelStyle}>Favorite Portfolio Tags for Suggestions</label>
                  <input
                    name="favoritePortfolioTags"
                    value={selectedDraft.favoritePortfolioTags}
                    onChange={handleSelectedChange}
                    placeholder="React, UI/UX, Marketing, Research"
                    style={inputStyle}
                  />

                  <div style={actionRowStyle}>
                    <button onClick={handleSaveSelectedChanges} style={saveMainButtonStyle}>
                      Save Changes
                    </button>

                    <button onClick={handleArchiveToggle} style={darkButtonStyle}>
                      {selectedInternship.archived ? 'Unarchive' : 'Archive'}
                    </button>

                    <button onClick={handleDeleteInternship} style={dangerButtonStyle}>
                      Delete
                    </button>
                  </div>
                </div>

                <div style={applicantsCardStyle}>
                  <div style={applicantsHeaderStyle}>
                    <div>
                      <h3 style={managementTitleStyle}>Applicants</h3>
                      <p style={selectedSubtitleStyle}>
                        View applicants and suggested matches for the selected internship.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowApplicants(!showApplicants)}
                      style={arrowButtonStyle}
                    >
                      {showApplicants ? '▲ Hide' : '▼ View'}
                    </button>
                  </div>

                  {showApplicants && (
                    <>
                      <div style={suggestedBoxStyle}>
                        <div style={applicantsHeaderStyle}>
                          <div>
                            <h3 style={subsectionTitleStyle}>Top Suggested Applications</h3>
                            <p style={selectedSubtitleStyle}>
                              Based on matching favorite portfolio tags.
                            </p>
                          </div>
                        </div>

                        {suggestedApplications.length === 0 ? (
                          <p style={emptyTextStyle}>No suggested applications yet.</p>
                        ) : (
                          suggestedApplications.map(application => (
                            <div key={application.id} style={suggestedCardStyle}>
                              <div style={applicationTopRowStyle}>
                                <div>
                                  <h4 style={applicantNameStyle}>{application.studentName}</h4>
                                  <p style={applicationEmailStyle}>{application.email}</p>
                                </div>

                                <span style={matchBadgeStyle}>
                                  {application.matchScore} match{application.matchScore === 1 ? '' : 'es'}
                                </span>
                              </div>

                              <p style={detailTextStyle}>
                                Top contributor score: <strong>{application.topContributorScore}</strong>
                              </p>

                              <div style={tagRowStyle}>
                                {application.portfolioTags.map(tag => (
                                  <span
                                    key={tag}
                                    style={
                                      application.matchingTags.includes(tag)
                                        ? matchedTagStyle
                                        : tagStyle
                                    }
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      <div style={applicantsHeaderStyle}>
                        <h3 style={subsectionTitleStyle}>All Applicants</h3>

                        <button
                          type="button"
                          onClick={() => setSortApplications(!sortApplications)}
                          style={smallButtonStyle}
                        >
                          {sortApplications ? 'Default Order' : 'Sort by Top Contributors'}
                        </button>
                      </div>

                      {displayedApplications.length === 0 ? (
                        <p style={emptyTextStyle}>No students have applied yet.</p>
                      ) : (
                        displayedApplications.map(application => (
                          <div key={application.id} style={applicationCardStyle}>
                            <div style={applicationTopRowStyle}>
                              <div>
                                <h4 style={applicantNameStyle}>{application.studentName}</h4>
                                <p style={applicationEmailStyle}>{application.email}</p>
                              </div>

                              <div style={scoreBadgeStyle}>
                                {application.topContributorScore}
                              </div>
                            </div>

                            <p style={detailTextStyle}>{application.coverLetter}</p>

                            <div style={tagRowStyle}>
                              {application.portfolioTags.map(tag => (
                                <span
                                  key={tag}
                                  style={
                                    selectedInternship.favoritePortfolioTags?.includes(tag)
                                      ? matchedTagStyle
                                      : tagStyle
                                  }
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <label style={smallLabelStyle}>Applicant Status</label>
                            <select
                              value={application.status}
                              onChange={(e) =>
                                handleApplicantStatusChange(application.id, e.target.value)
                              }
                              style={inputStyle}
                            >
                              <option>Nominated</option>
                              <option>Accepted</option>
                              <option>Rejected</option>
                            </select>
                          </div>
                        ))
                      )}
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {isFormOpen && (
        <div style={modalOverlayStyle}>
          <div style={modalBoxStyle}>
            <button onClick={closeForm} style={closeButtonStyle}>×</button>

            <h2 style={modalTitleStyle}>Add Internship</h2>

            <p style={modalHintStyle}>
              Fields marked with <span style={requiredStarStyle}>*</span> are required.
            </p>

            {error && <p style={errorMessageStyle}>{error}</p>}

            <label style={labelStyle}>
              Internship Title
              <span style={requiredStarStyle}>*</span>
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleFormChange}
              placeholder="Frontend Developer Intern"
              style={inputStyle}
            />

            <label style={labelStyle}>
              Internship Details / Responsibilities
              <span style={requiredStarStyle}>*</span>
            </label>
            <textarea
              name="responsibilities"
              value={form.responsibilities}
              onChange={handleFormChange}
              placeholder="Describe responsibilities for this role"
              style={{ ...inputStyle, minHeight: '90px', resize: 'vertical' }}
            />

            <label style={labelStyle}>Skills</label>
            <input
              name="skills"
              value={form.skills}
              onChange={handleFormChange}
              placeholder="Communication, research, design, programming, marketing"
              style={inputStyle}
            />

            <label style={labelStyle}>Duration</label>
            <input
              name="duration"
              value={form.duration}
              onChange={handleFormChange}
              placeholder="3 months"
              style={inputStyle}
            />

            <label style={labelStyle}>
              Application Deadline
              <span style={requiredStarStyle}>*</span>
            </label>
            <input
              name="deadline"
              type="date"
              value={form.deadline}
              onChange={handleFormChange}
              style={inputStyle}
            />

            <label style={labelStyle}>Programming Languages</label>
            <input
              name="programmingLanguages"
              value={form.programmingLanguages}
              onChange={handleFormChange}
              placeholder="JavaScript, Python, Java"
              style={inputStyle}
            />

            <label style={labelStyle}>Favorite Portfolio Tags for Suggestions</label>
            <input
              name="favoritePortfolioTags"
              value={form.favoritePortfolioTags}
              onChange={handleFormChange}
              placeholder="React, UI/UX, Marketing, Research"
              style={inputStyle}
            />

            <div style={modalActionsStyle}>
              <button onClick={closeForm} style={cancelButtonStyle}>
                Cancel
              </button>

              <button onClick={handleAddInternship} style={saveButtonStyle}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* Styles */

const pageStyle = {
  minHeight: '100vh',
  display: 'flex',
  backgroundColor: '#F8F4EE',
}

const sidebarStyle = {
  width: '250px',
  background: 'linear-gradient(180deg, #2C1810 0%, #1E120D 100%)',
  color: '#FFFFFF',
  padding: '24px 20px',
}

const logoStyle = {
  color: '#C17F3E',
  fontSize: '42px',
  fontWeight: 'bold',
  marginBottom: '30px',
}

const profileBoxStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  padding: '14px 0',
  borderTop: '1px solid rgba(255,255,255,0.08)',
  borderBottom: '1px solid rgba(255,255,255,0.08)',
  marginBottom: '20px',
}

const avatarStyle = {
  width: '52px',
  height: '52px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '20px',
}

const companyLogoStyle = {
  width: '52px',
  height: '52px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '2px solid #C17F3E',
}

const profileNameStyle = {
  fontSize: '18px',
  fontWeight: 'bold',
}

const profileRoleStyle = {
  fontSize: '13px',
  color: '#D9C7B8',
}

const menuStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
}

const menuItemStyle = {
  padding: '12px 14px',
  borderRadius: '10px',
  cursor: 'pointer',
  color: '#F3E9DF',
  fontSize: '15px',
}

const menuItemActiveStyle = {
  padding: '12px 14px',
  borderRadius: '10px',
  cursor: 'pointer',
  backgroundColor: 'rgba(255,255,255,0.08)',
  color: '#FFFFFF',
  fontSize: '15px',
  fontWeight: 'bold',
}

const mainStyle = {
  flex: 1,
  padding: '24px 28px',
}

const topBarStyle = {
  width: '100%',
  height: '18px',
  backgroundColor: '#4B4B4B',
  borderRadius: '6px',
  marginBottom: '22px',
}

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '24px',
}

const titleStyle = {
  fontSize: '32px',
  color: '#4B3A2F',
  margin: 0,
}

const primaryButtonStyle = {
  border: 'none',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '12px 18px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 1fr)',
  gap: '18px',
  marginBottom: '24px',
}

const statCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '22px 18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  borderLeft: '4px solid #C17F3E',
}

const statValueStyle = {
  fontSize: '32px',
  fontWeight: 'bold',
  color: '#4B3A2F',
}

const statTitleStyle = {
  fontSize: '13px',
  color: '#8A7B6F',
}

const workspaceGridStyle = {
  display: 'grid',
  gridTemplateColumns: '360px 1fr',
  gap: '24px',
  alignItems: 'start',
}

const listPanelStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const detailsPanelStyle = {
  minWidth: 0,
}

const sectionHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '14px',
  gap: '12px',
}

const sectionTitleStyle = {
  fontSize: '22px',
  color: '#4B3A2F',
  margin: 0,
}

const hintStyle = {
  color: '#8A7B6F',
  fontSize: '12px',
}

const compactCardStyle = {
  borderRadius: '12px',
  padding: '14px',
  marginBottom: '12px',
  cursor: 'pointer',
  border: '1px solid #E0D5C5',
}

const compactTopRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '10px',
}

const compactTitleStyle = {
  color: '#4B3A2F',
  fontSize: '16px',
  margin: 0,
}

const compactMetaStyle = {
  color: '#8A7B6F',
  fontSize: '12px',
  marginTop: '5px',
}

const compactDescriptionStyle = {
  color: '#6B5B4E',
  fontSize: '13px',
  lineHeight: '1.45',
  marginBottom: '10px',
}

const compactFooterStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  color: '#8A7B6F',
  fontSize: '12px',
}

const smallStatusBadgeStyle = {
  padding: '5px 8px',
  borderRadius: '999px',
  fontSize: '11px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
  height: 'fit-content',
}

const archiveTextStyle = {
  color: '#C0392B',
  fontWeight: 'bold',
}

const detailsCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '22px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  marginBottom: '18px',
}

const detailsHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '14px',
  alignItems: 'flex-start',
  marginBottom: '18px',
}

const selectedTitleStyle = {
  color: '#4B3A2F',
  fontSize: '26px',
  margin: 0,
}

const selectedSubtitleStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
  marginTop: '6px',
  marginBottom: 0,
}

const statusBadgeStyle = {
  padding: '7px 11px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
}

const detailsFormGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '12px',
}

const actionRowStyle = {
  display: 'flex',
  gap: '10px',
  flexWrap: 'wrap',
  marginTop: '10px',
}

const saveMainButtonStyle = {
  border: 'none',
  backgroundColor: '#7AA874',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
}

const darkButtonStyle = {
  border: 'none',
  backgroundColor: '#4B4B4B',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
}

const dangerButtonStyle = {
  border: 'none',
  backgroundColor: '#C0392B',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
}

const applicantsCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const applicantsHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '12px',
  marginBottom: '14px',
}

const managementTitleStyle = {
  color: '#4B3A2F',
  fontSize: '20px',
  marginTop: 0,
  marginBottom: '12px',
}

const arrowButtonStyle = {
  border: 'none',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '9px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
}

const suggestedBoxStyle = {
  backgroundColor: '#F8F4EE',
  borderRadius: '12px',
  padding: '14px',
  marginBottom: '18px',
}

const subsectionTitleStyle = {
  color: '#4B3A2F',
  fontSize: '18px',
  margin: 0,
}

const suggestedCardStyle = {
  backgroundColor: '#FFFFFF',
  padding: '12px',
  borderRadius: '10px',
  marginTop: '10px',
  color: '#4B3A2F',
  border: '1px solid #E0D5C5',
}

const applicationTopRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '14px',
}

const applicantNameStyle = {
  color: '#4B3A2F',
  fontSize: '17px',
  margin: 0,
}

const applicationEmailStyle = {
  color: '#8A7B6F',
  marginTop: '5px',
  fontSize: '13px',
}

const matchBadgeStyle = {
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '6px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
  height: 'fit-content',
}

const smallButtonStyle = {
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '9px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
}

const applicationCardStyle = {
  border: '1px solid #E0D5C5',
  borderRadius: '12px',
  padding: '14px',
  marginBottom: '14px',
  backgroundColor: '#FFFFFF',
}

const scoreBadgeStyle = {
  width: '42px',
  height: '42px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
}

const tagRowStyle = {
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
  marginTop: '12px',
}

const tagStyle = {
  padding: '5px 10px',
  borderRadius: '20px',
  backgroundColor: '#F5EFE7',
  color: '#8A7B6F',
  fontSize: '12px',
}

const matchedTagStyle = {
  padding: '5px 10px',
  borderRadius: '20px',
  backgroundColor: '#EAF6EA',
  color: '#2F6B3F',
  fontSize: '12px',
  fontWeight: 'bold',
}

const detailTextStyle = {
  color: '#6B5B4E',
  fontSize: '14px',
  lineHeight: '1.5',
}

const emptyTextStyle = {
  color: '#8A7B6F',
  fontSize: '14px',
}

const emptyStateStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '24px',
  color: '#8A7B6F',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const smallLabelStyle = {
  display: 'block',
  color: '#4B3A2F',
  marginTop: '12px',
  marginBottom: '6px',
  fontSize: '13px',
  fontWeight: 'bold',
}

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  color: '#1A1A1A',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
  marginBottom: '14px',
}

const modalOverlayStyle = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.65)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
}

const modalBoxStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '24px',
  width: '620px',
  maxWidth: '94%',
  maxHeight: '90vh',
  overflowY: 'auto',
  position: 'relative',
}

const closeButtonStyle = {
  position: 'absolute',
  top: '10px',
  right: '12px',
  border: 'none',
  backgroundColor: 'transparent',
  fontSize: '26px',
  cursor: 'pointer',
  color: '#4B3A2F',
}

const modalTitleStyle = {
  color: '#4B3A2F',
  marginBottom: '8px',
}

const modalHintStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
  marginBottom: '18px',
}

const labelStyle = {
  display: 'block',
  color: '#4B3A2F',
  marginBottom: '6px',
  fontSize: '14px',
  fontWeight: 'bold',
}

const requiredStarStyle = {
  color: '#C0392B',
  marginLeft: '4px',
}

const modalActionsStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '10px',
  marginTop: '10px',
}

const cancelButtonStyle = {
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '10px 16px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const saveButtonStyle = {
  border: 'none',
  backgroundColor: '#7AA874',
  color: '#FFFFFF',
  padding: '10px 18px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const successMessageStyle = {
  backgroundColor: '#EAF6EA',
  color: '#2F6B3F',
  padding: '10px 12px',
  borderRadius: '8px',
  fontSize: '14px',
  marginBottom: '16px',
}

const errorMessageStyle = {
  backgroundColor: '#FDECEC',
  color: '#C0392B',
  padding: '10px 12px',
  borderRadius: '8px',
  fontSize: '14px',
  marginBottom: '16px',
}

export default EmployerInternshipsPage
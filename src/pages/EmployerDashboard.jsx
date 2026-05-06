import { useRef, useState } from 'react'
import { useAuth } from '../AuthContext'

function EmployerDashboard() {
  const { currentUser } = useAuth()

  const companyName = currentUser?.companyName || 'Employer'
  const companyInitial = companyName.charAt(0).toUpperCase()

  const [selectedSection, setSelectedSection] = useState('Home')

  const [companyProfile, setCompanyProfile] = useState({
    biography: '',
    address: '',
    contactEmail: currentUser?.email || '',
    phone: '',
    website: '',
    location: '',
  })

  const [profileDraft, setProfileDraft] = useState(companyProfile)
  const [profileMessage, setProfileMessage] = useState('')

  const [profilePhoto, setProfilePhoto] = useState('')
  const [showCamera, setShowCamera] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [showPhotoMenu, setShowPhotoMenu] = useState(false)
  const [showPhotoViewer, setShowPhotoViewer] = useState(false)

  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)

  const [internships, setInternships] = useState([
    {
      id: 1,
      title: 'Frontend Developer Intern',
      details: 'Build and improve user interfaces using React.',
      deadline: '2026-06-30',
      duration: '1 month',
      languages: 'JavaScript, React',
      skills: 'UI/UX, React, CSS',
      favoriteTags: 'React, UI/UX, Frontend',
      status: 'Currently Hiring',
      archived: false,
      createdAt: '2026-04-30',
    },
    {
      id: 2,
      title: 'Backend Developer Intern',
      details: 'Develop APIs and support backend services.',
      deadline: '2026-07-15',
      duration: '2 months',
      languages: 'Java, Spring Boot',
      skills: 'APIs, Databases, Backend',
      favoriteTags: 'Java, Backend, APIs',
      status: 'Currently Hiring',
      archived: false,
      createdAt: '2026-04-28',
    },
    {
      id: 3,
      title: 'Data Analyst Intern',
      details: 'Analyze datasets and create reports.',
      deadline: '2026-05-20',
      duration: '1 month',
      languages: 'Python, SQL',
      skills: 'Data Analysis, SQL, Python',
      favoriteTags: 'Python, Data, Research',
      status: 'Currently Hiring',
      archived: false,
      createdAt: '2026-04-25',
    },
  ])

  const [selectedInternshipId, setSelectedInternshipId] = useState(1)
  const [internshipMessage, setInternshipMessage] = useState('')
  const [showApplicants, setShowApplicants] = useState(false)
  const [applicantSort, setApplicantSort] = useState('top')

  const [applications, setApplications] = useState([
    {
      id: 1,
      internshipId: 1,
      applicantName: 'Ahmed Ali',
      major: 'Computer Science',
      portfolioTags: ['React', 'UI/UX', 'Frontend'],
      contributions: 18,
      favoriteMatch: 95,
      status: 'Pending',
      submittedAt: 'Today, 10:30 AM',
    },
    {
      id: 2,
      internshipId: 1,
      applicantName: 'Omar Hassan',
      major: 'Business Informatics',
      portfolioTags: ['React', 'Marketing', 'Research'],
      contributions: 11,
      favoriteMatch: 78,
      status: 'Shortlisted',
      submittedAt: 'Apr 28, 2026',
    },
    {
      id: 3,
      internshipId: 2,
      applicantName: 'Sara Mohamed',
      major: 'Computer Engineering',
      portfolioTags: ['Java', 'Backend', 'APIs'],
      contributions: 22,
      favoriteMatch: 91,
      status: 'Pending',
      submittedAt: 'Yesterday, 4:15 PM',
    },
    {
      id: 4,
      internshipId: 2,
      applicantName: 'Youssef Adel',
      major: 'Computer Science',
      portfolioTags: ['Databases', 'Backend', 'Node.js'],
      contributions: 9,
      favoriteMatch: 72,
      status: 'Rejected',
      submittedAt: 'Apr 26, 2026',
    },
    {
      id: 5,
      internshipId: 3,
      applicantName: 'Mariam Samir',
      major: 'Data Science',
      portfolioTags: ['Python', 'SQL', 'Research'],
      contributions: 16,
      favoriteMatch: 88,
      status: 'Accepted',
      submittedAt: 'Apr 27, 2026',
    },
  ])

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New application received',
      message: 'Ahmed Ali applied for Frontend Developer Intern.',
      type: 'Application',
      date: 'Today, 10:30 AM',
      unread: true,
      target: 'Applications',
    },
    {
      id: 2,
      title: 'New application received',
      message: 'Sara Mohamed applied for Backend Developer Intern.',
      type: 'Application',
      date: 'Yesterday, 4:15 PM',
      unread: true,
      target: 'Applications',
    },
    {
      id: 3,
      title: 'Internship deadline reminder',
      message: 'The Data Analyst Intern application deadline is approaching.',
      type: 'Reminder',
      date: 'Apr 28, 2026',
      unread: false,
      target: 'My Internships',
    },
    {
      id: 4,
      title: 'Profile update suggested',
      message: 'Add your company location to make your profile more complete.',
      type: 'Profile',
      date: 'Apr 27, 2026',
      unread: false,
      target: 'Company Profile',
    },
  ])

  const selectedInternship =
    internships.find(internship => internship.id === selectedInternshipId) ||
    internships[0]

  const selectedInternshipApplicants = applications.filter(
    application => application.internshipId === selectedInternship?.id
  )

  const sortedSelectedApplicants = [...selectedInternshipApplicants].sort((a, b) => {
    if (applicantSort === 'top') return b.contributions - a.contributions
    if (applicantSort === 'match') return b.favoriteMatch - a.favoriteMatch
    return a.applicantName.localeCompare(b.applicantName)
  })

  const suggestedApplicants = sortedSelectedApplicants
    .filter(application => application.favoriteMatch >= 80)
    .sort((a, b) => b.favoriteMatch - a.favoriteMatch)

  const unreadNotificationsCount = notifications.filter(notification => notification.unread).length
  const activeInternships = internships.filter(internship => !internship.archived).length
  const archivedInternships = internships.filter(internship => internship.archived).length
  const totalApplications = applications.length
  const studentsInternedWithCompany = 1

  const profileCompletionFields = Object.values(companyProfile).filter(value => value).length
  const profileCompletionPercent = Math.round((profileCompletionFields / 6) * 100)

  const getPageSubtitle = () => {
    if (selectedSection === 'Home') return `${companyName} employer workspace`

    if (selectedSection === 'Company Profile') {
      return 'Manage company details, contact information, profile picture, and Google Maps location.'
    }

    if (selectedSection === 'My Internships') {
      return 'Create, edit, archive, and review applicants for your internships.'
    }

    if (selectedSection === 'Applications') {
      return 'Review applications submitted to your internship postings.'
    }

    return 'View employer notifications and important updates.'
  }

  const saveCompanyProfile = () => {
    setCompanyProfile(profileDraft)
    setProfileMessage('Company profile saved successfully.')
  }

  const cancelProfileChanges = () => {
    setProfileDraft(companyProfile)
    setProfileMessage('')
  }

  const handleProfileChange = (e) => {
    const { name, value } = e.target

    setProfileDraft({
      ...profileDraft,
      [name]: value,
    })
  }

  const openCamera = async () => {
    setCameraError('')
    setShowPhotoMenu(false)
    setShowCamera(true)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      setCameraError('Camera access was denied or is not available.')
    }
  }

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject

    if (stream) {
      stream.getTracks().forEach(track => track.stop())
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }

    setShowCamera(false)
  }

  const takePhoto = () => {
    const video = videoRef.current
    const canvas = canvasRef.current

    if (!video || !canvas) return

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const context = canvas.getContext('2d')
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    const imageData = canvas.toDataURL('image/png')
    setProfilePhoto(imageData)
    stopCamera()
  }

  const choosePhoto = (event) => {
    const file = event.target.files[0]

    if (!file) return

    const reader = new FileReader()

    reader.onload = () => {
      setProfilePhoto(reader.result)
      setShowPhotoMenu(false)
    }

    reader.readAsDataURL(file)
  }

  const removeProfilePhoto = () => {
    setProfilePhoto('')
    setShowPhotoMenu(false)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleInternshipChange = (e) => {
    const { name, value } = e.target

    const updatedInternships = internships.map(internship =>
      internship.id === selectedInternship.id
        ? { ...internship, [name]: value }
        : internship
    )

    setInternships(updatedInternships)
  }

  const addInternship = () => {
    const newInternship = {
      id: Date.now(),
      title: 'New Internship',
      details: '',
      deadline: '',
      duration: '',
      languages: '',
      skills: '',
      favoriteTags: '',
      status: 'Currently Hiring',
      archived: false,
      createdAt: new Date().toISOString().slice(0, 10),
    }

    setInternships([newInternship, ...internships])
    setSelectedInternshipId(newInternship.id)
    setShowApplicants(false)
    setInternshipMessage('New internship created. Add the details and save your changes.')
  }

  const saveInternshipChanges = () => {
    setInternshipMessage('Internship changes saved successfully.')
  }

  const deleteInternship = () => {
    if (!selectedInternship) return

    const confirmed = window.confirm('Are you sure you want to delete this internship?')
    if (!confirmed) return

    const remainingInternships = internships.filter(
      internship => internship.id !== selectedInternship.id
    )

    setInternships(remainingInternships)

    if (remainingInternships.length > 0) {
      setSelectedInternshipId(remainingInternships[0].id)
    } else {
      setSelectedInternshipId(null)
    }

    setShowApplicants(false)
    setInternshipMessage('Internship deleted successfully.')
  }

  const toggleArchiveInternship = () => {
    if (!selectedInternship) return

    const updatedInternships = internships.map(internship =>
      internship.id === selectedInternship.id
        ? { ...internship, archived: !internship.archived }
        : internship
    )

    setInternships(updatedInternships)
    setInternshipMessage(
      selectedInternship.archived
        ? 'Internship unarchived successfully.'
        : 'Internship archived successfully.'
    )
  }

  const updateApplicationStatus = (applicationId, newStatus) => {
    const updatedApplications = applications.map(application =>
      application.id === applicationId
        ? { ...application, status: newStatus }
        : application
    )

    setApplications(updatedApplications)
  }

  const markAllNotificationsRead = () => {
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      unread: false,
    }))

    setNotifications(updatedNotifications)
  }

  const openNotification = (notification) => {
    const updatedNotifications = notifications.map(item =>
      item.id === notification.id
        ? { ...item, unread: false }
        : item
    )

    setNotifications(updatedNotifications)
    setSelectedSection(notification.target)
  }

  return (
    <div style={pageStyle}>
      <aside style={sidebarStyle}>
        <h1 style={logoStyle}>GUCHub</h1>

        <div style={profileBoxStyle}>
          <div style={sidebarAvatarWrapperStyle}>
            <div style={avatarStyle}>
              {profilePhoto ? (
                <img src={profilePhoto} alt="Company profile" style={avatarImageStyle} />
              ) : (
                companyInitial
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowPhotoMenu(true)}
              style={sidebarEditPhotoButtonStyle}
              title="Edit profile picture"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.862 3.487L20.513 7.138M18.3 2.05C19.18 1.17 20.607 1.17 21.487 2.05C22.367 2.93 22.367 4.357 21.487 5.237L7.5 19.224L3 21L4.776 16.5L18.3 2.05Z"
                  stroke="#4B3A2F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div>
            <h3 style={profileNameStyle}>{companyName}</h3>
            <p style={profileRoleStyle}>Employer</p>
          </div>
        </div>

        <nav style={menuStyle}>
          {['Home', 'Company Profile', 'My Internships', 'Applications', 'Notifications'].map(item => (
            <button
              key={item}
              type="button"
              onClick={() => setSelectedSection(item)}
              style={selectedSection === item ? activeMenuItemStyle : menuItemStyle}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main style={mainStyle}>
        <div style={topBarStyle}></div>

        <div style={headerStyle}>
          <div>
            <h1 style={pageTitleStyle}>{selectedSection}</h1>
            <p style={pageSubtitleStyle}>{getPageSubtitle()}</p>
          </div>

          {unreadNotificationsCount > 0 && (
            <button
              type="button"
              onClick={() => setSelectedSection('Notifications')}
              style={notificationPillStyle}
            >
              {unreadNotificationsCount} unread notifications
            </button>
          )}
        </div>

        {selectedSection === 'Home' && (
          <>
            <section style={statsGridStyle}>
              <div style={statCardStyle}>
                <h2 style={statNumberStyle}>{internships.length}</h2>
                <p style={statLabelStyle}>Internship Postings</p>
              </div>

              <div style={statCardStyle}>
                <h2 style={statNumberStyle}>{activeInternships}</h2>
                <p style={statLabelStyle}>Active Internships</p>
              </div>

              <div style={statCardStyle}>
                <h2 style={statNumberStyle}>{totalApplications}</h2>
                <p style={statLabelStyle}>Applications Received</p>
              </div>

              <div style={statCardStyle}>
                <h2 style={statNumberStyle}>{studentsInternedWithCompany}</h2>
                <p style={statLabelStyle}>Students Interned With Us</p>
              </div>
            </section>

            <section style={homeGridStyle}>
              <div style={cardStyle}>
                <div style={sectionHeaderStyle}>
                  <h2 style={sectionTitleStyle}>Notifications</h2>

                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    style={smallButtonStyle}
                  >
                    Mark all as read
                  </button>
                </div>

                <div style={notificationListStyle}>
                  {notifications.map(notification => (
                    <div
                      key={notification.id}
                      onClick={() => openNotification(notification)}
                      style={{
                        ...notificationCardStyle,
                        borderLeft: notification.unread
                          ? '4px solid #C17F3E'
                          : '4px solid transparent',
                      }}
                    >
                      <div>
                        <h3 style={notificationTitleStyle}>{notification.title}</h3>
                        <p style={notificationMessageStyle}>{notification.message}</p>
                        <p style={dateTextStyle}>{notification.date}</p>
                      </div>

                      <span style={tagStyle}>{notification.type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={sideColumnStyle}>
                <div style={cardStyle}>
                  <h2 style={sectionTitleStyle}>Profile Completion</h2>

                  <div style={progressTrackStyle}>
                    <div
                      style={{
                        ...progressFillStyle,
                        width: `${profileCompletionPercent}%`,
                      }}
                    ></div>
                  </div>

                  <p style={textStyle}>
                    Your company profile is {profileCompletionPercent}% complete.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedSection('Company Profile')}
                    style={primaryButtonStyle}
                  >
                    Manage Company Profile
                  </button>
                </div>

                <div style={cardStyle}>
                  <h2 style={sectionTitleStyle}>Internship Summary</h2>

                  <ul style={summaryListStyle}>
                    <li>{internships.length} internship postings created.</li>
                    <li>{activeInternships} active internships.</li>
                    <li>{archivedInternships} archived internships.</li>
                    <li>{totalApplications} applications received.</li>
                    <li>{studentsInternedWithCompany} student interned with your company.</li>
                  </ul>

                  <button
                    type="button"
                    onClick={() => setSelectedSection('My Internships')}
                    style={primaryButtonStyle}
                  >
                    Manage Internships
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {selectedSection === 'Company Profile' && (
          <section style={profileGridStyle}>
            <div style={cardStyle}>
              <div style={companyPreviewStyle}>
                <div
                  style={largeAvatarStyle}
                  onClick={() => {
                    if (profilePhoto) setShowPhotoViewer(true)
                  }}
                  title={profilePhoto ? 'View profile picture' : ''}
                >
                  {profilePhoto ? (
                    <img src={profilePhoto} alt="Company profile" style={largeAvatarImageStyle} />
                  ) : (
                    companyInitial
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={choosePhoto}
                  style={{ display: 'none' }}
                />

                <h2 style={companyNameStyle}>{companyName}</h2>

                <p style={textStyle}>
                  {companyProfile.biography || 'No company biography added yet.'}
                </p>

                <span style={accountBadgeStyle}>Employer Account</span>
              </div>
            </div>

            <div style={cardStyle}>
              <div style={sectionHeaderStyle}>
                <div>
                  <h2 style={sectionTitleStyle}>Profile Information</h2>
                  <p style={sectionSubtitleStyle}>All fields are optional.</p>
                </div>

                <div style={buttonRowStyle}>
                  <button
                    type="button"
                    onClick={cancelProfileChanges}
                    style={smallButtonStyle}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={saveCompanyProfile}
                    style={saveButtonStyle}
                  >
                    Save
                  </button>
                </div>
              </div>

              {profileMessage && <p style={successMessageStyle}>{profileMessage}</p>}

              <label style={labelStyle}>Company Biography</label>
              <textarea
                name="biography"
                value={profileDraft.biography}
                onChange={handleProfileChange}
                placeholder="Write a short description about your company"
                style={textareaStyle}
              />

              <label style={labelStyle}>Company Address</label>
              <input
                name="address"
                value={profileDraft.address}
                onChange={handleProfileChange}
                placeholder="Enter company address"
                style={inputStyle}
              />

              <label style={labelStyle}>Contact Email</label>
              <input
                name="contactEmail"
                value={profileDraft.contactEmail}
                onChange={handleProfileChange}
                placeholder="example@company.com"
                style={inputStyle}
              />

              <label style={labelStyle}>Phone Number</label>
              <input
                name="phone"
                value={profileDraft.phone}
                onChange={handleProfileChange}
                placeholder="Enter company phone number"
                style={inputStyle}
              />

              <label style={labelStyle}>Website</label>
              <input
                name="website"
                value={profileDraft.website}
                onChange={handleProfileChange}
                placeholder="https://company.com"
                style={inputStyle}
              />

              <label style={labelStyle}>Company Location on Google Maps</label>
              <input
                name="location"
                value={profileDraft.location}
                onChange={handleProfileChange}
                placeholder="Example: Cairo Festival City, New Cairo"
                style={inputStyle}
              />

              {profileDraft.location && (
                <div style={mapPreviewStyle}>
                  <iframe
                    title="Company Location"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(profileDraft.location)}&output=embed`}
                    style={mapIframeStyle}
                    loading="lazy"
                  ></iframe>
                </div>
              )}
            </div>
          </section>
        )}

        {selectedSection === 'My Internships' && (
          <>
            <section style={statsGridStyle}>
              <div style={statCardStyle}>
                <h2 style={statNumberStyle}>{internships.length}</h2>
                <p style={statLabelStyle}>Total Internships</p>
              </div>

              <div style={statCardStyle}>
                <h2 style={statNumberStyle}>{activeInternships}</h2>
                <p style={statLabelStyle}>Active Internships</p>
              </div>

              <div style={statCardStyle}>
                <h2 style={statNumberStyle}>{archivedInternships}</h2>
                <p style={statLabelStyle}>Archived Internships</p>
              </div>

              <div style={statCardStyle}>
                <h2 style={statNumberStyle}>{totalApplications}</h2>
                <p style={statLabelStyle}>Applications Received</p>
              </div>
            </section>

            <div style={internshipsHeaderStyle}>
              <button type="button" onClick={addInternship} style={primarySmallButtonStyle}>
                Add Internship
              </button>
            </div>

            <section style={internshipsGridStyle}>
              <div style={cardStyle}>
                <div style={sectionHeaderStyle}>
                  <h2 style={sectionTitleStyle}>Internship List</h2>
                  <p style={sectionSubtitleStyle}>Click one to manage it</p>
                </div>

                <div style={internshipListStyle}>
                  {internships.map(internship => {
                    const applicantCount = applications.filter(
                      application => application.internshipId === internship.id
                    ).length

                    return (
                      <div
                        key={internship.id}
                        onClick={() => {
                          setSelectedInternshipId(internship.id)
                          setShowApplicants(false)
                          setInternshipMessage('')
                        }}
                        style={{
                          ...internshipItemStyle,
                          borderLeft:
                            selectedInternship?.id === internship.id
                              ? '4px solid #C17F3E'
                              : '4px solid transparent',
                        }}
                      >
                        <div>
                          <h3 style={internshipItemTitleStyle}>{internship.title}</h3>
                          <p style={dateTextStyle}>Deadline: {internship.deadline || 'Not set'}</p>
                        </div>

                        <span
                          style={{
                            ...statusBadgeStyle,
                            backgroundColor: internship.archived ? '#F3F3F3' : '#EAF6EA',
                            color: internship.archived ? '#6B5B4E' : '#2F6B3F',
                          }}
                        >
                          {internship.archived ? 'Archived' : internship.status}
                        </span>

                        <p style={textStyle}>{internship.details || 'No details added yet.'}</p>
                        <p style={dateTextStyle}>{applicantCount} applicants</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div style={internshipRightColumnStyle}>
                {selectedInternship ? (
                  <div style={cardStyle}>
                    <div style={sectionHeaderStyle}>
                      <div>
                        <h2 style={sectionTitleStyle}>Internship Details</h2>
                        <p style={sectionSubtitleStyle}>Created on {selectedInternship.createdAt}</p>
                      </div>

                      <span
                        style={{
                          ...statusBadgeStyle,
                          backgroundColor: selectedInternship.archived ? '#F3F3F3' : '#EAF6EA',
                          color: selectedInternship.archived ? '#6B5B4E' : '#2F6B3F',
                        }}
                      >
                        {selectedInternship.archived ? 'Archived' : selectedInternship.status}
                      </span>
                    </div>

                    {internshipMessage && <p style={successMessageStyle}>{internshipMessage}</p>}

                    <label style={labelStyle}>Internship Title</label>
                    <input
                      name="title"
                      value={selectedInternship.title}
                      onChange={handleInternshipChange}
                      style={inputStyle}
                    />

                    <label style={labelStyle}>Details / Responsibilities</label>
                    <textarea
                      name="details"
                      value={selectedInternship.details}
                      onChange={handleInternshipChange}
                      style={textareaStyle}
                    />

                    <div style={twoColumnStyle}>
                      <div>
                        <label style={labelStyle}>Application Deadline</label>
                        <input
                          name="deadline"
                          type="date"
                          value={selectedInternship.deadline}
                          onChange={handleInternshipChange}
                          style={inputStyle}
                        />
                      </div>

                      <div>
                        <label style={labelStyle}>Duration</label>
                        <input
                          name="duration"
                          value={selectedInternship.duration}
                          onChange={handleInternshipChange}
                          placeholder="1 month"
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div style={twoColumnStyle}>
                      <div>
                        <label style={labelStyle}>Programming Languages</label>
                        <input
                          name="languages"
                          value={selectedInternship.languages}
                          onChange={handleInternshipChange}
                          style={inputStyle}
                        />
                      </div>

                      <div>
                        <label style={labelStyle}>Hiring Status</label>
                        <select
                          name="status"
                          value={selectedInternship.status}
                          onChange={handleInternshipChange}
                          style={inputStyle}
                        >
                          <option value="Currently Hiring">Currently Hiring</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>
                    </div>

                    <label style={labelStyle}>Skills</label>
                    <input
                      name="skills"
                      value={selectedInternship.skills}
                      onChange={handleInternshipChange}
                      style={inputStyle}
                    />

                    <label style={labelStyle}>Favorite Portfolio Tags for Suggestions</label>
                    <input
                      name="favoriteTags"
                      value={selectedInternship.favoriteTags}
                      onChange={handleInternshipChange}
                      placeholder="React, UI/UX, Marketing, Research"
                      style={inputStyle}
                    />

                    <div style={buttonRowStyle}>
                      <button type="button" onClick={saveInternshipChanges} style={saveButtonStyle}>
                        Save Changes
                      </button>

                      <button type="button" onClick={toggleArchiveInternship} style={darkButtonStyle}>
                        {selectedInternship.archived ? 'Unarchive' : 'Archive'}
                      </button>

                      <button type="button" onClick={deleteInternship} style={dangerButtonStyle}>
                        Delete
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={cardStyle}>
                    <p style={textStyle}>Select or create an internship to manage it.</p>
                  </div>
                )}

                {selectedInternship && (
                  <div style={cardStyle}>
                    <div style={sectionHeaderStyle}>
                      <div>
                        <h2 style={sectionTitleStyle}>Applicants</h2>
                        <p style={sectionSubtitleStyle}>
                          View applicants and suggested matches for the selected internship.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowApplicants(!showApplicants)}
                        style={primarySmallButtonStyle}
                      >
                        {showApplicants ? '▲ Hide' : '▼ View'}
                      </button>
                    </div>

                    {showApplicants && (
                      <>
                        <div style={sectionHeaderStyle}>
                          <p style={sectionSubtitleStyle}>
                            Sort applicants by contribution level or portfolio match.
                          </p>

                          <select
                            value={applicantSort}
                            onChange={(e) => setApplicantSort(e.target.value)}
                            style={selectStyle}
                          >
                            <option value="top">Top Contributors</option>
                            <option value="match">Suggested by Favorite Tags</option>
                            <option value="name">Name</option>
                          </select>
                        </div>

                        <h3 style={smallTitleStyle}>Top Suggested Applicants</h3>

                        {suggestedApplicants.length === 0 ? (
                          <p style={textStyle}>No suggested applicants yet.</p>
                        ) : (
                          <div style={applicantListStyle}>
                            {suggestedApplicants.map(applicant => (
                              <div key={applicant.id} style={applicantCardStyle}>
                                <div>
                                  <strong>{applicant.applicantName}</strong>
                                  <p style={dateTextStyle}>
                                    {applicant.favoriteMatch}% match • {applicant.contributions} contributions
                                  </p>
                                </div>

                                <span style={tagStyle}>Suggested</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <h3 style={smallTitleStyle}>All Applicants</h3>

                        <div style={tableWrapperStyle}>
                          <table style={tableStyle}>
                            <thead>
                              <tr>
                                <th style={tableHeaderStyle}>Applicant</th>
                                <th style={tableHeaderStyle}>Major</th>
                                <th style={tableHeaderStyle}>Contributions</th>
                                <th style={tableHeaderStyle}>Match</th>
                                <th style={tableHeaderStyle}>Status</th>
                                <th style={tableHeaderStyle}>Action</th>
                              </tr>
                            </thead>

                            <tbody>
                              {sortedSelectedApplicants.map(applicant => (
                                <tr key={applicant.id} style={tableRowStyle}>
                                  <td style={tableCellStyle}>
                                    <strong>{applicant.applicantName}</strong>
                                    <p style={dateTextStyle}>{applicant.portfolioTags.join(', ')}</p>
                                  </td>

                                  <td style={tableCellStyle}>{applicant.major}</td>
                                  <td style={tableCellStyle}>{applicant.contributions}</td>
                                  <td style={tableCellStyle}>{applicant.favoriteMatch}%</td>

                                  <td style={tableCellStyle}>
                                    <span
                                      style={{
                                        ...statusBadgeStyle,
                                        backgroundColor:
                                          applicant.status === 'Accepted'
                                            ? '#EAF6EA'
                                            : applicant.status === 'Rejected'
                                              ? '#FDECEC'
                                              : applicant.status === 'Shortlisted'
                                                ? '#F5EFE7'
                                                : '#F3F3F3',
                                        color:
                                          applicant.status === 'Accepted'
                                            ? '#2F6B3F'
                                            : applicant.status === 'Rejected'
                                              ? '#C0392B'
                                              : applicant.status === 'Shortlisted'
                                                ? '#C17F3E'
                                                : '#6B5B4E',
                                      }}
                                    >
                                      {applicant.status}
                                    </span>
                                  </td>

                                  <td style={tableCellStyle}>
                                    <select
                                      value={applicant.status}
                                      onChange={(e) => updateApplicationStatus(applicant.id, e.target.value)}
                                      style={selectStyle}
                                    >
                                      <option value="Pending">Pending</option>
                                      <option value="Shortlisted">Shortlist</option>
                                      <option value="Accepted">Accept</option>
                                      <option value="Rejected">Reject</option>
                                    </select>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {sortedSelectedApplicants.length === 0 && (
                          <p style={textStyle}>No applicants have applied to this internship yet.</p>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {selectedSection === 'Applications' && (
          <section style={cardStyle}>
            <div style={sectionHeaderStyle}>
              <div>
                <h2 style={sectionTitleStyle}>Applications</h2>
                <p style={sectionSubtitleStyle}>
                  View and manage all applications submitted to your internship postings.
                </p>
              </div>
            </div>

            <div style={tableWrapperStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={tableHeaderStyle}>Applicant</th>
                    <th style={tableHeaderStyle}>Internship</th>
                    <th style={tableHeaderStyle}>Major</th>
                    <th style={tableHeaderStyle}>Submitted</th>
                    <th style={tableHeaderStyle}>Status</th>
                    <th style={tableHeaderStyle}>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.map(application => {
                    const internship = internships.find(item => item.id === application.internshipId)

                    return (
                      <tr key={application.id} style={tableRowStyle}>
                        <td style={tableCellStyle}>
                          <strong>{application.applicantName}</strong>
                        </td>

                        <td style={tableCellStyle}>{internship?.title || 'Deleted Internship'}</td>
                        <td style={tableCellStyle}>{application.major}</td>
                        <td style={tableCellStyle}>{application.submittedAt}</td>

                        <td style={tableCellStyle}>
                          <span
                            style={{
                              ...statusBadgeStyle,
                              backgroundColor:
                                application.status === 'Accepted'
                                  ? '#EAF6EA'
                                  : application.status === 'Rejected'
                                    ? '#FDECEC'
                                    : application.status === 'Shortlisted'
                                      ? '#F5EFE7'
                                      : '#F3F3F3',
                              color:
                                application.status === 'Accepted'
                                  ? '#2F6B3F'
                                  : application.status === 'Rejected'
                                    ? '#C0392B'
                                    : application.status === 'Shortlisted'
                                      ? '#C17F3E'
                                      : '#6B5B4E',
                            }}
                          >
                            {application.status}
                          </span>
                        </td>

                        <td style={tableCellStyle}>
                          <select
                            value={application.status}
                            onChange={(e) => updateApplicationStatus(application.id, e.target.value)}
                            style={selectStyle}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shortlisted">Shortlist</option>
                            <option value="Accepted">Accept</option>
                            <option value="Rejected">Reject</option>
                          </select>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {selectedSection === 'Notifications' && (
          <section style={cardStyle}>
            <div style={sectionHeaderStyle}>
              <div>
                <h2 style={sectionTitleStyle}>Notifications</h2>
                <p style={sectionSubtitleStyle}>
                  Click a notification to open its related section.
                </p>
              </div>

              <button
                type="button"
                onClick={markAllNotificationsRead}
                style={smallButtonStyle}
              >
                Mark all as read
              </button>
            </div>

            <div style={notificationListStyle}>
              {notifications.map(notification => (
                <div
                  key={notification.id}
                  onClick={() => openNotification(notification)}
                  style={{
                    ...notificationCardStyle,
                    borderLeft: notification.unread
                      ? '4px solid #C17F3E'
                      : '4px solid transparent',
                  }}
                >
                  <div>
                    <h3 style={notificationTitleStyle}>{notification.title}</h3>
                    <p style={notificationMessageStyle}>{notification.message}</p>
                    <p style={dateTextStyle}>{notification.date}</p>
                  </div>

                  <span
                    style={{
                      ...tagStyle,
                      backgroundColor: notification.unread ? '#F5EFE7' : '#F3F3F3',
                    }}
                  >
                    {notification.unread ? 'Unread' : 'Read'}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {showPhotoMenu && (
          <div style={modalOverlayStyle}>
            <div style={photoMenuModalStyle}>
              <h2 style={sectionTitleStyle}>Profile Picture</h2>

              <p style={modalSubtitleStyle}>
                Choose how you would like to update your company profile picture.
              </p>

              <div style={photoMenuActionsStyle}>
                <button
                  type="button"
                  onClick={() => {
                    setShowPhotoMenu(false)
                    setShowPhotoViewer(true)
                  }}
                  style={{
                    ...photoMenuButtonStyle,
                    opacity: profilePhoto ? 1 : 0.5,
                    cursor: profilePhoto ? 'pointer' : 'not-allowed',
                  }}
                  disabled={!profilePhoto}
                >
                  View Profile Picture
                </button>

                <button type="button" onClick={openCamera} style={photoMenuButtonStyle}>
                  Take a New Photo
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  style={photoMenuButtonStyle}
                >
                  Choose From Device
                </button>

                <button
                  type="button"
                  onClick={removeProfilePhoto}
                  style={{
                    ...photoMenuButtonStyle,
                    color: '#C0392B',
                  }}
                >
                  Remove Profile Picture
                </button>

                <button
                  type="button"
                  onClick={() => setShowPhotoMenu(false)}
                  style={photoMenuCancelButtonStyle}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {showPhotoViewer && (
          <div style={modalOverlayStyle}>
            <div style={photoViewerModalStyle}>
              <h2 style={sectionTitleStyle}>Profile Picture</h2>

              <div style={photoViewerImageWrapperStyle}>
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Company profile" style={photoViewerImageStyle} />
                ) : (
                  <div style={photoViewerFallbackStyle}>{companyInitial}</div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowPhotoViewer(false)}
                style={darkButtonStyle}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {showCamera && (
          <div style={modalOverlayStyle}>
            <div style={cameraModalStyle}>
              <h2 style={sectionTitleStyle}>Take Profile Picture</h2>

              {cameraError ? (
                <p style={errorMessageStyle}>{cameraError}</p>
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  style={cameraVideoStyle}
                />
              )}

              <canvas ref={canvasRef} style={{ display: 'none' }} />

              <div style={buttonRowStyle}>
                {!cameraError && (
                  <button type="button" onClick={takePhoto} style={saveButtonStyle}>
                    Take Photo
                  </button>
                )}

                <button type="button" onClick={stopCamera} style={darkButtonStyle}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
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
  padding: '24px 20px',
  color: '#FFFFFF',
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

const sidebarAvatarWrapperStyle = {
  position: 'relative',
  width: '54px',
  height: '54px',
  flexShrink: 0,
}

const sidebarEditPhotoButtonStyle = {
  position: 'absolute',
  right: '-3px',
  bottom: '-3px',
  width: '24px',
  height: '24px',
  borderRadius: '50%',
  border: '2px solid #FFFFFF',
  backgroundColor: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  padding: 0,
  boxShadow: '0 2px 6px rgba(0,0,0,0.22)',
}

const avatarStyle = {
  width: '54px',
  height: '54px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '24px',
  fontWeight: 'bold',
  overflow: 'hidden',
}

const avatarImageStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '50%',
  objectFit: 'cover',
}

const profileNameStyle = {
  margin: 0,
  fontSize: '18px',
  color: '#FFFFFF',
}

const profileRoleStyle = {
  margin: 0,
  fontSize: '13px',
  color: '#D9C7B8',
}

const menuStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
}

const menuItemStyle = {
  border: 'none',
  backgroundColor: 'transparent',
  color: '#F3E9DF',
  padding: '12px 14px',
  borderRadius: '10px',
  textAlign: 'left',
  fontSize: '15px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const activeMenuItemStyle = {
  ...menuItemStyle,
  backgroundColor: 'rgba(255,255,255,0.08)',
  color: '#FFFFFF',
}

const mainStyle = {
  flex: 1,
  padding: '24px 28px',
  overflowX: 'hidden',
}

const topBarStyle = {
  height: '18px',
  backgroundColor: '#4B4B4B',
  borderRadius: '6px',
  marginBottom: '22px',
}

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '20px',
  alignItems: 'center',
  marginBottom: '24px',
}

const pageTitleStyle = {
  fontSize: '32px',
  color: '#4B3A2F',
  margin: 0,
}

const pageSubtitleStyle = {
  color: '#8A7B6F',
  fontSize: '15px',
  marginTop: '6px',
}

const notificationPillStyle = {
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#C17F3E',
  padding: '10px 14px',
  borderRadius: '999px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '18px',
  marginBottom: '24px',
}

const statCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '22px',
  borderLeft: '4px solid #C17F3E',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const statNumberStyle = {
  margin: 0,
  fontSize: '34px',
  color: '#4B3A2F',
}

const statLabelStyle = {
  marginTop: '6px',
  color: '#8A7B6F',
  fontSize: '14px',
}

const homeGridStyle = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr',
  gap: '24px',
  alignItems: 'start',
}

const sideColumnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
}

const cardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '22px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const sectionHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '16px',
  alignItems: 'center',
  marginBottom: '18px',
}

const sectionTitleStyle = {
  color: '#4B3A2F',
  fontSize: '24px',
  margin: 0,
}

const smallTitleStyle = {
  color: '#4B3A2F',
  fontSize: '18px',
  marginTop: '18px',
  marginBottom: '10px',
}

const sectionSubtitleStyle = {
  color: '#8A7B6F',
  fontSize: '14px',
  marginTop: '6px',
  marginBottom: 0,
}

const notificationListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
}

const notificationCardStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '18px',
  backgroundColor: '#FFFFFF',
  border: '1px solid #F1E7DC',
  borderRadius: '12px',
  padding: '16px',
  cursor: 'pointer',
}

const notificationTitleStyle = {
  margin: 0,
  color: '#4B3A2F',
  fontSize: '17px',
}

const notificationMessageStyle = {
  color: '#6B5B4E',
  fontSize: '14px',
  marginTop: '8px',
  marginBottom: '6px',
}

const dateTextStyle = {
  color: '#9E8F83',
  fontSize: '12px',
  margin: 0,
}

const tagStyle = {
  display: 'inline-block',
  alignSelf: 'flex-start',
  padding: '6px 10px',
  borderRadius: '999px',
  backgroundColor: '#F5EFE7',
  color: '#C17F3E',
  fontSize: '12px',
  fontWeight: 'bold',
}

const progressTrackStyle = {
  height: '10px',
  backgroundColor: '#EFE4D8',
  borderRadius: '999px',
  overflow: 'hidden',
  marginBottom: '16px',
}

const progressFillStyle = {
  height: '100%',
  backgroundColor: '#C17F3E',
  borderRadius: '999px',
}

const textStyle = {
  color: '#6B5B4E',
  lineHeight: '1.5',
  fontSize: '14px',
}

const primaryButtonStyle = {
  width: '100%',
  border: 'none',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '12px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '12px',
}

const smallButtonStyle = {
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '9px 12px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const primarySmallButtonStyle = {
  border: 'none',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const saveButtonStyle = {
  border: 'none',
  backgroundColor: '#7AA874',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const darkButtonStyle = {
  border: 'none',
  backgroundColor: '#4B4B4B',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const dangerButtonStyle = {
  border: 'none',
  backgroundColor: '#C0392B',
  color: '#FFFFFF',
  padding: '10px 14px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const summaryListStyle = {
  color: '#6B5B4E',
  lineHeight: '1.9',
  paddingLeft: '18px',
  fontSize: '14px',
}

const tableWrapperStyle = {
  overflowX: 'auto',
}

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: '14px',
}

const tableHeaderStyle = {
  textAlign: 'left',
  padding: '12px',
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  borderBottom: '1px solid #E0D5C5',
}

const tableRowStyle = {
  borderBottom: '1px solid #F1E7DC',
}

const tableCellStyle = {
  padding: '12px',
  color: '#6B5B4E',
  verticalAlign: 'middle',
}

const statusBadgeStyle = {
  display: 'inline-block',
  padding: '6px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const selectStyle = {
  padding: '9px 12px',
  borderRadius: '8px',
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  fontWeight: 'bold',
  outline: 'none',
}

const profileGridStyle = {
  display: 'grid',
  gridTemplateColumns: '360px 1fr',
  gap: '24px',
  alignItems: 'start',
}

const companyPreviewStyle = {
  textAlign: 'center',
}

const largeAvatarStyle = {
  width: '112px',
  height: '112px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '44px',
  fontWeight: 'bold',
  overflow: 'hidden',
  cursor: 'pointer',
  margin: '8px auto 20px',
}

const largeAvatarImageStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '50%',
  objectFit: 'cover',
}

const companyNameStyle = {
  color: '#4B3A2F',
  fontSize: '24px',
  marginBottom: '14px',
}

const accountBadgeStyle = {
  display: 'inline-block',
  marginTop: '18px',
  padding: '10px 14px',
  borderRadius: '10px',
  backgroundColor: '#F5EFE7',
  color: '#4B3A2F',
  fontWeight: 'bold',
}

const labelStyle = {
  display: 'block',
  color: '#4B3A2F',
  marginTop: '14px',
  marginBottom: '6px',
  fontSize: '13px',
  fontWeight: 'bold',
}

const inputStyle = {
  width: '100%',
  padding: '11px 12px',
  borderRadius: '8px',
  border: '1px solid #E0D5C5',
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
}

const textareaStyle = {
  ...inputStyle,
  minHeight: '110px',
  resize: 'vertical',
}

const buttonRowStyle = {
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  flexWrap: 'wrap',
  marginTop: '18px',
}

const successMessageStyle = {
  backgroundColor: '#EAF6EA',
  color: '#2F6B3F',
  padding: '10px 12px',
  borderRadius: '8px',
  fontSize: '14px',
  marginTop: '14px',
  marginBottom: '14px',
}

const errorMessageStyle = {
  backgroundColor: '#FDECEC',
  color: '#C0392B',
  padding: '10px 12px',
  borderRadius: '8px',
  fontSize: '14px',
  marginTop: '14px',
}

const mapPreviewStyle = {
  marginTop: '14px',
  borderRadius: '12px',
  overflow: 'hidden',
  border: '1px solid #E0D5C5',
}

const mapIframeStyle = {
  width: '100%',
  height: '260px',
  border: 'none',
}

const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.55)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
}

const photoMenuModalStyle = {
  width: '380px',
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '24px',
  boxShadow: '0 10px 40px rgba(0,0,0,0.25)',
}

const modalSubtitleStyle = {
  color: '#8A7B6F',
  fontSize: '14px',
  lineHeight: '1.5',
  marginTop: '8px',
  marginBottom: '18px',
}

const photoMenuActionsStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
}

const photoMenuButtonStyle = {
  width: '100%',
  border: '1px solid #E0D5C5',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '12px',
  borderRadius: '10px',
  fontWeight: 'bold',
  cursor: 'pointer',
  textAlign: 'center',
}

const photoMenuCancelButtonStyle = {
  width: '100%',
  border: 'none',
  backgroundColor: '#F3F3F3',
  color: '#4B3A2F',
  padding: '12px',
  borderRadius: '10px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const photoViewerModalStyle = {
  width: '420px',
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '24px',
  boxShadow: '0 10px 40px rgba(0,0,0,0.25)',
  textAlign: 'center',
}

const photoViewerImageWrapperStyle = {
  width: '260px',
  height: '260px',
  borderRadius: '50%',
  margin: '24px auto',
  overflow: 'hidden',
  backgroundColor: '#C17F3E',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

const photoViewerImageStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
}

const photoViewerFallbackStyle = {
  color: '#FFFFFF',
  fontSize: '86px',
  fontWeight: 'bold',
}

const cameraModalStyle = {
  width: '460px',
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '24px',
  boxShadow: '0 10px 40px rgba(0,0,0,0.25)',
}

const cameraVideoStyle = {
  width: '100%',
  borderRadius: '12px',
  backgroundColor: '#000000',
  marginTop: '16px',
}

const internshipsHeaderStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  marginBottom: '18px',
}

const internshipsGridStyle = {
  display: 'grid',
  gridTemplateColumns: '380px 1fr',
  gap: '24px',
  alignItems: 'start',
}

const internshipRightColumnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
}

const internshipListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
}

const internshipItemStyle = {
  border: '1px solid #E0D5C5',
  borderRadius: '12px',
  padding: '14px',
  cursor: 'pointer',
  backgroundColor: '#FFFDF9',
}

const internshipItemTitleStyle = {
  color: '#4B3A2F',
  fontSize: '17px',
  margin: 0,
}

const twoColumnStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '14px',
}

const applicantListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  marginBottom: '18px',
}

const applicantCardStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px',
  borderRadius: '10px',
  backgroundColor: '#F8F4EE',
  color: '#4B3A2F',
}

export default EmployerDashboard
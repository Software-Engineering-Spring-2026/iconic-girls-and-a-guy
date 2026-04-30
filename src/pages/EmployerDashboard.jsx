import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

function EmployerDashboard() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()

  const companyName = currentUser?.companyName || 'Employer'
  const userEmail = currentUser?.email || 'default'

  const logoStorageKey = `company_logo_${userEmail}`
  const profileStorageKey = `company_profile_${userEmail}`
  const internshipsStorageKey = `company_internships_${userEmail}`

  const savedProfile = JSON.parse(localStorage.getItem(profileStorageKey)) || {}

  const defaultInternships = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      hiringStatus: 'Currently Hiring',
      archived: false,
    },
    {
      id: 2,
      title: 'Backend Developer Intern',
      hiringStatus: 'Currently Hiring',
      archived: false,
    },
  ]

  const defaultApplications = {
    1: [
      {
        id: 1,
        studentName: 'Ahmed Ali',
        status: 'Nominated',
      },
      {
        id: 2,
        studentName: 'Mariam Hassan',
        status: 'Nominated',
      },
      {
        id: 3,
        studentName: 'Omar Samir',
        status: 'Rejected',
      },
    ],
    2: [
      {
        id: 4,
        studentName: 'Sara Mohamed',
        status: 'Nominated',
      },
      {
        id: 5,
        studentName: 'Youssef Adel',
        status: 'Accepted',
      },
    ],
  }

  const savedInternships =
    JSON.parse(localStorage.getItem(internshipsStorageKey)) || defaultInternships

  const savedApplications =
    JSON.parse(localStorage.getItem(`${internshipsStorageKey}_applications`)) || defaultApplications

  const studentsInternedCount = Object.values(savedApplications)
    .flat()
    .filter(application => application.status === 'Accepted')
    .length

  const postedInternshipsCount = savedInternships.length

  const applicationsReceivedCount = Object.values(savedApplications).flat().length

  const [companyLogo, setCompanyLogo] = useState(() => {
    return localStorage.getItem(logoStorageKey)
  })

  const [showLogoMenu, setShowLogoMenu] = useState(false)
  const [viewingLogo, setViewingLogo] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [cameraStream, setCameraStream] = useState(null)

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New application received',
      message: 'Ahmed Ali applied for Frontend Developer Intern.',
      time: 'Today, 10:30 AM',
      unread: true,
      type: 'Application',
    },
    {
      id: 2,
      title: 'New application received',
      message: 'Sara Mohamed applied for Backend Developer Intern.',
      time: 'Yesterday, 4:15 PM',
      unread: true,
      type: 'Application',
    },
    {
      id: 3,
      title: 'Internship deadline reminder',
      message: 'The Data Analyst Intern application deadline is approaching.',
      time: 'Apr 28, 2026',
      unread: false,
      type: 'Reminder',
    },
    {
      id: 4,
      title: 'Profile update suggested',
      message: 'Add your company location to make your profile more complete.',
      time: 'Apr 27, 2026',
      unread: false,
      type: 'Profile',
    },
  ])

  const unreadCount = notifications.filter(note => note.unread).length

  const profileItems = [
    savedProfile.biography,
    savedProfile.address,
    savedProfile.contactEmail,
    savedProfile.phone,
    savedProfile.website,
    savedProfile.location,
    companyLogo,
  ]

  const completedProfileItems = profileItems.filter(Boolean).length
  const profileCompletion = Math.round((completedProfileItems / profileItems.length) * 100)

  const handleMarkAllRead = () => {
    const updatedNotifications = notifications.map(note => ({
      ...note,
      unread: false,
    }))

    setNotifications(updatedNotifications)
  }

  const handleLogoUpload = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      setCompanyLogo(reader.result)
      localStorage.setItem(logoStorageKey, reader.result)
      setShowLogoMenu(false)
    }

    reader.readAsDataURL(file)
  }

  const handleDeleteLogo = () => {
    setCompanyLogo(null)
    localStorage.removeItem(logoStorageKey)
    setShowLogoMenu(false)
  }

  const handleViewLogo = () => {
    if (!companyLogo) {
      alert('No company logo uploaded yet')
      return
    }

    setViewingLogo(true)
    setShowLogoMenu(false)
  }

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })

      setCameraStream(stream)
      setShowCamera(true)
      setShowLogoMenu(false)

      setTimeout(() => {
        const video = document.getElementById('camera-video')
        if (video) {
          video.srcObject = stream
        }
      }, 100)
    } catch (error) {
      alert('Camera access was denied or is not available')
    }
  }

  const closeCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop())
    }

    setCameraStream(null)
    setShowCamera(false)
  }

  const capturePhoto = () => {
    const video = document.getElementById('camera-video')

    if (!video) {
      alert('Camera is not ready yet')
      return
    }

    const canvas = document.createElement('canvas')

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const context = canvas.getContext('2d')
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    const imageData = canvas.toDataURL('image/png')

    setCompanyLogo(imageData)
    localStorage.setItem(logoStorageKey, imageData)

    closeCamera()
  }

  return (
    <div style={pageStyle}>
      <div style={sidebarStyle}>
        <div>
          <h1 style={logoStyle}>GUCHub</h1>

          <div style={profileBoxStyle}>
            <div style={logoWrapperStyle}>
              {companyLogo ? (
                <img
                  src={companyLogo}
                  alt="Company Logo"
                  style={companyLogoStyle}
                />
              ) : (
                <div style={avatarStyle}>
                  {companyName.charAt(0).toUpperCase()}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowLogoMenu(!showLogoMenu)}
                style={editLogoButtonStyle}
                title="Edit company logo"
              >
                ✎
              </button>

              {showLogoMenu && (
                <div style={logoMenuStyle}>
                  <label style={logoMenuItemStyle}>
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      style={{ display: 'none' }}
                    />
                  </label>

                  <button
                    type="button"
                    onClick={openCamera}
                    style={logoMenuButtonStyle}
                  >
                    Take Photo
                  </button>

                  <button
                    type="button"
                    onClick={handleViewLogo}
                    style={logoMenuButtonStyle}
                  >
                    View Photo
                  </button>

                  <button
                    type="button"
                    onClick={handleDeleteLogo}
                    style={deleteLogoButtonStyle}
                  >
                    Delete Photo
                  </button>
                </div>
              )}
            </div>

            <div>
              <div style={profileNameStyle}>{companyName}</div>
              <div style={profileRoleStyle}>Employer</div>
            </div>
          </div>

          <div style={menuStyle}>
            <div style={menuItemActiveStyle}>Home</div>

            <div
              style={menuItemStyle}
              onClick={() => navigate('/employer/profile')}
            >
              Company Profile
            </div>

            <div
              style={menuItemStyle}
              onClick={() => navigate('/employer/internships')}
            >
              My Internships
            </div>

            <div
              style={menuItemStyle}
              onClick={() => navigate('/portfolios')}
            >
              Student Portfolios
            </div>

            <div
              style={menuItemStyle}
              onClick={() => navigate('/projects')}
            >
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
            <h1 style={titleStyle}>Home</h1>
            <p style={subtitleStyle}>{companyName} employer workspace</p>
          </div>

          <div style={headerBadgeStyle}>
            {unreadCount} unread notification{unreadCount === 1 ? '' : 's'}
          </div>
        </div>

        <div style={contentGridStyle}>
          <div>
            <div style={sectionHeaderStyle}>
              <h2 style={sectionTitleStyle}>Notifications</h2>

              <button
                type="button"
                onClick={handleMarkAllRead}
                style={smallButtonStyle}
              >
                Mark all as read
              </button>
            </div>

            {notifications.map(note => (
              <div
                key={note.id}
                style={{
                  ...notificationCardStyle,
                  borderLeft: note.unread ? '4px solid #C17F3E' : '4px solid transparent',
                }}
              >
                <div style={notificationTopRowStyle}>
                  <div>
                    <h3 style={notificationTitleStyle}>{note.title}</h3>
                    <p style={notificationMessageStyle}>{note.message}</p>
                  </div>

                  <span
                    style={{
                      ...notificationTagStyle,
                      backgroundColor: note.unread ? '#F5EFE7' : '#F3F3F3',
                      color: note.unread ? '#C17F3E' : '#8A7B6F',
                    }}
                  >
                    {note.type}
                  </span>
                </div>

                <p style={notificationTimeStyle}>{note.time}</p>
              </div>
            ))}
          </div>

          <div>
            <div style={sideCardStyle}>
              <h2 style={sideCardTitleStyle}>Profile Completion</h2>

              <div style={progressOuterStyle}>
                <div
                  style={{
                    ...progressInnerStyle,
                    width: `${profileCompletion}%`,
                  }}
                ></div>
              </div>

              <p style={sideCardTextStyle}>
                Complete your company profile to help students understand your company better.
              </p>

              <button
                type="button"
                onClick={() => navigate('/employer/profile')}
                style={primaryButtonStyle}
              >
                Manage Company Profile
              </button>
            </div>

            <div style={sideCardStyle}>
              <h2 style={sideCardTitleStyle}>Internship Summary</h2>

              <div style={activityItemStyle}>
                <span style={activityDotStyle}></span>
                <p style={activityTextStyle}>
                  {postedInternshipsCount} internship posting{postedInternshipsCount === 1 ? '' : 's'} created.
                </p>
              </div>

              <div style={activityItemStyle}>
                <span style={activityDotStyle}></span>
                <p style={activityTextStyle}>
                  {applicationsReceivedCount} application{applicationsReceivedCount === 1 ? '' : 's'} received.
                </p>
              </div>

              <div style={activityItemStyle}>
                <span style={activityDotStyle}></span>
                <p style={activityTextStyle}>
                  {studentsInternedCount} student{studentsInternedCount === 1 ? '' : 's'} interned with your company.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/employer/internships')}
                style={primaryButtonStyle}
              >
                Manage Internships
              </button>
            </div>
          </div>
        </div>
      </div>

      {viewingLogo && (
        <div style={modalOverlayStyle} onClick={() => setViewingLogo(false)}>
          <div style={modalBoxStyle} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setViewingLogo(false)}
              style={closeModalButtonStyle}
            >
              ×
            </button>

            <h2 style={modalTitleStyle}>Company Logo</h2>

            <img
              src={companyLogo}
              alt="Company Logo Preview"
              style={modalImageStyle}
            />
          </div>
        </div>
      )}

      {showCamera && (
        <div style={modalOverlayStyle}>
          <div style={cameraBoxStyle}>
            <button
              type="button"
              onClick={closeCamera}
              style={closeModalButtonStyle}
            >
              ×
            </button>

            <h2 style={modalTitleStyle}>Take Company Logo Photo</h2>

            <video
              id="camera-video"
              autoPlay
              playsInline
              style={cameraVideoStyle}
            />

            <button
              type="button"
              onClick={capturePhoto}
              style={captureButtonStyle}
            >
              Capture Photo
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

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
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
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
  position: 'relative',
}

const logoWrapperStyle = {
  position: 'relative',
  width: '52px',
  height: '52px',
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

const editLogoButtonStyle = {
  position: 'absolute',
  right: '-5px',
  bottom: '-5px',
  width: '24px',
  height: '24px',
  borderRadius: '50%',
  backgroundColor: '#FFFFFF',
  color: '#2C1810',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '15px',
  cursor: 'pointer',
  border: '2px solid #C17F3E',
  fontWeight: 'bold',
}

const logoMenuStyle = {
  position: 'absolute',
  top: '62px',
  left: '0',
  width: '160px',
  backgroundColor: '#FFFFFF',
  borderRadius: '10px',
  boxShadow: '0 8px 22px rgba(0,0,0,0.25)',
  padding: '8px',
  zIndex: 100,
}

const logoMenuItemStyle = {
  display: 'block',
  width: '100%',
  padding: '10px 12px',
  boxSizing: 'border-box',
  borderRadius: '8px',
  cursor: 'pointer',
  color: '#2C1810',
  fontSize: '14px',
  backgroundColor: '#FFFFFF',
}

const logoMenuButtonStyle = {
  width: '100%',
  padding: '10px 12px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  color: '#2C1810',
  fontSize: '14px',
  backgroundColor: '#FFFFFF',
  textAlign: 'left',
}

const deleteLogoButtonStyle = {
  width: '100%',
  padding: '10px 12px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  color: '#C0392B',
  fontSize: '14px',
  backgroundColor: '#FFFFFF',
  textAlign: 'left',
}

const profileNameStyle = {
  fontSize: '18px',
  fontWeight: 'bold',
  color: '#FFFFFF',
}

const profileRoleStyle = {
  fontSize: '13px',
  color: '#D9C7B8',
}

const menuStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  marginTop: '10px',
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
  backgroundColor: '#F8F4EE',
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

const subtitleStyle = {
  color: '#8A7B6F',
  fontSize: '15px',
  marginTop: '6px',
  marginBottom: 0,
}

const headerBadgeStyle = {
  backgroundColor: '#FFFFFF',
  color: '#C17F3E',
  border: '1px solid #E0D5C5',
  padding: '10px 14px',
  borderRadius: '999px',
  fontSize: '14px',
  fontWeight: 'bold',
}

const contentGridStyle = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr',
  gap: '24px',
  alignItems: 'start',
}

const sectionHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '12px',
}

const sectionTitleStyle = {
  fontSize: '26px',
  color: '#4B3A2F',
  margin: 0,
}

const smallButtonStyle = {
  border: '1px solid #D7C8B8',
  backgroundColor: '#FFFFFF',
  color: '#4B3A2F',
  padding: '9px 13px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
}

const notificationCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '16px',
  marginBottom: '14px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const notificationTopRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '14px',
}

const notificationTitleStyle = {
  color: '#4B3A2F',
  margin: 0,
  fontSize: '17px',
}

const notificationMessageStyle = {
  color: '#6B5B4E',
  marginTop: '7px',
  marginBottom: 0,
  fontSize: '14px',
  lineHeight: '1.5',
}

const notificationTimeStyle = {
  color: '#9E8F83',
  fontSize: '12px',
  marginTop: '10px',
  marginBottom: 0,
}

const notificationTagStyle = {
  height: 'fit-content',
  padding: '6px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
}

const sideCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '22px',
  marginBottom: '18px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const sideCardTitleStyle = {
  color: '#4B3A2F',
  fontSize: '21px',
  marginTop: 0,
  marginBottom: '14px',
}

const sideCardTextStyle = {
  color: '#6B5B4E',
  fontSize: '14px',
  lineHeight: '1.5',
}

const progressOuterStyle = {
  width: '100%',
  height: '10px',
  backgroundColor: '#F1E7DC',
  borderRadius: '999px',
  overflow: 'hidden',
  marginBottom: '12px',
}

const progressInnerStyle = {
  height: '100%',
  backgroundColor: '#C17F3E',
  borderRadius: '999px',
}

const primaryButtonStyle = {
  border: 'none',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '11px 16px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  width: '100%',
  marginTop: '8px',
}

const activityItemStyle = {
  display: 'flex',
  gap: '10px',
  alignItems: 'flex-start',
  marginBottom: '12px',
}

const activityDotStyle = {
  width: '9px',
  height: '9px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  marginTop: '6px',
  flexShrink: 0,
}

const activityTextStyle = {
  color: '#6B5B4E',
  fontSize: '14px',
  margin: 0,
  lineHeight: '1.5',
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
  width: '360px',
  maxWidth: '90%',
  textAlign: 'center',
  position: 'relative',
}

const closeModalButtonStyle = {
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
  marginBottom: '18px',
}

const modalImageStyle = {
  width: '220px',
  height: '220px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '3px solid #C17F3E',
}

const cameraBoxStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  padding: '24px',
  width: '480px',
  maxWidth: '90%',
  textAlign: 'center',
  position: 'relative',
}

const cameraVideoStyle = {
  width: '100%',
  maxHeight: '320px',
  borderRadius: '12px',
  backgroundColor: '#000000',
  objectFit: 'cover',
  marginBottom: '18px',
}

const captureButtonStyle = {
  border: 'none',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  padding: '12px 20px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

export default EmployerDashboard
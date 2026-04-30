import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

function EmployerProfilePage() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()

  const companyName = currentUser?.companyName || 'Employer'
  const userEmail = currentUser?.email || 'default'

  const profileStorageKey = `company_profile_${userEmail}`
  const logoStorageKey = `company_logo_${userEmail}`

  const emptyProfile = {
    biography: '',
    address: '',
    contactEmail: currentUser?.email || '',
    phone: '',
    website: '',
    location: '',
  }

  const savedProfile =
    JSON.parse(localStorage.getItem(profileStorageKey)) || emptyProfile

  const [profile, setProfile] = useState(savedProfile)
  const [draftProfile, setDraftProfile] = useState(savedProfile)
  const [isEditing, setIsEditing] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const [companyLogo, setCompanyLogo] = useState(() => {
    return localStorage.getItem(logoStorageKey)
  })

  const [showLogoMenu, setShowLogoMenu] = useState(false)
  const [viewingLogo, setViewingLogo] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [cameraStream, setCameraStream] = useState(null)

  const hasProfileInfo =
    profile.biography ||
    profile.address ||
    profile.contactEmail ||
    profile.phone ||
    profile.website ||
    profile.location

  const handleChange = (e) => {
    setDraftProfile({
      ...draftProfile,
      [e.target.name]: e.target.value,
    })
  }

  const handleCancel = () => {
    setDraftProfile(profile)
    setMessage('')
    setError('')
  }

  const handleSave = () => {
    if (draftProfile.contactEmail && !draftProfile.contactEmail.includes('@')) {
      setError('Contact email must contain @')
      setMessage('')
      return
    }

    setProfile(draftProfile)
    localStorage.setItem(profileStorageKey, JSON.stringify(draftProfile))
    setError('')
    setMessage('Company profile updated successfully')
  }

  const handleRemove = () => {
    const confirmed = window.confirm(
      'Are you sure you want to remove all company profile information?'
    )

    if (!confirmed) return

    setProfile(emptyProfile)
    setDraftProfile(emptyProfile)
    localStorage.removeItem(profileStorageKey)
    setError('')
    setMessage('Company profile information removed')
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

  const displayProfile = draftProfile
  const mapLocation = displayProfile.location || displayProfile.address

  return (
    <div style={pageStyle}>
      {/* Sidebar */}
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
            <div
              style={menuItemStyle}
              onClick={() => navigate('/employer-dashboard')}
            >
              Home
            </div>

            <div style={menuItemActiveStyle}>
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
              onClick={() => navigate('/employer/applications')}
            >
              Applications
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

      {/* Main Content */}
      <div style={mainStyle}>
        <div style={topBarStyle}></div>

        <div style={headerStyle}>
          <div>
            <h1 style={titleStyle}>Company Profile</h1>
            <p style={subtitleStyle}>
              Manage company details, logo, contact information, and location.
            </p>
          </div>

          <button
            onClick={() => navigate('/employer-dashboard')}
            style={backButtonStyle}
          >
            Back to Dashboard
          </button>
        </div>

        <div style={contentGridStyle}>
          {/* Summary Card */}
          <div style={summaryCardStyle}>
            <div style={largeLogoWrapperStyle}>
              {companyLogo ? (
                <img
                  src={companyLogo}
                  alt="Company Logo"
                  style={largeCompanyLogoStyle}
                />
              ) : (
                <div style={largeAvatarStyle}>
                  {companyName.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            <h2 style={companyNameStyle}>{companyName}</h2>

            <p style={summaryTextStyle}>
              {profile.biography || 'No company biography added yet.'}
            </p>

            <div style={statusBoxStyle}>
              <span style={statusDotStyle}></span>
              Employer Account
            </div>
          </div>

          {/* Profile Card */}
          <div style={formCardStyle}>
            <div style={cardHeaderStyle}>
              <div>
                <h2 style={sectionTitleStyle}>Profile Information</h2>
                <p style={smallHintStyle}>All fields are optional.</p>
              </div>

              <div style={actionButtonsStyle}>
                <button onClick={handleCancel} style={cancelButtonStyle}>
                  Cancel
                </button>
                <button onClick={handleSave} style={saveButtonStyle}>
                  Save
                </button>
              </div>
            </div>

            {message && <p style={successMessageStyle}>{message}</p>}
            {error && <p style={errorMessageStyle}>{error}</p>}

            {!hasProfileInfo && (
              <div style={emptyStateStyle}>
                No company profile information has been added yet. Add details and click Save.
              </div>
            )}

            <label style={labelStyle}>Company Biography</label>
            <textarea
              name="biography"
              placeholder="Write a short description about your company"
              value={displayProfile.biography}
              onChange={handleChange}
              style={{
                ...inputStyle,
                minHeight: '110px',
                resize: 'vertical',
              }}
            />

            <label style={labelStyle}>Company Address</label>
            <input
              name="address"
              placeholder="Enter company address"
              value={displayProfile.address}
              onChange={handleChange}
              style={inputStyle}
            />

            <label style={labelStyle}>Contact Email</label>
            <input
              name="contactEmail"
              type="email"
              placeholder="hr@company.com"
              value={displayProfile.contactEmail}
              onChange={handleChange}
              style={inputStyle}
            />

            <label style={labelStyle}>Phone Number</label>
            <input
              name="phone"
              placeholder="Enter company phone number"
              value={displayProfile.phone}
              onChange={handleChange}
              style={inputStyle}
            />

            <label style={labelStyle}>Website</label>
            <input
              name="website"
              placeholder="https://company.com"
              value={displayProfile.website}
              onChange={handleChange}
              style={inputStyle}
            />

            <label style={labelStyle}>Company Location on Map</label>
            <input
              name="location"
              placeholder="Example: Cairo Festival City, New Cairo"
              value={displayProfile.location}
              onChange={handleChange}
              style={inputStyle}
            />

            {mapLocation ? (
              <div style={mapBoxStyle}>
                <iframe
                  title="Company Location"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(mapLocation)}&output=embed`}
                  style={mapFrameStyle}
                  loading="lazy"
                />
              </div>
            ) : (
              <div style={mapPlaceholderStyle}>
                Add a company location to preview it on the map.
              </div>
            )}

            {hasProfileInfo && (
              <button onClick={handleRemove} style={removeButtonStyle}>
                Remove Information
              </button>
            )}
          </div>
        </div>
      </div>

      {/* View Logo Modal */}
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

      {/* Camera Modal */}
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

const backButtonStyle = {
  border: 'none',
  backgroundColor: '#4B4B4B',
  color: '#FFFFFF',
  padding: '11px 16px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const contentGridStyle = {
  display: 'grid',
  gridTemplateColumns: '330px 1fr',
  gap: '24px',
  alignItems: 'start',
}

const summaryCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '28px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  textAlign: 'center',
}

const largeLogoWrapperStyle = {
  width: '95px',
  height: '95px',
  margin: '0 auto 18px',
}

const largeAvatarStyle = {
  width: '95px',
  height: '95px',
  borderRadius: '50%',
  backgroundColor: '#C17F3E',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '40px',
}

const largeCompanyLogoStyle = {
  width: '95px',
  height: '95px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '3px solid #C17F3E',
}

const companyNameStyle = {
  color: '#4B3A2F',
  marginBottom: '12px',
}

const summaryTextStyle = {
  color: '#8A7B6F',
  fontSize: '14px',
  lineHeight: '1.6',
}

const statusBoxStyle = {
  marginTop: '20px',
  padding: '10px 12px',
  borderRadius: '10px',
  backgroundColor: '#F5EFE7',
  color: '#4B3A2F',
  fontSize: '14px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
}

const statusDotStyle = {
  width: '9px',
  height: '9px',
  borderRadius: '50%',
  backgroundColor: '#7AA874',
}

const formCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '16px',
  padding: '28px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
}

const cardHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '18px',
}

const sectionTitleStyle = {
  color: '#4B3A2F',
  margin: 0,
  fontSize: '24px',
}

const smallHintStyle = {
  color: '#8A7B6F',
  fontSize: '13px',
  marginTop: '5px',
  marginBottom: 0,
}

const actionButtonsStyle = {
  display: 'flex',
  gap: '10px',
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
  marginBottom: '16px',
}

const labelStyle = {
  display: 'block',
  color: '#4B3A2F',
  marginBottom: '6px',
  fontSize: '14px',
  fontWeight: 'bold',
}

const emptyStateStyle = {
  backgroundColor: '#F5EFE7',
  color: '#6B5B4E',
  padding: '12px',
  borderRadius: '8px',
  fontSize: '14px',
  marginBottom: '18px',
}

const removeButtonStyle = {
  border: 'none',
  backgroundColor: '#C0392B',
  color: '#FFFFFF',
  padding: '12px 18px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '16px',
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

const mapBoxStyle = {
  width: '100%',
  height: '260px',
  borderRadius: '12px',
  overflow: 'hidden',
  border: '1px solid #E0D5C5',
  marginTop: '4px',
}

const mapFrameStyle = {
  width: '100%',
  height: '100%',
  border: 'none',
}

const mapPlaceholderStyle = {
  backgroundColor: '#F5EFE7',
  color: '#8A7B6F',
  padding: '18px',
  borderRadius: '12px',
  fontSize: '14px',
  textAlign: 'center',
  marginTop: '4px',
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

export default EmployerProfilePage
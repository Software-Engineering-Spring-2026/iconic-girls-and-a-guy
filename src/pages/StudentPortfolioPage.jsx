import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import colors from '../colors'
import StudentSidebar from '../components/StudentSidebar'
import projects from '../data/projects'

function StudentPortfolioPage() {
  const navigate = useNavigate()
  const { currentUser, updateProfile } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const photoStorageKey = 'student_photo_' + (currentUser?.email || 'default')
  const [profilePicture, setProfilePicture] = useState(() => localStorage.getItem(photoStorageKey))
  const [showPhotoMenu, setShowPhotoMenu] = useState(false)
  const [viewingPhoto, setViewingPhoto] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [cameraStream, setCameraStream] = useState(null)

  const [form, setForm] = useState({
    major: currentUser?.major || '',
    skills: currentUser?.skills || [],
    linkedIn: currentUser?.linkedIn || '',
    bio: currentUser?.bio || '',
  })

  const publicProjects = projects.filter(
    p => p.studentId === currentUser?.id && p.visibility === 'public'
  )

  const handleSave = () => {
    updateProfile(form)
    setIsEditing(false)
    setSuccessMessage('Profile updated successfully!')
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  const handleCancel = () => {
    setForm({
      major: currentUser?.major || '',
      skills: currentUser?.skills || [],
      linkedIn: currentUser?.linkedIn || '',
      bio: currentUser?.bio || '',
    })
    setIsEditing(false)
  }

  const handleAddSkill = () => {
    if (newSkill.trim() && !form.skills.includes(newSkill.trim())) {
      setForm({ ...form, skills: [...form.skills, newSkill.trim()] })
      setNewSkill('')
    }
  }

  const handleRemoveSkill = (skill) => {
    setForm({ ...form, skills: form.skills.filter(s => s !== skill) })
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }
    const reader = new FileReader()
    reader.onloadend = () => {
      setProfilePicture(reader.result)
      localStorage.setItem(photoStorageKey, reader.result)
      setShowPhotoMenu(false)
    }
    reader.readAsDataURL(file)
  }

  const handleDeletePhoto = () => {
    setProfilePicture(null)
    localStorage.removeItem(photoStorageKey)
    setShowPhotoMenu(false)
  }

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      setCameraStream(stream)
      setShowCamera(true)
      setShowPhotoMenu(false)
      setTimeout(() => {
        const video = document.getElementById('student-camera-video')
        if (video) video.srcObject = stream
      }, 100)
    } catch (error) {
      alert('Camera access was denied or is not available')
    }
  }

  const closeCamera = () => {
    if (cameraStream) cameraStream.getTracks().forEach(track => track.stop())
    setCameraStream(null)
    setShowCamera(false)
  }

  const capturePhoto = () => {
    const video = document.getElementById('student-camera-video')
    if (!video) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const context = canvas.getContext('2d')
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    const imageData = canvas.toDataURL('image/png')
    setProfilePicture(imageData)
    localStorage.setItem(photoStorageKey, imageData)
    closeCamera()
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid ' + colors.border,
    backgroundColor: colors.background,
    color: colors.text,
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  }

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>

      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div style={{
        marginLeft: sidebarOpen ? '240px' : '0px',
        flex: 1,
        padding: '30px 40px',
        transition: 'margin-left 0.3s',
      }}>

        {!sidebarOpen && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            marginBottom: '25px',
            backgroundColor: colors.primary,
            padding: '12px 20px',
            borderRadius: '10px',
          }}>
            <button
              onClick={() => setSidebarOpen(true)}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontSize: '20px',
                padding: '0',
              }}
            >
              ☰
            </button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        {successMessage && (
          <div style={{
            backgroundColor: '#E8F5E9',
            color: '#2C7A4B',
            padding: '12px 20px',
            borderRadius: '8px',
            marginBottom: '20px',
            fontSize: '14px',
            fontWeight: 'bold',
          }}>
            {successMessage}
          </div>
        )}

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
        }}>
          <div>
            <h1 style={{ color: colors.primary, fontSize: '26px', margin: 0 }}>My Portfolio</h1>
            <p style={{ color: colors.secondaryText, margin: '5px 0 0 0', fontSize: '14px' }}>
              This is how others see your profile
            </p>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              style={{
                backgroundColor: colors.accent,
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              Edit Profile
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={handleSave}
                style={{
                  backgroundColor: colors.primary,
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                }}
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                style={{
                  backgroundColor: 'transparent',
                  color: colors.secondaryText,
                  border: '1px solid ' + colors.border,
                  padding: '10px 20px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div style={{
          backgroundColor: colors.card,
          borderRadius: '12px',
          padding: '30px',
          marginBottom: '25px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        }}>
          <div style={{ display: 'flex', gap: '25px', alignItems: 'flex-start', flexWrap: 'wrap' }}>

            {/* Profile Picture */}
            <div style={{ position: 'relative', width: '90px', height: '90px', flexShrink: 0 }}>
              {profilePicture ? (
                <img
                  src={profilePicture}
                  alt="Profile"
                  style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid ' + colors.accent,
                  }}
                />
              ) : (
                <div style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  backgroundColor: colors.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  fontWeight: 'bold',
                  color: 'white',
                }}>
                  {currentUser?.firstName?.[0]}{currentUser?.lastName?.[0]}
                </div>
              )}
              <button
                onClick={() => setShowPhotoMenu(!showPhotoMenu)}
                style={{
                  position: 'absolute',
                  right: '-5px',
                  bottom: '-5px',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  color: colors.primary,
                  border: '2px solid ' + colors.accent,
                  cursor: 'pointer',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ✎
              </button>
              {showPhotoMenu && (
                <div style={{
                  position: 'absolute',
                  top: '100px',
                  left: '0',
                  width: '160px',
                  backgroundColor: 'white',
                  borderRadius: '10px',
                  boxShadow: '0 8px 22px rgba(0,0,0,0.25)',
                  padding: '8px',
                  zIndex: 100,
                }}>
                  <label style={{
                    display: 'block',
                    width: '100%',
                    padding: '10px 12px',
                    boxSizing: 'border-box',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    color: colors.primary,
                    fontSize: '14px',
                    backgroundColor: 'white',
                  }}>
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                  <button
                    onClick={openCamera}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      color: colors.primary,
                      fontSize: '14px',
                      backgroundColor: 'white',
                      textAlign: 'left',
                    }}
                  >
                    Take Photo
                  </button>
                  <button
                    onClick={() => { setViewingPhoto(true); setShowPhotoMenu(false) }}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      color: colors.primary,
                      fontSize: '14px',
                      backgroundColor: 'white',
                      textAlign: 'left',
                    }}
                  >
                    View Photo
                  </button>
                  <button
                    onClick={handleDeletePhoto}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      color: 'red',
                      fontSize: '14px',
                      backgroundColor: 'white',
                      textAlign: 'left',
                    }}
                  >
                    Delete Photo
                  </button>
                </div>
              )}
            </div>

            <div style={{ flex: 1 }}>

              <h2 style={{ color: colors.primary, margin: '0 0 5px 0', fontSize: '22px' }}>
                {currentUser?.firstName} {currentUser?.lastName}
              </h2>
              <p style={{ color: colors.secondaryText, margin: '0 0 20px 0', fontSize: '14px' }}>
                {currentUser?.email}
              </p>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                  Major
                </label>
                {isEditing ? (
                  <input
                    value={form.major}
                    onChange={e => setForm({ ...form, major: e.target.value })}
                    placeholder="e.g. Computer Science"
                    style={inputStyle}
                  />
                ) : (
                  <p style={{ color: colors.text, margin: 0, fontSize: '14px' }}>
                    {currentUser?.major || 'Not set - click Edit Profile to add'}
                  </p>
                )}
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                  Bio
                </label>
                {isEditing ? (
                  <textarea
                    value={form.bio}
                    onChange={e => setForm({ ...form, bio: e.target.value })}
                    placeholder="Write a short bio about yourself"
                    rows={3}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                ) : (
                  <p style={{ color: colors.text, margin: 0, fontSize: '14px' }}>
                    {currentUser?.bio || 'Not set - click Edit Profile to add'}
                  </p>
                )}
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                  LinkedIn
                </label>
                {isEditing ? (
                  <input
                    value={form.linkedIn}
                    onChange={e => setForm({ ...form, linkedIn: e.target.value })}
                    placeholder="https://linkedin.com/in/yourprofile"
                    style={inputStyle}
                  />
                ) : (
                  <p style={{ margin: 0, fontSize: '14px', color: currentUser?.linkedIn ? colors.accent : colors.secondaryText }}>
                    {currentUser?.linkedIn || 'Not set - click Edit Profile to add'}
                  </p>
                )}
              </div>

              <div>
                <label style={{ color: colors.text, fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>
                  Skills
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  {(isEditing ? form.skills : currentUser?.skills || []).map((skill, i) => (
                    <span key={i} style={{
                      backgroundColor: colors.background,
                      color: colors.accent,
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '13px',
                      border: '1px solid ' + colors.border,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}>
                      {skill}
                      {isEditing && (
                        <span
                          onClick={() => handleRemoveSkill(skill)}
                          style={{ cursor: 'pointer', color: 'red', fontWeight: 'bold', fontSize: '12px' }}
                        >
                          x
                        </span>
                      )}
                    </span>
                  ))}
                  {(isEditing ? form.skills : currentUser?.skills || []).length === 0 && (
                    <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>
                      {isEditing ? 'Add your skills below' : 'Not set - click Edit Profile to add'}
                    </p>
                  )}
                </div>

                {isEditing && (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input
                      value={newSkill}
                      onChange={e => setNewSkill(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleAddSkill()}
                      placeholder="Type a skill and press Enter or click Add"
                      style={{ ...inputStyle, flex: 1 }}
                    />
                    <button
                      onClick={handleAddSkill}
                      style={{
                        backgroundColor: colors.accent,
                        color: 'white',
                        border: 'none',
                        padding: '10px 16px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: 'bold',
                      }}
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        <div>
          <h2 style={{ color: colors.primary, fontSize: '20px', marginBottom: '15px' }}>
            Public Projects ({publicProjects.length})
          </h2>
          {publicProjects.length === 0 ? (
            <div style={{
              backgroundColor: colors.card,
              borderRadius: '12px',
              padding: '40px',
              textAlign: 'center',
              color: colors.secondaryText,
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}>
              <p style={{ fontSize: '16px', marginBottom: '10px' }}>No public projects yet!</p>
              <p style={{ fontSize: '13px' }}>Go to My Projects and set a project to public to show it here.</p>
              <button
                onClick={() => navigate('/student/projects')}
                style={{
                  backgroundColor: colors.accent,
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  marginTop: '10px',
                }}
              >
                Go to My Projects
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {publicProjects.map(project => (
                <div
                  key={project.id}
                  onClick={() => navigate('/student/project/' + project.id)}
                  style={{
                    backgroundColor: colors.card,
                    borderRadius: '12px',
                    padding: '20px 25px',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <h3 style={{ color: colors.primary, margin: '0 0 5px 0', fontSize: '16px' }}>
                      {project.title}
                    </h3>
                    <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>
                      {project.course}
                    </p>
                    <p style={{ color: colors.text, margin: '0 0 10px 0', fontSize: '13px' }}>
                      {project.description}
                    </p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {project.programmingLanguages.map((lang, i) => (
                        <span key={i} style={{
                          backgroundColor: colors.background,
                          color: colors.accent,
                          padding: '2px 10px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          border: '1px solid ' + colors.border,
                        }}>
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                  {project.rating > 0 && (
                    <div style={{ textAlign: 'center', marginLeft: '20px', flexShrink: 0 }}>
                      <div style={{ fontSize: '22px', fontWeight: 'bold', color: colors.accent }}>
                        {project.rating}
                      </div>
                      <div style={{ fontSize: '12px', color: colors.secondaryText }}>Rating</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* View Photo Modal */}
      {viewingPhoto && (
        <div
          onClick={() => setViewingPhoto(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              backgroundColor: 'white',
              borderRadius: '14px',
              padding: '24px',
              width: '360px',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <button
              onClick={() => setViewingPhoto(false)}
              style={{
                position: 'absolute',
                top: '10px',
                right: '12px',
                border: 'none',
                backgroundColor: 'transparent',
                fontSize: '26px',
                cursor: 'pointer',
              }}
            >
              x
            </button>
            <h2 style={{ color: colors.primary, marginBottom: '18px' }}>Profile Picture</h2>
            {profilePicture ? (
              <img
                src={profilePicture}
                alt="Profile"
                style={{
                  width: '220px',
                  height: '220px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid ' + colors.accent,
                }}
              />
            ) : (
              <p style={{ color: colors.secondaryText }}>No photo uploaded yet</p>
            )}
          </div>
        </div>
      )}

      {/* Camera Modal */}
      {showCamera && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '14px',
            padding: '24px',
            width: '480px',
            textAlign: 'center',
            position: 'relative',
          }}>
            <button
              onClick={closeCamera}
              style={{
                position: 'absolute',
                top: '10px',
                right: '12px',
                border: 'none',
                backgroundColor: 'transparent',
                fontSize: '26px',
                cursor: 'pointer',
              }}
            >
              x
            </button>
            <h2 style={{ color: colors.primary, marginBottom: '18px' }}>Take Profile Photo</h2>
            <video
              id="student-camera-video"
              autoPlay
              playsInline
              style={{
                width: '100%',
                maxHeight: '320px',
                borderRadius: '12px',
                backgroundColor: 'black',
                objectFit: 'cover',
                marginBottom: '18px',
              }}
            />
            <button
              onClick={capturePhoto}
              style={{
                border: 'none',
                backgroundColor: colors.accent,
                color: 'white',
                padding: '12px 20px',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              Capture Photo
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default StudentPortfolioPage
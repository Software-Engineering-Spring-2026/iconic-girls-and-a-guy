import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { useProjects } from '../../ProjectContext'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'

function StudentPortfolioPage() {
  const navigate = useNavigate()
  const { currentUser, updateProfile } = useAuth()
  const { projects, updateProject } = useProjects()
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
    p => p.studentId === currentUser?.id && p.visibility === 'public' && p.showOnPortfolio === true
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
    if (!file.type.startsWith('image/')) { alert('Please upload an image file'); return }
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
    canvas.getContext('2d').drawImage(video, 0, 0)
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

  const sectionStyle = {
    backgroundColor: colors.card,
    borderRadius: '12px',
    padding: '25px 30px',
    marginBottom: '16px',
    border: '1px solid ' + colors.border,
  }

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>
      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div style={{ marginLeft: sidebarOpen ? '240px' : '0px', flex: 1, transition: 'margin-left 0.3s', maxWidth: '900px' }}>

        {!sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', backgroundColor: colors.primary, padding: '12px 20px' }}>
            <button onClick={() => setSidebarOpen(true)} style={{ backgroundColor: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px', padding: '0' }}>☰</button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        {successMessage && (
          <div style={{ backgroundColor: '#E8F5E9', color: '#2C7A4B', padding: '12px 20px', margin: '20px 30px 0', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold' }}>
            ✓ {successMessage}
          </div>
        )}

        <div style={{ padding: '30px' }}>

          {/* ── COVER + AVATAR ── */}
          <div style={{ ...sectionStyle, padding: 0, overflow: 'hidden' }}>

            {/* Cover Banner */}
            <div style={{
              height: '130px',
              background: 'linear-gradient(135deg, ' + colors.primary + ' 0%, #5C3D2E 100%)',
              position: 'relative',
            }} />

            {/* Avatar + Edit Button Row */}
            <div style={{ padding: '0 30px 25px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>

                {/* Avatar */}
                <div style={{ position: 'relative', marginTop: '-45px' }}>
                  {profilePicture ? (
                    <img
                      src={profilePicture}
                      alt="Profile"
                      style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: '4px solid ' + colors.card }}
                    />
                  ) : (
                    <div style={{
                      width: '90px', height: '90px', borderRadius: '50%',
                      backgroundColor: colors.accent,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '32px', fontWeight: 'bold', color: 'white',
                      border: '4px solid ' + colors.card,
                    }}>
                      {currentUser?.firstName?.[0]}{currentUser?.lastName?.[0]}
                    </div>
                  )}
                  <button
                    onClick={() => setShowPhotoMenu(!showPhotoMenu)}
                    style={{
                      position: 'absolute', right: '-2px', bottom: '2px',
                      width: '26px', height: '26px', borderRadius: '50%',
                      backgroundColor: colors.card, color: colors.primary,
                      border: '1px solid ' + colors.border,
                      cursor: 'pointer', fontSize: '13px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    ✎
                  </button>

                  {/* Photo Menu */}
                  {showPhotoMenu && (
                    <div style={{
                      position: 'absolute', top: '100px', left: '0',
                      width: '165px', backgroundColor: 'white', borderRadius: '10px',
                      boxShadow: '0 8px 22px rgba(0,0,0,0.15)', padding: '6px', zIndex: 100,
                      border: '1px solid ' + colors.border,
                    }}>
                      {[
                        { label: 'Upload Photo', isLabel: true },
                        { label: 'Take Photo', onClick: openCamera },
                        { label: 'View Photo', onClick: () => { setViewingPhoto(true); setShowPhotoMenu(false) } },
                        { label: 'Delete Photo', onClick: handleDeletePhoto, danger: true },
                      ].map((item, i) =>
                        item.isLabel ? (
                          <label key={i} style={{ display: 'block', width: '100%', padding: '9px 12px', boxSizing: 'border-box', borderRadius: '6px', cursor: 'pointer', color: colors.primary, fontSize: '13px' }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = colors.background}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                          >
                            {item.label}
                            <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                          </label>
                        ) : (
                          <button key={i} onClick={item.onClick} style={{ width: '100%', padding: '9px 12px', border: 'none', borderRadius: '6px', cursor: 'pointer', color: item.danger ? '#C62828' : colors.primary, fontSize: '13px', backgroundColor: 'transparent', textAlign: 'left' }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = colors.background}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                          >
                            {item.label}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>

                {/* Edit / Save / Cancel */}
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    style={{ backgroundColor: 'transparent', color: colors.primary, border: '1px solid ' + colors.primary, padding: '8px 18px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                  >
                    Edit Profile
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={handleSave} style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '8px 18px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                      Save
                    </button>
                    <button onClick={handleCancel} style={{ backgroundColor: 'transparent', color: colors.secondaryText, border: '1px solid ' + colors.border, padding: '8px 18px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px' }}>
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              {/* Name + Email + Major */}
              <h2 style={{ color: colors.primary, margin: '0 0 3px 0', fontSize: '22px', fontWeight: 'bold' }}>
                {currentUser?.firstName} {currentUser?.lastName}
              </h2>

              {isEditing ? (
                <input
                  value={form.major}
                  onChange={e => setForm({ ...form, major: e.target.value })}
                  placeholder="e.g. Media Engineering and Technology"
                  style={{ ...inputStyle, marginTop: '8px', marginBottom: '8px' }}
                />
              ) : (
                <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '14px', fontWeight: '500' }}>
                  {currentUser?.major || 'Add your major'}
                </p>
              )}

              <p style={{ color: colors.secondaryText, margin: 0, fontSize: '13px' }}>
                {currentUser?.email} • German University in Cairo
              </p>

              {/* LinkedIn Link - FIXED: added missing <a tag */}
              {!isEditing && currentUser?.linkedIn && (
                <a
                  href={currentUser.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: colors.accent, fontSize: '13px', display: 'inline-block', marginTop: '8px', textDecoration: 'none', fontWeight: 'bold' }}
                >
                  LinkedIn Profile →
                </a>
              )}
              {isEditing && (
                <input
                  value={form.linkedIn}
                  onChange={e => setForm({ ...form, linkedIn: e.target.value })}
                  placeholder="https://linkedin.com/in/yourprofile"
                  style={{ ...inputStyle, marginTop: '8px' }}
                />
              )}
            </div>
          </div>

          {/* ── BIO ── */}
          <div style={sectionStyle}>
            <h3 style={{ color: colors.primary, margin: '0 0 12px 0', fontSize: '16px', fontWeight: 'bold' }}>About</h3>
            {isEditing ? (
              <textarea
                value={form.bio}
                onChange={e => setForm({ ...form, bio: e.target.value })}
                placeholder="Write a short bio about yourself — your interests, experience, and goals..."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            ) : (
              <p style={{ color: currentUser?.bio ? colors.text : colors.secondaryText, margin: 0, fontSize: '14px', lineHeight: '1.6', fontStyle: currentUser?.bio ? 'normal' : 'italic' }}>
                {currentUser?.bio || 'Add a bio to tell others about yourself'}
              </p>
            )}
          </div>

          {/* ── SKILLS ── */}
          <div style={sectionStyle}>
            <h3 style={{ color: colors.primary, margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>Skills</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: isEditing ? '12px' : '0' }}>
              {(isEditing ? form.skills : currentUser?.skills || []).map((skill, i) => (
                <span key={i} style={{
                  backgroundColor: colors.background,
                  color: colors.primary,
                  padding: '5px 14px',
                  borderRadius: '20px',
                  fontSize: '13px',
                  border: '1px solid ' + colors.border,
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontWeight: '500',
                }}>
                  {skill}
                  {isEditing && (
                    <span onClick={() => handleRemoveSkill(skill)} style={{ cursor: 'pointer', color: '#C62828', fontWeight: 'bold', fontSize: '12px' }}>×</span>
                  )}
                </span>
              ))}
              {(isEditing ? form.skills : currentUser?.skills || []).length === 0 && (
                <p style={{ color: colors.secondaryText, margin: 0, fontSize: '14px', fontStyle: 'italic' }}>
                  {isEditing ? 'Add skills below' : 'No skills added yet'}
                </p>
              )}
            </div>
            {isEditing && (
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  value={newSkill}
                  onChange={e => setNewSkill(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddSkill()}
                  placeholder="e.g. React, Python, SQL — press Enter or click Add"
                  style={{ ...inputStyle, flex: 1 }}
                />
                <button
                  onClick={handleAddSkill}
                  style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
                >
                  Add
                </button>
              </div>
            )}
          </div>

          {/* ── PROJECTS ── */}
          <div style={sectionStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ color: colors.primary, margin: 0, fontSize: '16px', fontWeight: 'bold' }}>
                Featured Projects
                <span style={{ color: colors.secondaryText, fontWeight: 'normal', fontSize: '14px', marginLeft: '8px' }}>
                  ({publicProjects.length})
                </span>
              </h3>
              <button
                onClick={() => navigate('/student/projects')}
                style={{ backgroundColor: 'transparent', color: colors.accent, border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
              >
                Manage Projects →
              </button>
            </div>

            {publicProjects.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 0', borderTop: '1px solid ' + colors.border }}>
                <p style={{ color: colors.secondaryText, fontSize: '14px', margin: '0 0 12px 0' }}>
                  No featured projects yet
                </p>
                <p style={{ color: colors.secondaryText, fontSize: '13px', margin: '0 0 15px 0' }}>
                  Go to My Projects, make a project public and click "Add to Portfolio"
                </p>
                <button
                  onClick={() => navigate('/student/projects')}
                  style={{ backgroundColor: colors.primary, color: 'white', border: 'none', padding: '9px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                >
                  Go to My Projects
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {publicProjects.map((project, index) => (
                  <div
                    key={project.id}
                    style={{
                      padding: '18px 0',
                      borderTop: index === 0 ? '1px solid ' + colors.border : '1px solid ' + colors.border,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '20px',
                    }}
                  >
                    <div
                      onClick={() => navigate('/student/project/' + project.id)}
                      style={{ cursor: 'pointer', flex: 1 }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <h4 style={{ color: colors.primary, margin: 0, fontSize: '15px', fontWeight: 'bold' }}>
                          {project.title}
                        </h4>
                        {project.isBachelorProject && (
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
                          <span key={i} style={{ backgroundColor: colors.background, color: colors.secondaryText, padding: '2px 10px', borderRadius: '12px', fontSize: '12px', border: '1px solid ' + colors.border }}>
                            {lang}
                          </span>
                        ))}
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            onClick={e => e.stopPropagation()}
                            style={{ color: colors.accent, fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', marginLeft: '4px' }}
                          >
                            GitHub →
                          </a>
                        )}
                        {project.demoVideo && (
                          <a
                            href={project.demoVideo}
                            target="_blank"
                            rel="noreferrer"
                            onClick={e => e.stopPropagation()}
                            style={{ color: colors.accent, fontSize: '12px', fontWeight: 'bold', textDecoration: 'none' }}
                          >
                            Demo →
                          </a>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => updateProject(project.id, { showOnPortfolio: false })}
                      style={{ backgroundColor: 'transparent', color: colors.secondaryText, border: '1px solid ' + colors.border, padding: '5px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', flexShrink: 0, whiteSpace: 'nowrap' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#C62828'; e.currentTarget.style.borderColor = '#C62828' }}
                      onMouseLeave={e => { e.currentTarget.style.color = colors.secondaryText; e.currentTarget.style.borderColor = colors.border }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* View Photo Modal */}
      {viewingPhoto && (
        <div onClick={() => setViewingPhoto(false)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div onClick={e => e.stopPropagation()} style={{ backgroundColor: 'white', borderRadius: '14px', padding: '24px', width: '360px', textAlign: 'center', position: 'relative' }}>
            <button onClick={() => setViewingPhoto(false)} style={{ position: 'absolute', top: '10px', right: '12px', border: 'none', backgroundColor: 'transparent', fontSize: '22px', cursor: 'pointer', color: colors.secondaryText }}>✕</button>
            <h2 style={{ color: colors.primary, marginBottom: '18px', fontSize: '18px' }}>Profile Photo</h2>
            {profilePicture ? (
              <img src={profilePicture} alt="Profile" style={{ width: '220px', height: '220px', borderRadius: '50%', objectFit: 'cover', border: '3px solid ' + colors.accent }} />
            ) : (
              <p style={{ color: colors.secondaryText }}>No photo uploaded yet</p>
            )}
          </div>
        </div>
      )}

      {/* Camera Modal */}
      {showCamera && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', borderRadius: '14px', padding: '24px', width: '480px', textAlign: 'center', position: 'relative' }}>
            <button onClick={closeCamera} style={{ position: 'absolute', top: '10px', right: '12px', border: 'none', backgroundColor: 'transparent', fontSize: '22px', cursor: 'pointer', color: colors.secondaryText }}>✕</button>
            <h2 style={{ color: colors.primary, marginBottom: '18px', fontSize: '18px' }}>Take Profile Photo</h2>
            <video id="student-camera-video" autoPlay playsInline style={{ width: '100%', maxHeight: '300px', borderRadius: '12px', backgroundColor: 'black', objectFit: 'cover', marginBottom: '18px' }} />
            <button onClick={capturePhoto} style={{ border: 'none', backgroundColor: colors.accent, color: 'white', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}>
              Capture Photo
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default StudentPortfolioPage
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { useProjects } from '../../ProjectContext'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'

const COURSES = [
  'Internet Applications',
  'Database Applications',
  'Software Engineering',
  'Computer Graphics',
  'Operating Systems',
  'Networks',
  'Machine Learning',
  'Bachelor Project',
]

function EditProjectPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { currentUser } = useAuth()
  const { getProjectById, updateProject } = useProjects()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [newLang, setNewLang] = useState('')
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [actionFeedback, setActionFeedback] = useState('')

  const showActionFeedback = (message) => {
    if (!message) return
    setActionFeedback(message)
    setTimeout(() => setActionFeedback(''), 3000)
  }

  const openDeleteConfirm = ({ title, message, note, confirmText = 'Yes, Delete', onConfirm }) => {
    setDeleteConfirm({ title, message, note, confirmText, onConfirm })
  }

  const closeDeleteConfirm = () => {
    setDeleteConfirm(null)
  }

  const confirmDeleteAction = () => {
    if (deleteConfirm?.onConfirm) deleteConfirm.onConfirm()
    showActionFeedback(deleteConfirm?.feedbackMessage || 'Action completed successfully.')
    setDeleteConfirm(null)
  }

  const project = getProjectById(id)

  const [form, setForm] = useState({
    title: project?.title || '',
    course: project?.course || '',
    description: project?.description || '',
    githubLink: project?.githubLink || '',
    demoVideo: project?.demoVideo || '',
    programmingLanguages: project?.programmingLanguages || [],
    visibility: project?.visibility || 'private',
    thesis: project?.thesis || [],
  })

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

  if (!project) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ color: colors.primary }}>Project not found</h2>

        <button
          onClick={() => navigate('/student/projects')}
          style={backButtonStyle}
          {...backButtonEvents}
        >
          ← Back to My Projects
        </button>
      </div>
    )
  }

  const validateGithubLink = (link) => {
    if (!link) return true
    return link.startsWith('https://github.com/')
  }

  const validateVideoLink = (link) => {
    if (!link) return true
    return (
      link.startsWith('https://youtube.com/') ||
      link.startsWith('https://www.youtube.com/') ||
      link.startsWith('https://youtu.be/') ||
      link.startsWith('https://drive.google.com/')
    )
  }

  const validate = () => {
    const newErrors = {}

    if (!form.title.trim()) newErrors.title = 'Project title is required'
    if (!form.course) newErrors.course = 'Please select a course'
    if (!form.description.trim()) newErrors.description = 'Description is required'
    if (form.description.trim().length < 20) newErrors.description = 'Description must be at least 20 characters'

    if (form.githubLink && !validateGithubLink(form.githubLink)) {
      newErrors.githubLink = 'GitHub link must start with https://github.com/'
    }

    if (form.demoVideo && !validateVideoLink(form.demoVideo)) {
      newErrors.demoVideo = 'Video link must be a YouTube or Google Drive link'
    }

    return newErrors
  }

  const handleAddLang = () => {
    if (newLang.trim() && !form.programmingLanguages.includes(newLang.trim())) {
      setForm({
        ...form,
        programmingLanguages: [...form.programmingLanguages, newLang.trim()],
      })
      setNewLang('')
    }
  }

  const handleRemoveLang = (lang) => {
    setForm({
      ...form,
      programmingLanguages: form.programmingLanguages.filter(l => l !== lang),
    })
  }

  const handleThesisUpload = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.name.endsWith('.pdf')) {
      alert('Only PDF files are accepted for thesis drafts')
      return
    }

    const newDraft = {
      id: Date.now(),
      name: file.name,
      isFinal: false,
      isPrivate: false,
      uploadedAt: new Date().toISOString().split('T')[0],
    }

    setForm({
      ...form,
      thesis: [...form.thesis, newDraft],
    })
    showActionFeedback('Thesis draft uploaded successfully')
  }

  const handleSetFinal = (draftId) => {
    const updatedThesis = form.thesis.map(t => ({
      ...t,
      isFinal: t.id === draftId,
      isPrivate: t.id !== draftId,
    }))

    setForm({
      ...form,
      thesis: updatedThesis,
    })
    showActionFeedback('Final thesis draft updated successfully')
  }

  const handleDeleteDraft = (draftId) => {
    const draft = form.thesis.find(t => t.id === draftId)

    openDeleteConfirm({
      title: 'Delete Thesis Draft?',
      message: 'This action cannot be undone.',
      note: `${draft?.name || 'This thesis draft'} will be removed from this project.`,
      confirmText: 'Yes, Delete',
      onConfirm: () => {
        const updatedThesis = form.thesis.filter(t => t.id !== draftId)

        setForm({
          ...form,
          thesis: updatedThesis,
        })
        showActionFeedback('Thesis draft deleted successfully')
      },
    })
  }

  const handleSubmit = () => {
    const newErrors = validate()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    updateProject(parseInt(id), {
      ...form,
      isBachelorProject: form.course === 'Bachelor Project',
    })

    setSuccessMessage('Project updated successfully!')
    setTimeout(() => navigate('/student/project/' + id), 1500)
  }

  const inputStyle = (field) => ({
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid ' + (errors[field] ? '#C62828' : colors.border),
    backgroundColor: colors.background,
    color: colors.text,
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  })

  const labelStyle = {
    color: colors.text,
    fontSize: '13px',
    fontWeight: 'bold',
    display: 'block',
    marginBottom: '6px',
  }

  const hintStyle = {
    color: colors.secondaryText,
    fontSize: '12px',
    marginTop: '4px',
  }

  const errorStyle = {
    color: '#C62828',
    fontSize: '12px',
    marginTop: '4px',
  }

  return (
    <>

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
                padding: '0',
              }}
            >
              ☰
            </button>

            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>
              GUCHub
            </h2>
          </div>
        )}

       <div style={{ marginBottom: '25px' }}>
          <button
             onClick={() => navigate('/student/project/' + id)}
             style={{
                 ...backButtonStyle,
                  marginBottom: '20px',
             }}
               {...backButtonEvents}
           >
               ← Back to Project
           </button>

          <h1 style={{ color: colors.primary, fontSize: '26px', margin: 0 }}>
               Edit Project
         </h1>
        </div>

        {successMessage && (
          <div
            style={{
              backgroundColor: '#E8F5E9',
              color: '#2C7A4B',
              padding: '12px 20px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontSize: '14px',
              fontWeight: 'bold',
            }}
          >
            {successMessage}
          </div>
        )}

        <div
          style={{
            backgroundColor: colors.card,
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            maxWidth: '700px',
          }}
        >
          {/* Title */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Project Title *</label>

            <input
              value={form.title}
              onChange={e => {
                setForm({ ...form, title: e.target.value })
                setErrors({ ...errors, title: '' })
              }}
              placeholder="e.g. E-Commerce Website, Hospital Management System"
              style={inputStyle('title')}
            />

            {errors.title && <p style={errorStyle}>{errors.title}</p>}
          </div>

          {/* Course */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Course *</label>

            <select
              value={form.course}
              onChange={e => {
                setForm({
                  ...form,
                  course: e.target.value,
                  thesis: e.target.value !== 'Bachelor Project' ? [] : form.thesis,
                })
                setErrors({ ...errors, course: '' })
              }}
              style={{ ...inputStyle('course'), cursor: 'pointer' }}
            >
              <option value="">Select a course</option>
              {COURSES.map((course, i) => (
                <option key={i} value={course}>
                  {course}
                </option>
              ))}
            </select>

            {errors.course && <p style={errorStyle}>{errors.course}</p>}
          </div>

          {/* Description */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Description *</label>

            <textarea
              value={form.description}
              onChange={e => {
                setForm({ ...form, description: e.target.value })
                setErrors({ ...errors, description: '' })
              }}
              placeholder="e.g. A web app that allows users to browse and purchase products online with payment integration"
              rows={4}
              style={{ ...inputStyle('description'), resize: 'vertical' }}
            />

            <p style={hintStyle}>
              Minimum 20 characters. Be specific about what your project does.
            </p>

            {errors.description && <p style={errorStyle}>{errors.description}</p>}
          </div>

          {/* GitHub Link */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>GitHub Link</label>

            <input
              value={form.githubLink}
              onChange={e => {
                setForm({ ...form, githubLink: e.target.value })
                setErrors({ ...errors, githubLink: '' })
              }}
              placeholder="https://github.com/username/repository-name"
              style={inputStyle('githubLink')}
            />

            <p style={hintStyle}>
              Example: https://github.com/johndoe/my-project
            </p>

            {errors.githubLink && <p style={errorStyle}>{errors.githubLink}</p>}
          </div>

          {/* Demo Video */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Demo Video Link</label>

            <input
              value={form.demoVideo}
              onChange={e => {
                setForm({ ...form, demoVideo: e.target.value })
                setErrors({ ...errors, demoVideo: '' })
              }}
              placeholder="https://youtube.com/watch?v=... or https://drive.google.com/..."
              style={inputStyle('demoVideo')}
            />

            <p style={hintStyle}>
              Accepted: YouTube or Google Drive links only
            </p>

            {errors.demoVideo && <p style={errorStyle}>{errors.demoVideo}</p>}
          </div>

          {/* Programming Languages */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Programming Languages & Technologies</label>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              {form.programmingLanguages.map((lang, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: colors.background,
                    color: colors.accent,
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    border: '1px solid ' + colors.border,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {lang}

                  <span
                    onClick={() => handleRemoveLang(lang)}
                    style={{
                      cursor: 'pointer',
                      color: 'red',
                      fontWeight: 'bold',
                      fontSize: '12px',
                    }}
                  >
                    x
                  </span>
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                value={newLang}
                onChange={e => setNewLang(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddLang()}
                placeholder="e.g. React, Python, MySQL — press Enter or click Add"
                style={{ ...inputStyle(''), flex: 1 }}
              />

              <button
                onClick={handleAddLang}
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
          </div>

          {/* Visibility */}
          <div style={{ marginBottom: '25px' }}>
            <label style={labelStyle}>Visibility</label>

            <p style={hintStyle}>
              Public projects appear on your portfolio and can be seen by everyone including employers.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="visibility"
                  value="private"
                  checked={form.visibility === 'private'}
                  onChange={() => setForm({ ...form, visibility: 'private' })}
                />

                <span style={{ color: colors.text, fontSize: '14px' }}>
                  Private — only you and collaborators can see this
                </span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="visibility"
                  value="public"
                  checked={form.visibility === 'public'}
                  onChange={() => setForm({ ...form, visibility: 'public' })}
                />

                <span style={{ color: colors.text, fontSize: '14px' }}>
                  Public — visible to everyone including employers
                </span>
              </label>
            </div>
          </div>

          {/* Thesis Section - only for Bachelor Project */}
          {form.course === 'Bachelor Project' && (
            <div style={{ marginBottom: '25px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '8px',
                }}
              >
                <label style={labelStyle}>Thesis Drafts</label>

                <label
                  style={{
                    backgroundColor: colors.primary,
                    color: 'white',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 'bold',
                  }}
                >
                  + Upload Draft

                  <input
                    type="file"
                    accept=".pdf"
                    style={{ display: 'none' }}
                    onChange={handleThesisUpload}
                  />
                </label>
              </div>

              <p style={hintStyle}>
                Upload PDF drafts of your thesis. Set one as the Final Draft — all other drafts will become private automatically.
              </p>

              {form.thesis.length === 0 ? (
                <div
                  style={{
                    backgroundColor: colors.background,
                    borderRadius: '8px',
                    padding: '20px',
                    textAlign: 'center',
                    color: colors.secondaryText,
                    border: '1px dashed ' + colors.border,
                    marginTop: '10px',
                  }}
                >
                  No thesis drafts uploaded yet — click Upload Draft to add one
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                  {form.thesis.map(draft => (
                    <div
                      key={draft.id}
                      style={{
                        backgroundColor: colors.background,
                        borderRadius: '8px',
                        padding: '12px 15px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        border: '1px solid ' + (draft.isFinal ? colors.accent : colors.border),
                        borderLeft: '4px solid ' + (draft.isFinal ? colors.accent : colors.border),
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '20px' }}>📄</span>

                        <div>
                          <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '13px' }}>
                            {draft.name}
                          </p>

                          <p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>
                            Uploaded: {draft.uploadedAt}
                          </p>
                        </div>

                        {draft.isFinal && (
                          <span
                            style={{
                              backgroundColor: '#E8F5E9',
                              color: '#2C7A4B',
                              padding: '2px 8px',
                              borderRadius: '10px',
                              fontSize: '11px',
                              fontWeight: 'bold',
                            }}
                          >
                            Final Draft
                          </span>
                        )}

                        {!draft.isFinal && draft.isPrivate && (
                          <span
                            style={{
                              backgroundColor: '#FFF3E0',
                              color: '#E65100',
                              padding: '2px 8px',
                              borderRadius: '10px',
                              fontSize: '11px',
                              fontWeight: 'bold',
                            }}
                          >
                            Private
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        {!draft.isFinal && (
                          <button
                            onClick={() => handleSetFinal(draft.id)}
                            style={{
                              backgroundColor: colors.accent,
                              color: 'white',
                              border: 'none',
                              padding: '5px 12px',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '12px',
                              fontWeight: 'bold',
                            }}
                          >
                            Set as Final
                          </button>
                        )}

                        <button
                          onClick={() => handleDeleteDraft(draft.id)}
                          style={{
                            backgroundColor: '#FFEBEE',
                            color: '#C62828',
                            border: 'none',
                            padding: '5px 12px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: 'bold',
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            onClick={handleSubmit}
            style={{
              backgroundColor: colors.primary,
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '15px',
              fontWeight: 'bold',
              width: '100%',
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  
      {actionFeedback && <ActionFeedback message={actionFeedback} />}

      {deleteConfirm && (
        <ConfirmDeleteModal
          title={deleteConfirm.title}
          message={deleteConfirm.message}
          note={deleteConfirm.note}
          confirmText={deleteConfirm.confirmText}
          onConfirm={confirmDeleteAction}
          onCancel={closeDeleteConfirm}
        />
      )}
    </>
  )
}

const backButtonStyle = {
  backgroundColor: colors.card,
  color: colors.primary,
  border: '1px solid ' + colors.border,
  padding: '9px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'all 0.2s ease',
}



const ActionFeedback = ({ message }) => (
  <div style={actionFeedbackStyle}>
    ✓ {message}
  </div>
)

const actionFeedbackStyle = {
  position: 'fixed',
  top: '24px',
  right: '28px',
  zIndex: 10001,
  backgroundColor: '#E8F5E9',
  color: '#2C7A4B',
  border: '1px solid #B9E0C0',
  borderRadius: '10px',
  padding: '12px 18px',
  fontSize: '14px',
  fontWeight: 'bold',
  boxShadow: '0 8px 22px rgba(0,0,0,0.12)',
}

const ConfirmDeleteModal = ({ title, message, note, confirmText = 'Yes, Delete', onConfirm, onCancel }) => (
  <div style={confirmOverlayStyle}>
    <div style={confirmBoxStyle}>
      <h2 style={confirmTitleStyle}>{title}</h2>
      <p style={confirmMessageStyle}>{message}</p>
      {note && <p style={confirmNoteStyle}>{note}</p>}
      <div style={confirmButtonRowStyle}>
        <button type="button" onClick={onConfirm} style={confirmDangerButtonStyle}>
          {confirmText}
        </button>
        <button type="button" onClick={onCancel} style={confirmCancelButtonStyle}>
          Cancel
        </button>
      </div>
    </div>
  </div>
)

const confirmOverlayStyle = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.55)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 10000,
}

const confirmBoxStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '14px',
  width: '100%',
  maxWidth: '420px',
  padding: '36px 34px 30px',
  textAlign: 'center',
  boxShadow: '0 16px 45px rgba(0,0,0,0.22)',
  border: '1px solid #E0D5C5',
}

const confirmTitleStyle = {
  color: colors.primary,
  margin: '0 0 14px 0',
  fontSize: '21px',
  fontWeight: 'bold',
}

const confirmMessageStyle = {
  color: colors.secondaryText,
  margin: '0 0 12px 0',
  fontSize: '14px',
  lineHeight: '1.6',
}

const confirmNoteStyle = {
  color: colors.secondaryText,
  margin: '0 0 22px 0',
  fontSize: '13px',
  lineHeight: '1.6',
}

const confirmButtonRowStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '10px',
  marginTop: '22px',
}

const confirmDangerButtonStyle = {
  backgroundColor: '#D32F2F',
  color: '#FFFFFF',
  border: 'none',
  borderRadius: '8px',
  padding: '11px 20px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
}

const confirmCancelButtonStyle = {
  backgroundColor: '#FFFFFF',
  color: colors.secondaryText,
  border: '1px solid #E0D5C5',
  borderRadius: '8px',
  padding: '11px 20px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
}

export default EditProjectPage
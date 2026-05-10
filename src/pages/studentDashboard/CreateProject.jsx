import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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

function CreateProjectPage() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const { addProject } = useProjects()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [newLang, setNewLang] = useState('')
  const [errors, setErrors] = useState({})

  const [form, setForm] = useState({
    title: '',
    course: '',
    description: '',
    githubLink: '',
    demoVideo: '',
    programmingLanguages: [],
    visibility: 'private',
    thesis: [],
  })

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
      setForm({ ...form, programmingLanguages: [...form.programmingLanguages, newLang.trim()] })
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

    setForm({
      ...form,
      thesis: [
        {
          id: Date.now(),
          name: file.name,
          isFinal: false,
          isPrivate: false,
          uploadedAt: new Date().toISOString().split('T')[0],
        },
      ],
    })
  }

  const handleSubmit = () => {
    const newErrors = validate()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    addProject({
      ...form,
      studentId: currentUser?.id,
      studentName: currentUser?.firstName + ' ' + currentUser?.lastName,
      isBachelorProject: form.course === 'Bachelor Project',
    })

    navigate('/student/projects')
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

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '25px',
          }}
        >
          <div>
            <h1 style={{ color: colors.primary, fontSize: '26px', margin: 0 }}>
              Create New Project
            </h1>

            <p style={{ color: colors.secondaryText, margin: '5px 0 0 0', fontSize: '14px' }}>
              Fill in your project details below
            </p>
          </div>

          <button
            onClick={() => navigate('/student/projects')}
            style={backButtonStyle}
            {...backButtonEvents}
          >
            ← Back to My Projects
          </button>
        </div>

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
                setForm({ ...form, course: e.target.value, thesis: [] })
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

          {/* Thesis Upload - only for Bachelor Project */}
          {form.course === 'Bachelor Project' && (
            <div style={{ marginBottom: '25px' }}>
              <label style={labelStyle}>Thesis Draft</label>

              <p style={hintStyle}>
                Upload your initial thesis draft (PDF only). You can upload more drafts and set a final one later from the project page.
              </p>

              <div style={{ marginTop: '10px' }}>
                <label
                  style={{
                    display: 'inline-block',
                    backgroundColor: colors.primary,
                    color: 'white',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                  }}
                >
                  Upload Thesis Draft (PDF)

                  <input
                    type="file"
                    accept=".pdf"
                    style={{ display: 'none' }}
                    onChange={handleThesisUpload}
                  />
                </label>
              </div>

              {form.thesis.length > 0 && (
                <div
                  style={{
                    marginTop: '12px',
                    backgroundColor: colors.background,
                    borderRadius: '8px',
                    padding: '12px 15px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    border: '1px solid ' + colors.border,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '20px' }}>📄</span>

                    <span style={{ color: colors.text, fontSize: '13px' }}>
                      {form.thesis[0].name}
                    </span>
                  </div>

                  <span
                    onClick={() => setForm({ ...form, thesis: [] })}
                    style={{
                      color: 'red',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 'bold',
                    }}
                  >
                    Remove
                  </span>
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
            Create Project
          </button>
        </div>
      </div>
    </div>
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

export default CreateProjectPage
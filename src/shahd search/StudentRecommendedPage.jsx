import { useState } from 'react'
import { useAuth } from '../AuthContext'
import StudentSidebar from '../components/StudentSidebar'
import colors from '../colors'
import { allProjects } from '../data/searchDummyData'

const renderStars = (rating) => '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))

// Recommended = highest rated public projects, simulating interest-based suggestion
const recommendedProjects = [...allProjects]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 4)

function StudentRecommendedPage() {
  const { currentUser } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedProject, setSelectedProject] = useState(null)

  const [favoriteProjectIds, setFavoriteProjectIds] = useState(() => {
    return JSON.parse(localStorage.getItem('student_fav_projects') || '[]')
  })

  const toggleFav = (id) => {
    const updated = favoriteProjectIds.includes(id)
      ? favoriteProjectIds.filter(f => f !== id)
      : [...favoriteProjectIds, id]

    setFavoriteProjectIds(updated)
    localStorage.setItem('student_fav_projects', JSON.stringify(updated))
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

  if (selectedProject) {
    return layout(
      <>
        <button
          onClick={() => setSelectedProject(null)}
          style={backBtn}
          {...backButtonEvents}
        >
          ← Back to Recommended
        </button>

        <div style={detailCard}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '20px',
            }}
          >
            <div>
              <h1
                style={{
                  color: colors.primary,
                  fontSize: '24px',
                  margin: '0 0 8px 0',
                }}
              >
                {selectedProject.title}
              </h1>

              <span style={typeBadge(selectedProject.type)}>
                {selectedProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '8px',
              }}
            >
              <div style={{ color: '#F5A623', fontSize: '20px' }}>
                {renderStars(selectedProject.rating)}
              </div>

              <button
                onClick={() => toggleFav(selectedProject.id)}
                style={{
                  ...favBtn,
                  backgroundColor: favoriteProjectIds.includes(selectedProject.id) ? '#FFF3E0' : colors.background,
                  color: favoriteProjectIds.includes(selectedProject.id) ? '#E65100' : colors.secondaryText,
                }}
              >
                {favoriteProjectIds.includes(selectedProject.id) ? '♥ Saved' : '♡ Save to Favorites'}
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginBottom: '20px',
            }}
          >
            {[
              ['Course', selectedProject.course],
              ['Instructor', selectedProject.instructor],
              ['Student', selectedProject.studentName],
              ['Created', selectedProject.createdAt],
            ].map(([label, value], i) => (
              <div
                key={i}
                style={{
                  backgroundColor: colors.background,
                  borderRadius: '8px',
                  padding: '12px',
                }}
              >
                <div
                  style={{
                    color: colors.secondaryText,
                    fontSize: '11px',
                    marginBottom: '4px',
                  }}
                >
                  {label}
                </div>

                <div
                  style={{
                    color: colors.primary,
                    fontWeight: 'bold',
                    fontSize: '13px',
                  }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>

          <p
            style={{
              color: colors.text,
              fontSize: '14px',
              lineHeight: '1.7',
              marginBottom: '16px',
            }}
          >
            {selectedProject.description}
          </p>

          <div
            style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
              marginBottom: '16px',
            }}
          >
            {selectedProject.programmingLanguages.map((lang, i) => (
              <span key={i} style={tag}>
                {lang}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {selectedProject.githubLink && (
              <a
                href={selectedProject.githubLink}
                target="_blank"
                rel="noreferrer"
                style={darkBtn}
              >
                GitHub →
              </a>
            )}

            {selectedProject.demoVideo && (
              <a
                href={selectedProject.demoVideo}
                target="_blank"
                rel="noreferrer"
                style={accentBtn}
              >
                Demo →
              </a>
            )}

            {selectedProject.thesis && (
              <button style={blueBtn}>
                Download Thesis
              </button>
            )}
          </div>
        </div>
      </>
    )
  }

  return layout(
    <>
      <div style={{ marginBottom: '28px' }}>
        <h1
          style={{
            color: colors.primary,
            fontSize: '26px',
            margin: '0 0 6px 0',
          }}
        >
          Recommended Projects
        </h1>

        <p style={{ color: colors.secondaryText, fontSize: '14px', margin: 0 }}>
          Top-rated projects curated for you based on platform activity
        </p>
      </div>

      {/* Recommendation reason banner */}
      <div
        style={{
          backgroundColor: '#FFF8F0',
          border: `1px solid ${colors.border}`,
          borderLeft: `4px solid ${colors.accent}`,
          borderRadius: '10px',
          padding: '14px 18px',
          marginBottom: '24px',
        }}
      >
        <p style={{ color: colors.primary, fontSize: '14px', margin: 0 }}>
          ✨ <strong>Why these?</strong> These projects are the highest-rated on the platform and represent the best work from GUC students across all courses.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {recommendedProjects.map((project, index) => (
          <div
            key={project.id}
            style={{
              ...card,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : colors.accent}`,
            }}
          >
            {/* Rank badge */}
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor:
                  index === 0
                    ? '#F5A623'
                    : index === 1
                      ? '#9E9E9E'
                      : index === 2
                        ? '#CD7F32'
                        : colors.background,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: index < 3 ? 'white' : colors.secondaryText,
                fontSize: '14px',
                flexShrink: 0,
                marginRight: '16px',
              }}
            >
              #{index + 1}
            </div>

            <div
              style={{ flex: 1, cursor: 'pointer' }}
              onClick={() => setSelectedProject(project)}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '6px',
                }}
              >
                <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>
                  {project.title}
                </h3>

                <span style={typeBadge(project.type)}>
                  {project.type === 'bachelor' ? 'Bachelor' : 'Course'}
                </span>
              </div>

              <p
                style={{
                  color: colors.secondaryText,
                  margin: '0 0 8px 0',
                  fontSize: '13px',
                }}
              >
                {project.course} · {project.instructor} · {project.studentName}
              </p>

              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {project.programmingLanguages.map((lang, i) => (
                  <span key={i} style={tag}>
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                textAlign: 'right',
                marginLeft: '16px',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '8px',
              }}
            >
              <div style={{ color: '#F5A623', fontSize: '16px' }}>
                {renderStars(project.rating)}
              </div>

              <div style={{ color: colors.secondaryText, fontSize: '12px' }}>
                {project.rating}/5
              </div>

              <button
                onClick={() => toggleFav(project.id)}
                style={{
                  ...favSmallBtn,
                  backgroundColor: favoriteProjectIds.includes(project.id) ? '#FFF3E0' : colors.background,
                  color: favoriteProjectIds.includes(project.id) ? '#E65100' : colors.secondaryText,
                }}
              >
                {favoriteProjectIds.includes(project.id) ? '♥ Saved' : '♡ Save'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

const card = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  display: 'flex',
  alignItems: 'center',
}

const detailCard = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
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

const favBtn = {
  padding: '8px 14px',
  borderRadius: '8px',
  border: `1px solid ${colors.border}`,
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
}

const favSmallBtn = {
  padding: '6px 12px',
  borderRadius: '8px',
  border: `1px solid ${colors.border}`,
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 'bold',
}

const darkBtn = {
  backgroundColor: colors.primary,
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
}

const accentBtn = {
  backgroundColor: colors.accent,
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  display: 'inline-block',
}

const blueBtn = {
  backgroundColor: '#3F51B5',
  color: 'white',
  padding: '10px 18px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
}

const typeBadge = (type) => ({
  backgroundColor: type === 'bachelor' ? '#E8F0FE' : '#E8F5E9',
  color: type === 'bachelor' ? '#3F51B5' : '#2C7A4B',
  padding: '2px 8px',
  borderRadius: '20px',
  fontSize: '11px',
  fontWeight: 'bold',
})

export default StudentRecommendedPage
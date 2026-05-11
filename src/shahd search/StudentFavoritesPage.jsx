import { useState } from 'react'
import { useAuth } from '../AuthContext'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../components/StudentSidebar'
import colors from '../colors'
import { allProjects, allPortfolios } from '../data/searchDummyData'

const avatarColors = ['#C17F3E', '#2C7A4B', '#3F51B5', '#8E44AD', '#C0392B', '#16A085']
const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
const renderStars = (rating) => '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))

function StudentFavoritesPage() {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('projects')

  const [favoriteProjectIds, setFavoriteProjectIds] = useState(() => {
    return JSON.parse(localStorage.getItem('student_fav_projects') || '[]')
  })

  const [favoritePortfolioIds, setFavoritePortfolioIds] = useState(() => {
    return JSON.parse(localStorage.getItem('student_fav_portfolios') || '[]')
  })

  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedPortfolio, setSelectedPortfolio] = useState(null)

  const toggleFavProject = (id) => {
    const updated = favoriteProjectIds.includes(id)
      ? favoriteProjectIds.filter(f => f !== id)
      : [...favoriteProjectIds, id]

    setFavoriteProjectIds(updated)
    localStorage.setItem('student_fav_projects', JSON.stringify(updated))
  }

  const toggleFavPortfolio = (id) => {
    const updated = favoritePortfolioIds.includes(id)
      ? favoritePortfolioIds.filter(f => f !== id)
      : [...favoritePortfolioIds, id]

    setFavoritePortfolioIds(updated)
    localStorage.setItem('student_fav_portfolios', JSON.stringify(updated))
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

  const favProjects = allProjects.filter(p => favoriteProjectIds.includes(p.id))
  const favPortfolios = allPortfolios.filter(p => favoritePortfolioIds.includes(p.id))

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

  // Project Detail
  if (selectedProject) {
    return layout(
      <>
        <button
          onClick={() => setSelectedProject(null)}
          style={backBtn}
          {...backButtonEvents}
        >
          ← Back to Favorites
        </button>

        <div style={card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div>
              <h1 style={{ color: colors.primary, fontSize: '24px', margin: '0 0 8px 0' }}>
                {selectedProject.title}
              </h1>

              <span style={typeBadge(selectedProject.type)}>
                {selectedProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              <div style={{ color: '#F5A623', fontSize: '20px' }}>
                {renderStars(selectedProject.rating)}
              </div>

              <button
                onClick={() => toggleFavProject(selectedProject.id)}
                style={{
                  ...favBtn,
                  backgroundColor: favoriteProjectIds.includes(selectedProject.id) ? '#FFF3E0' : colors.background,
                  color: favoriteProjectIds.includes(selectedProject.id) ? '#E65100' : colors.secondaryText,
                }}
              >
                {favoriteProjectIds.includes(selectedProject.id) ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
            {[
              ['Course', selectedProject.course],
              ['Instructor', selectedProject.instructor],
              ['Student', selectedProject.studentName],
              ['Created', selectedProject.createdAt],
            ].map(([label, value], i) => (
              <div key={i} style={{ backgroundColor: colors.background, borderRadius: '8px', padding: '12px' }}>
                <div style={{ color: colors.secondaryText, fontSize: '11px', marginBottom: '4px' }}>
                  {label}
                </div>

                <div style={{ color: colors.primary, fontWeight: 'bold', fontSize: '13px' }}>
                  {value}
                </div>
              </div>
            ))}
          </div>

          <p style={{ color: colors.text, fontSize: '14px', lineHeight: '1.7', marginBottom: '16px' }}>
            {selectedProject.description}
          </p>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
            {selectedProject.programmingLanguages.map((lang, i) => (
              <span key={i} style={tag}>
                {lang}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {selectedProject.githubLink && (
              <a href={selectedProject.githubLink} target="_blank" rel="noreferrer" style={darkBtn}>
                GitHub →
              </a>
            )}

            {selectedProject.demoVideo && (
              <a href={selectedProject.demoVideo} target="_blank" rel="noreferrer" style={accentBtn}>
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

  // Portfolio Detail
  if (selectedPortfolio) {
    return layout(
      <>
        <button
          onClick={() => setSelectedPortfolio(null)}
          style={backBtn}
          {...backButtonEvents}
        >
          ← Back to Favorites
        </button>

        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: avatarColors[selectedPortfolio.id % avatarColors.length],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                fontWeight: 'bold',
                color: 'white',
                flexShrink: 0,
              }}
            >
              {getInitials(selectedPortfolio.studentName)}
            </div>

            <div style={{ flex: 1 }}>
              <h1 style={{ color: colors.primary, fontSize: '24px', margin: '0 0 4px 0' }}>
                {selectedPortfolio.studentName}
              </h1>

              <p style={{ color: colors.secondaryText, margin: '0 0 4px 0', fontSize: '14px' }}>
                {selectedPortfolio.email}
              </p>

              <p style={{ color: colors.accent, margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                {selectedPortfolio.major}
              </p>
            </div>

            <button
              onClick={() => toggleFavPortfolio(selectedPortfolio.id)}
              style={{
                ...favBtn,
                backgroundColor: favoritePortfolioIds.includes(selectedPortfolio.id) ? '#FFF3E0' : colors.background,
                color: favoritePortfolioIds.includes(selectedPortfolio.id) ? '#E65100' : colors.secondaryText,
              }}
            >
              {favoritePortfolioIds.includes(selectedPortfolio.id) ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
            </button>
          </div>

          <p style={{ color: colors.text, fontSize: '14px', lineHeight: '1.7', marginBottom: '16px' }}>
            {selectedPortfolio.bio}
          </p>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
            {selectedPortfolio.skills.map((skill, i) => (
              <span key={i} style={tag}>
                {skill}
              </span>
            ))}
          </div>

          {selectedPortfolio.linkedIn && (
            <a
              href={selectedPortfolio.linkedIn}
              target="_blank"
              rel="noreferrer"
              style={{ ...darkBtn, backgroundColor: '#0077B5' }}
            >
              LinkedIn →
            </a>
          )}
        </div>
      </>
    )
  }

  return layout(
    <>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ color: colors.primary, fontSize: '26px', margin: '0 0 6px 0' }}>
          Favorites
        </h1>


      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Favorite Projects', value: favProjects.length, color: colors.accent },
          { label: 'Favorite Portfolios', value: favPortfolios.length, color: '#3F51B5' },
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              backgroundColor: colors.card,
              borderRadius: '12px',
              padding: '16px 24px',
              flex: 1,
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

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {[
          ['projects', 'Projects'],
          ['portfolios', 'Portfolios'],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            style={{
              padding: '10px 24px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              backgroundColor: activeTab === key ? colors.primary : colors.card,
              color: activeTab === key ? 'white' : colors.secondaryText,
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            {label} ({key === 'projects' ? favProjects.length : favPortfolios.length})
          </button>
        ))}
      </div>

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        favProjects.length === 0 ? (
          <EmptyState
            message="No favorite projects yet"
            sub="Browse projects and click the heart icon to save ones you like."
            onAction={() => navigate('/student/search')}
            actionLabel="Browse Projects"
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {favProjects.map(project => (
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
                <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setSelectedProject(project)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <h3 style={{ color: colors.primary, margin: 0, fontSize: '15px' }}>
                      {project.title}
                    </h3>

                    <span style={typeBadge(project.type)}>
                      {project.type === 'bachelor' ? 'Bachelor' : 'Course'}
                    </span>
                  </div>

                  <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>
                    {project.course} · {project.studentName}
                  </p>

                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {project.programmingLanguages.map((lang, i) => (
                      <span key={i} style={tag}>
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => toggleFavProject(project.id)}
                  style={{
                    ...favBtn,
                    backgroundColor: '#FFF3E0',
                    color: '#E65100',
                    marginLeft: '16px',
                    flexShrink: 0,
                  }}
                >
                  ♥ Remove
                </button>
              </div>
            ))}
          </div>
        )
      )}

      {/* Portfolios Tab */}
      {activeTab === 'portfolios' && (
        favPortfolios.length === 0 ? (
          <EmptyState
            message="No favorite portfolios yet"
            sub="Browse student portfolios and save the ones that inspire you."
            onAction={() => navigate('/student/search')}
            actionLabel="Browse Portfolios"
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {favPortfolios.map(portfolio => (
              <div key={portfolio.id} style={{ ...card, cursor: 'pointer', position: 'relative' }}>
                <div onClick={() => setSelectedPortfolio(portfolio)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        backgroundColor: avatarColors[portfolio.id % avatarColors.length],
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        color: 'white',
                        flexShrink: 0,
                      }}
                    >
                      {getInitials(portfolio.studentName)}
                    </div>

                    <div>
                      <h3 style={{ color: colors.primary, margin: '0 0 2px 0', fontSize: '14px' }}>
                        {portfolio.studentName}
                      </h3>

                      <p style={{ color: colors.secondaryText, margin: 0, fontSize: '11px' }}>
                        {portfolio.major}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: colors.background,
                      borderRadius: '8px',
                      padding: '8px 12px',
                      marginBottom: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span style={{ color: colors.secondaryText, fontSize: '13px' }}>
                      Projects
                    </span>

                    <span style={{ color: colors.accent, fontWeight: 'bold' }}>
                      {portfolio.projectCount}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {portfolio.skills.slice(0, 3).map((skill, i) => (
                      <span key={i} style={tag}>
                        {skill}
                      </span>
                    ))}

                    {portfolio.skills.length > 3 && (
                      <span style={{ color: colors.secondaryText, fontSize: '11px' }}>
                        +{portfolio.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => toggleFavPortfolio(portfolio.id)}
                  style={{
                    ...favBtn,
                    backgroundColor: '#FFF3E0',
                    color: '#E65100',
                    width: '100%',
                  }}
                >
                  ♥ Remove from Favorites
                </button>
              </div>
            ))}
          </div>
        )
      )}
    </>
  )
}

const EmptyState = ({ message, sub, onAction, actionLabel }) => (
  <div
    style={{
      backgroundColor: colors.card,
      borderRadius: '12px',
      padding: '60px',
      textAlign: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    }}
  >
    <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.5 }}>♡</div>

    <h3 style={{ color: colors.primary, margin: '0 0 8px 0' }}>
      {message}
    </h3>

    <p style={{ color: colors.secondaryText, margin: '0 0 20px 0', fontSize: '14px' }}>
      {sub}
    </p>

    {onAction && (
      <button
        onClick={onAction}
        style={{
          backgroundColor: colors.primary,
          color: 'white',
          border: 'none',
          padding: '10px 24px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 'bold',
        }}
      >
        {actionLabel || 'Go to Search'}
      </button>
    )}
  </div>
)

const card = {
  backgroundColor: colors.card,
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  marginBottom: '0',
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

export default StudentFavoritesPage
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { allProjects, allPortfolios } from '../data/searchDummyData'

const avatarColors = ['#C17F3E', '#2C7A4B', '#3F51B5', '#8E44AD', '#C0392B', '#16A085']
const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
const renderStars = (rating) => '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))

const navItems = [
  { label: 'Home', path: '/employer-dashboard' },
  { label: 'Company Profile', path: '/employer-dashboard' },
  { label: 'My Internships', path: '/employer-dashboard' },
  { label: 'Applications', path: '/employer-dashboard' },
  { label: 'Search', path: '/employer/search' },
  { label: 'Favorites', path: '/employer/favorites' },
  { label: 'Notifications', path: '/employer-dashboard' },
]

function EmployerFavoritesPage() {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const companyName = currentUser?.companyName || 'Employer'
  const companyInitial = companyName.charAt(0).toUpperCase()
  const [activeTab, setActiveTab] = useState('projects')

  const [favoriteProjectIds, setFavoriteProjectIds] = useState(() =>
    JSON.parse(localStorage.getItem('employer_fav_projects') || '[]')
  )
  const [favoritePortfolioIds, setFavoritePortfolioIds] = useState(() =>
    JSON.parse(localStorage.getItem('employer_fav_portfolios') || '[]')
  )

  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedPortfolio, setSelectedPortfolio] = useState(null)

  const toggleFavProject = (id) => {
    const updated = favoriteProjectIds.includes(id)
      ? favoriteProjectIds.filter(f => f !== id)
      : [...favoriteProjectIds, id]
    setFavoriteProjectIds(updated)
    localStorage.setItem('employer_fav_projects', JSON.stringify(updated))
  }

  const toggleFavPortfolio = (id) => {
    const updated = favoritePortfolioIds.includes(id)
      ? favoritePortfolioIds.filter(f => f !== id)
      : [...favoritePortfolioIds, id]
    setFavoritePortfolioIds(updated)
    localStorage.setItem('employer_fav_portfolios', JSON.stringify(updated))
  }

  const favProjects = allProjects.filter(p => favoriteProjectIds.includes(p.id))
  const favPortfolios = allPortfolios.filter(p => favoritePortfolioIds.includes(p.id))

  const sidebar = (
    <aside style={sidebarStyle}>
      <h1 style={logoStyle}>GUCHub</h1>
      <div style={profileBoxStyle}>
        <div style={avatarBoxStyle}>{companyInitial}</div>
        <div>
          <h3 style={profileNameStyle}>{companyName}</h3>
          <p style={profileRoleStyle}>Employer</p>
        </div>
      </div>
      <nav style={menuStyle}>
        {navItems.map(item => (
          <button key={item.label} type="button"
            onClick={() => navigate(item.path)}
            style={item.label === 'Favorites' ? activeMenuStyle : menuItemStyle}>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  )

  const layout = (children) => (
    <div style={pageStyle}>
      {sidebar}
      <main style={mainStyle}>
        <div style={topBarStyle}></div>
        {children}
      </main>
    </div>
  )

  if (selectedProject) return layout(
    <>
      <button onClick={() => setSelectedProject(null)} style={backBtn}>← Back to Favorites</button>
      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <h1 style={titleStyle}>{selectedProject.title}</h1>
            <span style={typeBadge(selectedProject.type)}>{selectedProject.type === 'bachelor' ? 'Bachelor Project' : 'Course Project'}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <div style={{ color: '#F5A623', fontSize: '20px' }}>{renderStars(selectedProject.rating)}</div>
            <button onClick={() => toggleFavProject(selectedProject.id)} style={{ ...favBtn, backgroundColor: favoriteProjectIds.includes(selectedProject.id) ? '#FFF3E0' : '#F8F4EE', color: favoriteProjectIds.includes(selectedProject.id) ? '#E65100' : '#8A7B6F' }}>
              {favoriteProjectIds.includes(selectedProject.id) ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
            </button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
          {[['Course', selectedProject.course], ['Instructor', selectedProject.instructor], ['Student', selectedProject.studentName], ['Created', selectedProject.createdAt]].map(([label, value], i) => (
            <div key={i} style={infoBlock}><div style={infoLabel}>{label}</div><div style={infoValue}>{value}</div></div>
          ))}
        </div>
        <p style={bodyText}>{selectedProject.description}</p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '16px 0' }}>
          {selectedProject.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {selectedProject.githubLink && <a href={selectedProject.githubLink} target="_blank" rel="noreferrer" style={darkLinkBtn}>GitHub →</a>}
          {selectedProject.demoVideo && <a href={selectedProject.demoVideo} target="_blank" rel="noreferrer" style={accentLinkBtn}>Demo →</a>}
          {selectedProject.thesis && <button style={blueBtn}>Download Thesis</button>}
        </div>
      </div>
    </>
  )

  if (selectedPortfolio) return layout(
    <>
      <button onClick={() => setSelectedPortfolio(null)} style={backBtn}>← Back to Favorites</button>
      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: avatarColors[selectedPortfolio.id % avatarColors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold', color: 'white', flexShrink: 0 }}>
            {getInitials(selectedPortfolio.studentName)}
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={titleStyle}>{selectedPortfolio.studentName}</h1>
            <p style={{ color: '#8A7B6F', margin: '4px 0', fontSize: '14px' }}>{selectedPortfolio.email}</p>
            <p style={{ color: '#C17F3E', margin: 0, fontWeight: 'bold' }}>{selectedPortfolio.major}</p>
          </div>
          <button onClick={() => toggleFavPortfolio(selectedPortfolio.id)} style={{ ...favBtn, backgroundColor: favoritePortfolioIds.includes(selectedPortfolio.id) ? '#FFF3E0' : '#F8F4EE', color: favoritePortfolioIds.includes(selectedPortfolio.id) ? '#E65100' : '#8A7B6F' }}>
            {favoritePortfolioIds.includes(selectedPortfolio.id) ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
          </button>
        </div>
        <p style={bodyText}>{selectedPortfolio.bio}</p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '16px 0' }}>
          {selectedPortfolio.skills.map((skill, i) => <span key={i} style={tag}>{skill}</span>)}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {selectedPortfolio.linkedIn && <a href={selectedPortfolio.linkedIn} target="_blank" rel="noreferrer" style={{ ...darkLinkBtn, backgroundColor: '#0077B5' }}>LinkedIn →</a>}
          <button style={accentBtn}>Send Message</button>
        </div>
      </div>
    </>
  )

  return layout(
    <>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={titleStyle}>Favorites</h1>
        <p style={{ color: '#8A7B6F', fontSize: '14px', marginTop: '6px' }}>Your saved projects and student portfolios</p>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        {[{ label: 'Favorite Projects', value: favProjects.length, color: '#C17F3E' }, { label: 'Favorite Portfolios', value: favPortfolios.length, color: '#3F51B5' }].map((stat, i) => (
          <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '16px 24px', flex: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', borderLeft: `4px solid ${stat.color}` }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4B3A2F' }}>{stat.value}</div>
            <div style={{ fontSize: '13px', color: '#8A7B6F' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {[['projects', 'Projects'], ['portfolios', 'Portfolios']].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)} style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', backgroundColor: activeTab === key ? '#2C1810' : '#FFFFFF', color: activeTab === key ? 'white' : '#8A7B6F', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            {label} ({key === 'projects' ? favProjects.length : favPortfolios.length})
          </button>
        ))}
      </div>

      {activeTab === 'projects' && (
        favProjects.length === 0 ? <EmptyState message="No favorite projects yet" sub="Go to Search to find and save projects" /> : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {favProjects.map(project => (
              <div key={project.id} style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: `4px solid ${project.type === 'bachelor' ? '#3F51B5' : '#C17F3E'}` }}>
                <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setSelectedProject(project)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <h3 style={{ color: '#4B3A2F', margin: 0, fontSize: '15px' }}>{project.title}</h3>
                    <span style={typeBadge(project.type)}>{project.type === 'bachelor' ? 'Bachelor' : 'Course'}</span>
                  </div>
                  <p style={{ color: '#8A7B6F', margin: '0 0 8px 0', fontSize: '13px' }}>{project.course} · {project.studentName}</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {project.programmingLanguages.map((lang, i) => <span key={i} style={tag}>{lang}</span>)}
                  </div>
                </div>
                <button onClick={() => toggleFavProject(project.id)} style={{ ...favBtn, backgroundColor: '#FFF3E0', color: '#E65100', marginLeft: '16px', flexShrink: 0 }}>♥ Remove</button>
              </div>
            ))}
          </div>
        )
      )}

      {activeTab === 'portfolios' && (
        favPortfolios.length === 0 ? <EmptyState message="No favorite portfolios yet" sub="Go to Search to find and save portfolios" /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {favPortfolios.map(portfolio => (
              <div key={portfolio.id} style={card}>
                <div style={{ cursor: 'pointer' }} onClick={() => setSelectedPortfolio(portfolio)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: avatarColors[portfolio.id % avatarColors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 'bold', color: 'white', flexShrink: 0 }}>{getInitials(portfolio.studentName)}</div>
                    <div>
                      <h3 style={{ color: '#4B3A2F', margin: '0 0 2px 0', fontSize: '14px' }}>{portfolio.studentName}</h3>
                      <p style={{ color: '#8A7B6F', margin: 0, fontSize: '11px' }}>{portfolio.major}</p>
                    </div>
                  </div>
                  <div style={{ backgroundColor: '#F8F4EE', borderRadius: '8px', padding: '8px 12px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#8A7B6F', fontSize: '13px' }}>Projects</span>
                    <span style={{ color: '#C17F3E', fontWeight: 'bold' }}>{portfolio.projectCount}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {portfolio.skills.slice(0, 3).map((skill, i) => <span key={i} style={tag}>{skill}</span>)}
                    {portfolio.skills.length > 3 && <span style={{ color: '#8A7B6F', fontSize: '11px' }}>+{portfolio.skills.length - 3}</span>}
                  </div>
                </div>
                <button onClick={() => toggleFavPortfolio(portfolio.id)} style={{ ...favBtn, backgroundColor: '#FFF3E0', color: '#E65100', width: '100%' }}>♥ Remove from Favorites</button>
              </div>
            ))}
          </div>
        )
      )}
    </>
  )
}

const EmptyState = ({ message, sub }) => (
  <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
    <div style={{ fontSize: '48px', marginBottom: '16px' }}>♡</div>
    <h3 style={{ color: '#4B3A2F', margin: '0 0 8px 0' }}>{message}</h3>
    <p style={{ color: '#8A7B6F', margin: 0, fontSize: '14px' }}>{sub}</p>
  </div>
)

const pageStyle = { minHeight: '100vh', display: 'flex', backgroundColor: '#F8F4EE' }
const sidebarStyle = { width: '250px', background: 'linear-gradient(180deg, #2C1810 0%, #1E120D 100%)', padding: '24px 20px', color: '#FFFFFF' }
const logoStyle = { color: '#C17F3E', fontSize: '42px', fontWeight: 'bold', marginBottom: '30px' }
const profileBoxStyle = { display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 0', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '20px' }
const avatarBoxStyle = { width: '54px', height: '54px', borderRadius: '50%', backgroundColor: '#C17F3E', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold' }
const profileNameStyle = { margin: 0, fontSize: '18px', color: '#FFFFFF' }
const profileRoleStyle = { margin: 0, fontSize: '13px', color: '#D9C7B8' }
const menuStyle = { display: 'flex', flexDirection: 'column', gap: '8px' }
const menuItemStyle = { border: 'none', backgroundColor: 'transparent', color: '#F3E9DF', padding: '12px 14px', borderRadius: '10px', textAlign: 'left', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' }
const activeMenuStyle = { ...menuItemStyle, backgroundColor: 'rgba(255,255,255,0.08)', color: '#FFFFFF' }
const mainStyle = { flex: 1, padding: '24px 28px', overflowX: 'hidden' }
const topBarStyle = { height: '18px', backgroundColor: '#4B4B4B', borderRadius: '6px', marginBottom: '22px' }
const titleStyle = { fontSize: '32px', color: '#4B3A2F', margin: 0 }
const card = { backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '22px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', marginBottom: '0' }
const tag = { backgroundColor: '#F8F4EE', color: '#C17F3E', padding: '3px 8px', borderRadius: '20px', fontSize: '11px', border: '1px solid #E0D5C5', fontWeight: 'bold' }
const backBtn = { backgroundColor: 'transparent', border: '1px solid #E0D5C5', color: '#4B3A2F', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', marginBottom: '20px', display: 'block' }
const favBtn = { padding: '8px 14px', borderRadius: '8px', border: '1px solid #E0D5C5', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }
const darkLinkBtn = { backgroundColor: '#4B3A2F', color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'inline-block' }
const accentLinkBtn = { backgroundColor: '#C17F3E', color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'inline-block' }
const accentBtn = { backgroundColor: '#C17F3E', color: 'white', padding: '10px 18px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }
const blueBtn = { backgroundColor: '#3F51B5', color: 'white', padding: '10px 18px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }
const infoBlock = { backgroundColor: '#F8F4EE', borderRadius: '8px', padding: '12px' }
const infoLabel = { color: '#8A7B6F', fontSize: '11px', marginBottom: '4px' }
const infoValue = { color: '#4B3A2F', fontWeight: 'bold', fontSize: '13px' }
const bodyText = { color: '#6B5B4E', fontSize: '14px', lineHeight: '1.7', margin: 0 }
const typeBadge = (type) => ({ backgroundColor: type === 'bachelor' ? '#E8F0FE' : '#EAF6EA', color: type === 'bachelor' ? '#3F51B5' : '#2F6B3F', padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' })

export default EmployerFavoritesPage
import { useState } from 'react'
import { useAuth } from '../../AuthContext'
import { useProjects } from '../../ProjectContext'
import colors from '../../colors'
import StudentSidebar from '../../components/StudentSidebar'

const dummyCompletedInternships = [
  { id: 1, title: 'Frontend Developer Intern', company: 'Microsoft', duration: '1 month', year: '2025', skills: ['React', 'JavaScript', 'CSS'] },
]

function StatisticsPage() {
  const { currentUser } = useAuth()
  const { projects } = useProjects()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedProject, setSelectedProject] = useState(null)

  const myOwnedProjects = projects.filter(p => p.studentId === currentUser?.id)
  const allMyProjects = projects.filter(p =>
    p.studentId === currentUser?.id ||
    p.collaborators.some(c => c.email === currentUser?.email && c.status === 'accepted')
  )
  const totalCollaborating = allMyProjects.length - myOwnedProjects.length

  const totalPublic = myOwnedProjects.filter(p => p.visibility === 'public').length
  const totalPrivate = myOwnedProjects.filter(p => p.visibility === 'private').length
  const totalBachelor = myOwnedProjects.filter(p => p.isBachelorProject).length
  const totalOnPortfolio = myOwnedProjects.filter(p => p.showOnPortfolio).length
  const totalFlagged = myOwnedProjects.filter(p => p.flagged).length

  const allTasks = myOwnedProjects.reduce((sum, p) => sum + p.tasks.length, 0)
  const completedTasks = myOwnedProjects.reduce((sum, p) => sum + p.tasks.filter(t => t.status === 'completed').length, 0)
  const pendingTasks = myOwnedProjects.reduce((sum, p) => sum + p.tasks.filter(t => t.status === 'pending').length, 0)
  const postponedTasks = myOwnedProjects.reduce((sum, p) => sum + p.tasks.filter(t => t.status === 'postponed').length, 0)

  const ratingsArray = myOwnedProjects.filter(p => p.rating > 0).map(p => p.rating)
  const avgRating = ratingsArray.length > 0 ? (ratingsArray.reduce((a, b) => a + b, 0) / ratingsArray.length).toFixed(1) : null

  const langCount = {}
  allMyProjects.forEach(p => {
    p.programmingLanguages.forEach(lang => {
      langCount[lang] = (langCount[lang] || 0) + 1
    })
  })
  const totalLangUsage = Object.values(langCount).reduce((a, b) => a + b, 0)
  const langPercentages = Object.entries(langCount)
    .map(([lang, count]) => ({ lang, count, percentage: Math.round((count / totalLangUsage) * 100) }))
    .sort((a, b) => b.count - a.count)

  const collaboratorMap = {}
  myOwnedProjects.forEach(p => {
    p.collaborators.filter(c => c.status === 'accepted').forEach(c => {
      if (!collaboratorMap[c.email]) {
        collaboratorMap[c.email] = { name: c.name, email: c.email, role: c.role, count: 0 }
      }
      collaboratorMap[c.email].count++
    })
  })
  const topCollaborators = Object.values(collaboratorMap).sort((a, b) => b.count - a.count)

  const barColors = ['#C17F3E', '#2C1810', '#5C3D2E', '#8B5E3C', '#A0785A', '#D4A57A', '#E8C99A', '#4527A0']

  const displayProject = selectedProject || null

  const projectTaskStats = (p) => {
    const total = p.tasks.length
    const completed = p.tasks.filter(t => t.status === 'completed').length
    const pending = p.tasks.filter(t => t.status === 'pending').length
    const postponed = p.tasks.filter(t => t.status === 'postponed').length
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0
    return { total, completed, pending, postponed, rate }
  }

  const sectionTitle = (title, subtitle) => (
    <div style={{ marginBottom: '20px' }}>
      <h2 style={{ color: colors.primary, fontSize: '18px', margin: 0 }}>{title}</h2>
      {subtitle && <p style={{ color: colors.secondaryText, fontSize: '13px', margin: '4px 0 0 0' }}>{subtitle}</p>}
    </div>
  )

  const miniStat = (label, value, color) => (
    <div style={{ textAlign: 'center', backgroundColor: colors.background, borderRadius: '10px', padding: '15px 10px', flex: 1, minWidth: '80px' }}>
      <p style={{ color: color || colors.accent, fontSize: '24px', fontWeight: 'bold', margin: '0 0 4px 0' }}>{value}</p>
      <p style={{ color: colors.secondaryText, fontSize: '12px', margin: 0 }}>{label}</p>
    </div>
  )

  return (
    <div style={{ display: 'flex', backgroundColor: colors.background, minHeight: '100vh' }}>
      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div style={{ marginLeft: sidebarOpen ? '240px' : '0px', flex: 1, padding: '30px 40px', transition: 'margin-left 0.3s' }}>

        {!sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px', backgroundColor: colors.primary, padding: '12px 20px', borderRadius: '10px' }}>
            <button onClick={() => setSidebarOpen(true)} style={{ backgroundColor: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px', padding: '0' }}>☰</button>
            <h2 style={{ color: colors.accent, margin: 0, fontSize: '18px' }}>GUCHub</h2>
          </div>
        )}

        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ color: colors.primary, fontSize: '26px', margin: 0 }}>My Statistics</h1>

        </div>

        {/* ── GENERAL OVERVIEW ── */}
        <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          {sectionTitle('General Overview', 'Summary of all your activity on GUCHub')}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {[
              { label: 'Projects Owned', value: myOwnedProjects.length, color: colors.accent },
              { label: 'Collaborating On', value: totalCollaborating, color: '#4527A0' },
              { label: 'Public Projects', value: totalPublic, color: '#2C7A4B' },
              { label: 'Private Projects', value: totalPrivate, color: '#E65100' },
              { label: 'On Portfolio', value: totalOnPortfolio, color: '#1565C0' },
              { label: 'Bachelor Projects', value: totalBachelor, color: '#6A1B9A' },
              { label: 'Flagged', value: totalFlagged, color: '#C62828' },
              { label: 'Avg Rating', value: avgRating ? avgRating + '⭐' : 'N/A', color: colors.accent },
              { label: 'Internships', value: dummyCompletedInternships.length, color: '#2C7A4B' },
            ].map(s => miniStat(s.label, s.value, s.color))}
          </div>
        </div>

        {/* ── TASKS OVERVIEW ── */}
        <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          {sectionTitle('Tasks Overview', 'Task completion across all your owned projects')}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {miniStat('Total Tasks', allTasks, colors.primary)}
            {miniStat('Completed', completedTasks, '#2C7A4B')}
            {miniStat('Pending', pendingTasks, '#1565C0')}
            {miniStat('Postponed', postponedTasks, '#E65100')}
            {miniStat('Completion Rate', allTasks > 0 ? Math.round((completedTasks / allTasks) * 100) + '%' : '0%', colors.accent)}
          </div>

          {/* Progress Bar */}
          {allTasks > 0 && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ color: colors.secondaryText, fontSize: '13px' }}>Overall Task Progress</span>
                <span style={{ color: colors.accent, fontSize: '13px', fontWeight: 'bold' }}>{Math.round((completedTasks / allTasks) * 100)}%</span>
              </div>
              <div style={{ backgroundColor: colors.background, borderRadius: '20px', height: '14px', overflow: 'hidden', display: 'flex' }}>
                <div style={{ width: Math.round((completedTasks / allTasks) * 100) + '%', backgroundColor: '#2C7A4B', height: '100%', transition: 'width 0.5s' }} />
                <div style={{ width: Math.round((pendingTasks / allTasks) * 100) + '%', backgroundColor: '#1565C0', height: '100%', transition: 'width 0.5s' }} />
                <div style={{ width: Math.round((postponedTasks / allTasks) * 100) + '%', backgroundColor: '#E65100', height: '100%', transition: 'width 0.5s' }} />
              </div>
              <div style={{ display: 'flex', gap: '15px', marginTop: '8px' }}>
                {[{ label: 'Completed', color: '#2C7A4B' }, { label: 'Pending', color: '#1565C0' }, { label: 'Postponed', color: '#E65100' }].map(l => (
                  <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: l.color }} />
                    <span style={{ color: colors.secondaryText, fontSize: '12px' }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── PROGRAMMING LANGUAGES ── */}
        <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          {sectionTitle('Programming Languages & Technologies', 'Usage percentage across all your projects')}
          {langPercentages.length === 0 ? (
            <p style={{ color: colors.secondaryText, textAlign: 'center' }}>No programming languages added yet</p>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {langPercentages.map(({ lang, count, percentage }, i) => (
                  <div key={lang}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ color: colors.text, fontSize: '14px', fontWeight: 'bold' }}>{lang}</span>
                      <span style={{ color: colors.secondaryText, fontSize: '13px' }}>{count} project{count > 1 ? 's' : ''} • {percentage}%</span>
                    </div>
                    <div style={{ backgroundColor: colors.background, borderRadius: '20px', height: '12px', overflow: 'hidden' }}>
                      <div style={{ width: percentage + '%', height: '100%', backgroundColor: barColors[i % barColors.length], borderRadius: '20px', transition: 'width 0.5s' }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid ' + colors.border }}>
                {langPercentages.map(({ lang, percentage }, i) => (
                  <span key={lang} style={{ backgroundColor: barColors[i % barColors.length], color: 'white', padding: '4px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
                    {lang} {percentage}%
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

       {/* ── TOP COLLABORATORS PER PROJECT ── */}
<div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
  {sectionTitle('Top Collaborators Per Project', 'Accepted collaborators on each of your owned projects')}
  {myOwnedProjects.length === 0 ? (
    <p style={{ color: colors.secondaryText, textAlign: 'center' }}>No projects yet</p>
  ) : (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {myOwnedProjects.map(project => {
        const acceptedCollabs = project.collaborators.filter(c => c.status === 'accepted')
        return (
          <div key={project.id} style={{ backgroundColor: colors.background, borderRadius: '10px', padding: '15px 20px' }}>

            {/* Project Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <p style={{ color: colors.primary, fontWeight: 'bold', margin: 0, fontSize: '14px' }}>
                {project.title}
              </p>
              <span style={{ color: colors.secondaryText, fontSize: '12px' }}>
                {project.course}
              </span>
              {acceptedCollabs.length === 0 && (
                <span style={{ backgroundColor: '#F5F5F5', color: '#9E9E9E', padding: '2px 10px', borderRadius: '20px', fontSize: '12px' }}>
                  No collaborators yet
                </span>
              )}
            </div>

            {/* Collaborators List */}
            {acceptedCollabs.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {acceptedCollabs.map((c, i) => (
                  <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: colors.card, borderRadius: '8px', padding: '10px 15px' }}>
                    <span style={{ color: colors.secondaryText, fontWeight: 'bold', fontSize: '13px', width: '20px' }}>
                      #{i + 1}
                    </span>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      backgroundColor: barColors[i % barColors.length],
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontSize: '12px', fontWeight: 'bold', flexShrink: 0,
                    }}>
                      {c.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '13px' }}>{c.name}</p>
                      <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>
                        {c.email} • {c.role === 'instructor' ? 'Course Instructor' : 'Student Collaborator'}
                      </p>
                    </div>
                    <span style={{
                      backgroundColor: '#E8F5E9', color: '#2C7A4B',
                      padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold',
                    }}>
                      Accepted
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )}
</div>

        {/* ── COMPLETED INTERNSHIPS ── */}
        <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          {sectionTitle('Completed Internships', 'Internships you have completed and added to your portfolio')}
          {dummyCompletedInternships.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <p style={{ color: colors.secondaryText, fontSize: '14px', marginBottom: '12px' }}>No completed internships yet.</p>
              <a href="/student/search" style={{ backgroundColor: colors.primary, color: 'white', padding: '8px 20px', borderRadius: '8px', fontSize: '13px', textDecoration: 'none', fontWeight: 'bold' }}>Browse Internships</a>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {dummyCompletedInternships.map((internship, i) => (
                <div key={internship.id} style={{ backgroundColor: colors.background, borderRadius: '10px', padding: '16px 20px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: barColors[i % barColors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '16px', flexShrink: 0 }}>💼</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <p style={{ color: colors.primary, fontWeight: 'bold', margin: 0, fontSize: '14px' }}>{internship.title}</p>
                      <span style={{ backgroundColor: '#E8F5E9', color: '#2C7A4B', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>Completed</span>
                    </div>
                    <p style={{ color: colors.secondaryText, margin: '0 0 8px 0', fontSize: '13px' }}>{internship.company} • {internship.duration} • {internship.year}</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {internship.skills.map(skill => (
                        <span key={skill} style={{ backgroundColor: colors.card, color: colors.accent, border: '1px solid ' + colors.accent, padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── PER PROJECT STATISTICS ── */}
        <div style={{ backgroundColor: colors.card, borderRadius: '12px', padding: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          {sectionTitle('Per Project Statistics', 'Click on a project to see its detailed statistics')}

          {/* Project Selector */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {myOwnedProjects.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedProject(selectedProject?.id === p.id ? null : p)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: selectedProject?.id === p.id ? 'bold' : 'normal',
                  backgroundColor: selectedProject?.id === p.id ? colors.primary : colors.background,
                  color: selectedProject?.id === p.id ? 'white' : colors.secondaryText,
                  transition: 'all 0.2s',
                }}
              >
                {p.title}
              </button>
            ))}
          </div>

          {!displayProject ? (
            <p style={{ color: colors.secondaryText, textAlign: 'center', fontSize: '14px' }}>
              Select a project above to see its statistics
            </p>
          ) : (() => {
            const stats = projectTaskStats(displayProject)
            const projectLangs = displayProject.programmingLanguages
            const acceptedCollabs = displayProject.collaborators.filter(c => c.status === 'accepted')
            const pendingCollabs = displayProject.collaborators.filter(c => c.status === 'no reply')
            const rejectedCollabs = displayProject.collaborators.filter(c => c.status === 'rejected')

            return (
              <div style={{ backgroundColor: colors.background, borderRadius: '12px', padding: '20px' }}>

                {/* Project Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                  <h3 style={{ color: colors.primary, margin: 0, fontSize: '16px' }}>{displayProject.title}</h3>
                  <span style={{ backgroundColor: displayProject.visibility === 'public' ? '#E8F5E9' : '#FFF3E0', color: displayProject.visibility === 'public' ? '#2C7A4B' : '#E65100', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                    {displayProject.visibility === 'public' ? 'Public' : 'Private'}
                  </span>
                  {displayProject.rating > 0 && (
                    <span style={{ backgroundColor: colors.card, color: colors.accent, padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                      ⭐ {displayProject.rating}/5
                    </span>
                  )}
                  {displayProject.flagged && (
                    <span style={{ backgroundColor: '#FFEBEE', color: '#C62828', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                      🚩 Flagged
                    </span>
                  )}
                </div>

                {/* Task Stats */}
                <p style={{ color: colors.text, fontWeight: 'bold', fontSize: '13px', margin: '0 0 10px 0' }}>Tasks</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
                  {miniStat('Total', stats.total, colors.primary)}
                  {miniStat('Completed', stats.completed, '#2C7A4B')}
                  {miniStat('Pending', stats.pending, '#1565C0')}
                  {miniStat('Postponed', stats.postponed, '#E65100')}
                  {miniStat('Done', stats.rate + '%', colors.accent)}
                </div>

                {stats.total > 0 && (
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ backgroundColor: colors.card, borderRadius: '20px', height: '12px', overflow: 'hidden', display: 'flex' }}>
                      <div style={{ width: Math.round((stats.completed / stats.total) * 100) + '%', backgroundColor: '#2C7A4B', height: '100%' }} />
                      <div style={{ width: Math.round((stats.pending / stats.total) * 100) + '%', backgroundColor: '#1565C0', height: '100%' }} />
                      <div style={{ width: Math.round((stats.postponed / stats.total) * 100) + '%', backgroundColor: '#E65100', height: '100%' }} />
                    </div>
                  </div>
                )}

                {/* Languages */}
                {projectLangs.length > 0 && (
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ color: colors.text, fontWeight: 'bold', fontSize: '13px', margin: '0 0 10px 0' }}>Technologies Used</p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {projectLangs.map((lang, i) => (
                        <span key={lang} style={{ backgroundColor: barColors[i % barColors.length], color: 'white', padding: '4px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Collaborators */}
                <p style={{ color: colors.text, fontWeight: 'bold', fontSize: '13px', margin: '0 0 10px 0' }}>Collaborators</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
                  {miniStat('Accepted', acceptedCollabs.length, '#2C7A4B')}
                  {miniStat('No Reply', pendingCollabs.length, '#E65100')}
                  {miniStat('Rejected', rejectedCollabs.length, '#C62828')}
                </div>

                {acceptedCollabs.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {acceptedCollabs.map((c, i) => (
                      <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: colors.card, borderRadius: '8px', padding: '10px 15px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: barColors[i % barColors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px', fontWeight: 'bold' }}>
                          {c.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold', fontSize: '13px' }}>{c.name}</p>
                          <p style={{ color: colors.secondaryText, margin: 0, fontSize: '12px' }}>{c.role === 'instructor' ? 'Instructor' : 'Student'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            )
          })()}
        </div>

      </div>
    </div>
  )
}

export default StatisticsPage
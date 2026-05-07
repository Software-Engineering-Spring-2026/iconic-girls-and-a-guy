import { createContext, useContext, useState } from 'react'
import initialProjects from './data/projects'

const ProjectContext = createContext()

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState(() => {
    const stored = localStorage.getItem('guchub_projects')
    return stored ? JSON.parse(stored) : initialProjects
  })

 const addProject = (project) => {
    const newProject = {
      ...project,
      id: projects.length + 1,
      createdAt: new Date().toISOString().split('T')[0],
      rating: 0,
      collaborators: [],
      tasks: [],
      comments: [],
      flagged: false,
      thesis: [],
      showOnPortfolio: false,
    }
    const updated = [...projects, newProject]
    setProjects(updated)
    localStorage.setItem('guchub_projects', JSON.stringify(updated))
    return newProject
  }

  const updateProject = (id, updatedData) => {
    const updated = projects.map(p => p.id === id ? { ...p, ...updatedData } : p)
    setProjects(updated)
    localStorage.setItem('guchub_projects', JSON.stringify(updated))
  }

  const deleteProject = (id) => {
    const updated = projects.filter(p => p.id !== id)
    setProjects(updated)
    localStorage.setItem('guchub_projects', JSON.stringify(updated))
  }

  const getProjectById = (id) => {
    return projects.find(p => p.id === parseInt(id))
  }

  const addTask = (projectId, task) => {
    const project = getProjectById(projectId)
    if (!project) return
    const newTask = {
      ...task,
      id: project.tasks.length + 1,
    }
    const updatedTasks = [...project.tasks, newTask]
    updateProject(projectId, { tasks: updatedTasks })
  }

  const updateTask = (projectId, taskId, updatedTask) => {
    const project = getProjectById(projectId)
    if (!project) return
    const updatedTasks = project.tasks.map(t => t.id === taskId ? { ...t, ...updatedTask } : t)
    updateProject(projectId, { tasks: updatedTasks })
  }

  const deleteTask = (projectId, taskId) => {
    const project = getProjectById(projectId)
    if (!project) return
    const updatedTasks = project.tasks.filter(t => t.id !== taskId)
    updateProject(projectId, { tasks: updatedTasks })
  }

  const addCollaborator = (projectId, collaborator) => {
    const project = getProjectById(projectId)
    if (!project) return
    const updated = [...project.collaborators, collaborator]
    updateProject(projectId, { collaborators: updated })
  }

  const removeCollaborator = (projectId, collaboratorId) => {
    const project = getProjectById(projectId)
    if (!project) return
    const updated = project.collaborators.filter(c => c.id !== collaboratorId)
    updateProject(projectId, { collaborators: updated })
  }

  return (
    <ProjectContext.Provider value={{
      projects,
      addProject,
      updateProject,
      deleteProject,
      getProjectById,
      addTask,
      updateTask,
      deleteTask,
      addCollaborator,
      removeCollaborator,
    }}>
      {children}
    </ProjectContext.Provider>
  )
}

export function useProjects() {
  return useContext(ProjectContext)
}
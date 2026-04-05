import { useState, useEffect } from 'react'
import './Projects.css'

function Projects({ selectedCard, onClose, darkMode }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (selectedCard) {
      setIsVisible(true)
    }
  }, [selectedCard])

  if (!selectedCard) return null

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  return (
    <div 
      className={`projects-modal ${isVisible ? 'visible' : ''} ${darkMode ? 'dark' : ''}`}
      onClick={handleClose}
    >
      <div 
        className="projects-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={handleClose}>×</button>
        <div className="projects-header">
          <div className="project-icon">{selectedCard.icon}</div>
          <h2 className="projects-title">{selectedCard.title} Projects</h2>
          <p className="projects-subtitle">{selectedCard.description}</p>
        </div>
        <div className="projects-list">
          {selectedCard.projects.map((project, index) => (
            <div 
              key={index} 
              className={`project-item ${darkMode ? 'dark' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-info">
                <h3 className="project-item-title">{project.title}</h3>
                <p className="project-item-description">{project.description}</p>
              </div>
              <div className="project-links">
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link live"
                >
                  🌐 Live Demo
                </a>
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link github"
                >
                  💻 GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects


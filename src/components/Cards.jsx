import { useState } from 'react'
import './Cards.css'

function Cards({ darkMode, onCardClick }) {
  const cards = [
    {
      id: 'react',
      title: 'React.js',
      description: 'Modern web applications with React and the MERN stack',
      icon: '⚛️',
      color: '#61dafb',
      projects: [
        {
          title: 'E-Commerce Platform',
          description: 'Full-stack e-commerce solution with payment integration and admin dashboard',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        },
        {
          title: 'Task Management Dashboard',
          description: 'Collaborative task management with real-time updates and notifications',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        },
        {
          title: 'Social Media App',
          description: 'Social networking platform with posts, comments, and user profiles',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        }
      ]
    },
    {
      id: 'flutter',
      title: 'Flutter',
      description: 'Cross-platform mobile applications for iOS and Android',
      icon: '📱',
      color: '#02569b',
      projects: [
        {
          title: 'Mobile Banking App',
          description: 'Secure mobile banking application with biometric authentication',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        },
        {
          title: 'Fitness Tracker App',
          description: 'Cross-platform fitness tracking with social features and analytics',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        },
        {
          title: 'Food Delivery App',
          description: 'Food ordering and delivery app with real-time tracking',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        }
      ]
    },
    {
      id: 'php',
      title: 'PHP & SQL',
      description: 'Robust server-side solutions with PHP and MySQL',
      icon: '🐘',
      color: '#777bb4',
      projects: [
        {
          title: 'Hospital Management System',
          description: 'Complete hospital management system with patient records and scheduling',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        },
        {
          title: 'Restaurant Ordering System',
          description: 'Online ordering system with admin panel and inventory management',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        },
        {
          title: 'School Management Portal',
          description: 'Comprehensive school management system with student and staff modules',
          liveUrl: 'https://example.com',
          githubUrl: 'https://github.com/example'
        }
      ]
    }
  ]

  return (
    <section id="projects" className={`cards-section ${darkMode ? 'dark' : ''}`}>
      <div className="cards-container">
        <h2 className="section-title">Technologies</h2>
        <p className="section-subtitle">Click on a card to explore projects</p>
        <div className="cards-grid">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`card ${darkMode ? 'dark' : ''}`}
              onClick={() => onCardClick(card)}
              style={{ '--card-color': card.color }}
            >
              <div className="card-icon">{card.icon}</div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-description">{card.description}</p>
              <div className="card-footer">
                <span className="card-link">View Projects →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Cards


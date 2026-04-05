import { useEffect, useRef } from 'react'
import './Hero.css'

function Hero({ darkMode }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
      // Also observe the hero-text element specifically
      const heroText = heroRef.current.querySelector('.hero-text')
      if (heroText) {
        observer.observe(heroText)
      }
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current)
        const heroText = heroRef.current.querySelector('.hero-text')
        if (heroText) {
          observer.unobserve(heroText)
        }
      }
    }
  }, [])

  return (
    <section id="home" className={`hero-section ${darkMode ? 'dark' : ''}`} ref={heroRef}>
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-image">
            <div className="image-container">
              <div className="floating-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
              </div>
              <div className="hero-illustration">
                <div className="code-symbol">{'</>'}</div>
                <div className="tech-icons">
                  <span className="tech-icon">⚛️</span>
                  <span className="tech-icon">📱</span>
                  <span className="tech-icon">🐘</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-text animate">
            <h1 className="hero-title">
              <span className="greeting">Hello, I'm</span>
              <span className="name">Full-Stack Developer</span>
              <span className="role">React • Flutter • PHP Specialist</span>
            </h1>
            <p className="hero-subtitle">
              Building modern, scalable applications with cutting-edge technologies.
              Transforming ideas into digital experiences.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Work
              </a>
              <a href="#contact" className="btn btn-secondary">
                Get In Touch
              </a>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <div className="arrow">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero


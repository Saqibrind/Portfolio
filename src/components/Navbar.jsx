import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar({ darkMode, toggleDarkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    setIsMenuOpen(false)
    
    // Small delay to ensure menu closes smoothly
    setTimeout(() => {
      const element = document.getElementById(targetId)
      if (element) {
        const offset = 80 // Account for fixed navbar height
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementPosition - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      } else {
        // Fallback: try scrolling to hash
        window.location.hash = targetId
      }
    }, 100)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${darkMode ? 'dark' : ''}`}>
      <div className="nav-container">
        <div className="logo" onClick={(e) => handleNavClick(e, 'home')}>
          Portfolio
        </div>
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
          <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a></li>
          <li className="dropdown">
            <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>
              Projects
              <span className="dropdown-arrow">▼</span>
            </a>
            <ul className="dropdown-menu">
              <li><a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>React</a></li>
              <li><a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>Flutter</a></li>
              <li><a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>PHP</a></li>
            </ul>
          </li>
          <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a></li>
          <li>
            <button className="theme-toggle" onClick={toggleDarkMode}>
              {darkMode ? '☀️' : '🌙'}
            </button>
          </li>
        </ul>
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar


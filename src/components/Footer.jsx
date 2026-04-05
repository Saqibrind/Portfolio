import './Footer.css'

function Footer({ darkMode }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={`footer ${darkMode ? 'dark' : ''}`}>
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Portfolio</h3>
            <p className="footer-text">
              Building innovative solutions with modern technologies.
              Transforming ideas into digital experiences.
            </p>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Technologies</h4>
            <ul className="footer-links">
              <li>React.js</li>
              <li>Flutter</li>
              <li>PHP & SQL</li>
              <li>MERN Stack</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Connect</h4>
            <div className="social-links">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
              >
                <span className="social-icon">💻</span>
                GitHub
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
              >
                <span className="social-icon">💼</span>
                LinkedIn
              </a>
              <a 
                href="mailto:your.email@example.com"
                className="social-link"
              >
                <span className="social-icon">📧</span>
                Email
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Portfolio. All rights reserved.</p>
          <p className="footer-location">Made with ❤️ in Canada</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer


import { useState, useEffect } from 'react'
import Home from './components/Home'
import ContactPage from './components/ContactPage'
import Preloader from './components/Preloader'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [showPreloader, setShowPreloader] = useState(true)
  const [currentPage, setCurrentPage] = useState('home')

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('darkMode')
    if (savedTheme) {
      setDarkMode(savedTheme === 'true')
    }

    // Handle hash changes for navigation
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#contact') {
        setCurrentPage('contact')
      } else {
        setCurrentPage('home')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    handleHashChange() // Check initial hash

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    // Apply dark mode class to body
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
    localStorage.setItem('darkMode', darkMode.toString())
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handlePreloaderComplete = () => {
    setShowPreloader(false)
  }

  if (showPreloader) {
    return <Preloader onComplete={handlePreloaderComplete} />
  }

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      {currentPage === 'home' ? (
        <Home darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      ) : (
        <ContactPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      )}
    </div>
  )
}

export default App

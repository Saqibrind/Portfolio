import { useState } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import Cards from './Cards'
import Projects from './Projects'
import Footer from './Footer'

function Home({ darkMode, toggleDarkMode }) {
  const [selectedCard, setSelectedCard] = useState(null)

  const handleCardClick = (card) => {
    setSelectedCard(card)
  }

  const handleCloseProjects = () => {
    setSelectedCard(null)
  }

  return (
    <>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero darkMode={darkMode} />
      <About darkMode={darkMode} />
      <Cards darkMode={darkMode} onCardClick={handleCardClick} />
      <Footer darkMode={darkMode} />
      {selectedCard && (
        <Projects
          selectedCard={selectedCard}
          onClose={handleCloseProjects}
          darkMode={darkMode}
        />
      )}
    </>
  )
}

export default Home


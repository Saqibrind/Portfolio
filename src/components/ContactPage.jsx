import Navbar from './Navbar'
import Contact from './Contact'
import Footer from './Footer'

function ContactPage({ darkMode, toggleDarkMode }) {
  return (
    <>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Contact darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </>
  )
}

export default ContactPage


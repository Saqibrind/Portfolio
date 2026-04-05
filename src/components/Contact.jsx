import { useState, useEffect, useRef } from 'react'
import './Contact.css'

function Contact({ darkMode }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [focused, setFocused] = useState({})
  const contactRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate')
          }
        })
      },
      { threshold: 0.2 }
    )

    if (contactRef.current) {
      observer.observe(contactRef.current)
      const infoItems = contactRef.current.querySelectorAll('.info-item')
      const form = contactRef.current.querySelector('.contact-form')
      infoItems.forEach((el) => observer.observe(el))
      if (form) observer.observe(form)
    }

    return () => {
      if (contactRef.current) {
        observer.unobserve(contactRef.current)
        const infoItems = contactRef.current.querySelectorAll('.info-item')
        const form = contactRef.current.querySelector('.contact-form')
        infoItems.forEach((el) => observer.unobserve(el))
        if (form) observer.unobserve(form)
      }
    }
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFocus = (field) => {
    setFocused({ ...focused, [field]: true })
  }

  const handleBlur = (field) => {
    if (!formData[field]) {
      setFocused({ ...focused, [field]: false })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
    setFocused({})
  }

  return (
    <section id="contact" className={`contact-section ${darkMode ? 'dark' : ''}`} ref={contactRef}>
      <div className="contact-container">
        <h2 className="section-title animate">Get In Touch</h2>
        <p className="section-subtitle animate">Have a project in mind? Let's work together!</p>
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div>
                <h3>Email</h3>
                <p>your.email@example.com</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">💼</div>
              <div>
                <h3>LinkedIn</h3>
                <p>linkedin.com/in/yourprofile</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">💻</div>
              <div>
                <h3>GitHub</h3>
                <p>github.com/yourusername</p>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => handleFocus('name')}
                onBlur={() => handleBlur('name')}
                className={focused.name || formData.name ? 'focused' : ''}
                required
              />
              <label htmlFor="name">Name</label>
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => handleFocus('email')}
                onBlur={() => handleBlur('email')}
                className={focused.email || formData.email ? 'focused' : ''}
                required
              />
              <label htmlFor="email">Email</label>
            </div>
            <div className="form-group">
              <textarea
                name="message"
                id="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => handleFocus('message')}
                onBlur={() => handleBlur('message')}
                className={focused.message || formData.message ? 'focused' : ''}
                rows="5"
                required
              ></textarea>
              <label htmlFor="message">Message</label>
            </div>
            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact


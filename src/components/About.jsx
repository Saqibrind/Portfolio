import { useEffect, useRef } from 'react'
import './About.css'

function About({ darkMode }) {
  const aboutRef = useRef(null)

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

    if (aboutRef.current) {
      const elements = aboutRef.current.querySelectorAll('.about-item, .skill-item')
      elements.forEach((el) => observer.observe(el))
    }

    return () => {
      if (aboutRef.current) {
        const elements = aboutRef.current.querySelectorAll('.about-item, .skill-item')
        elements.forEach((el) => observer.unobserve(el))
      }
    }
  }, [])

  const skills = [
    { name: 'React.js', level: 90 },
    { name: 'Flutter', level: 85 },
    { name: 'PHP', level: 80 },
    { name: 'Node.js', level: 85 },
    { name: 'MongoDB', level: 75 },
    { name: 'MySQL', level: 80 }
  ]

  return (
    <section id="about" className={`about-section ${darkMode ? 'dark' : ''}`} ref={aboutRef}>
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-item">
            <h3>Who I Am</h3>
            <p>
              I'm a passionate full-stack developer with expertise in React.js, Flutter, and PHP.
              I love creating innovative solutions that solve real-world problems and deliver
              exceptional user experiences. With a strong foundation in both frontend and backend
              development, I bring ideas to life through clean, efficient code.
            </p>
          </div>
          <div className="about-item">
            <h3>What I Do</h3>
            <p>
              I specialize in building modern web applications using React.js and the MERN stack,
              developing cross-platform mobile apps with Flutter, and creating robust server-side
              solutions with PHP and SQL. I'm committed to writing maintainable code and following
              best practices in software development.
            </p>
          </div>
        </div>
        <div className="skills-section">
          <h3 className="skills-title">Technical Skills</h3>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About


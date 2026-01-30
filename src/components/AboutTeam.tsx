import './AboutTeam.css'

const AboutTeam = () => {
  const specializations = [
    'Backend & Frontend Development',
    'DevOps & Cloud Infrastructure',
    'AI & Machine Learning Solutions',
    'Enterprise Software Development',
    'API Integration & Automation'
  ]

  return (
    <section id="about" className="section about-team">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Our Team</h2>
          <p className="section-subtitle">
            We are an established team of skilled developers based in Asia, specializing in 
            cutting-edge technology solutions for clients worldwide.
          </p>
        </div>

        <div className="about-content">
          <div className="about-visual">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" 
              alt="Team collaboration" 
              className="team-image"
            />
          </div>
          <div className="about-text">
            <p>
              As our client base continues to expand across North America, we need reliable 
              U.S.-based partners to help us maintain seamless operations and deliver exceptional 
              service. This creates a unique opportunity for American homeowners and remote workers 
              to earn substantial passive income while supporting our growing international team.
            </p>
            <p>
              Our partnership model is built on trust, transparency, and mutual success. We've 
              designed this opportunity specifically for individuals who want to generate consistent 
              income without the demands of traditional employment or the technical complexity of 
              development work.
            </p>
          </div>
        </div>

        <div className="specializations">
          <h3 className="spec-title">Our Specializations</h3>
          <div className="spec-grid">
            {specializations.map((spec, index) => (
              <div key={index} className="spec-card">
                <div className="spec-icon">⚡</div>
                <div className="spec-text">{spec}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutTeam


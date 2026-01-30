import './Hero.css'

const Hero = () => {
  const scrollToApply = () => {
    const element = document.getElementById('apply')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-pattern"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">Passive Income Opportunity</div>
          <h1 className="hero-title">
            Earn $1,000+ Monthly: Laptop Hosting Opportunity
          </h1>
          <p className="hero-subtitle">
            Turn your stable internet connection into a reliable income stream. 
            Host a laptop for our development team and earn passive income from the comfort of your home.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToApply}>
              Start Work Now
            </button>
            <button className="btn btn-outline" onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Learn More
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">$1,000+</div>
              <div className="stat-label">Monthly Income</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Passive Earning</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">$8,000+</div>
              <div className="stat-label">Max Potential</div>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80" 
            alt="Laptop on desk" 
            className="hero-laptop-image"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero


import './WhyItMakesSense.css'

const WhyItMakesSense = () => {
  const benefits = [
    {
      title: 'True Passive Income',
      description: 'Unlike gig work that trades your time directly for money, laptop hosting generates income while you focus on other priorities. The laptop works 24/7, but you don\'t have to.'
    },
    {
      title: 'Ultimate Flexibility',
      description: 'No fixed hours, no daily check-ins, no micromanagement. As long as the laptop stays connected, you\'re fulfilling your primary responsibility. Perfect for busy professionals, parents, or anyone seeking supplemental income.'
    },
    {
      title: 'Scalable Earnings',
      description: 'Start with basic hosting and expand into additional income streams at your own pace. Your earning potential grows based on your chosen level of involvement, not arbitrary limits.'
    },
    {
      title: 'Legitimate Partnership',
      description: 'Work with an established development team that values long-term relationships. We succeed when you succeed, creating natural alignment and mutual respect.'
    }
  ]

  return (
    <section className="section why-it-makes-sense">
      <div className="container">
        <h2 className="section-title">Why This Opportunity Makes Sense</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">
                {index === 0 && '💵'}
                {index === 1 && '⏰'}
                {index === 2 && '📈'}
                {index === 3 && '🤝'}
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
        <div className="testimonial">
          <div className="testimonial-image">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80" 
              alt="Happy professional" 
              className="testimonial-avatar"
            />
          </div>
          <blockquote>
            "This arrangement has transformed my spare bedroom into a revenue-generating asset. The setup 
            was incredibly simple, and the monthly income has been consistent for over a year now. It's the 
            definition of passive income."
          </blockquote>
          <cite>— Current Laptop Hosting Partner, Texas</cite>
        </div>
      </div>
    </section>
  )
}

export default WhyItMakesSense


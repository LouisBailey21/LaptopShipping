import './IdealPartner.css'

const IdealPartner = () => {
  const essentialRequirements = [
    'Currently residing in the United States',
    'Stable, high-speed internet connection (50+ Mbps recommended)',
    'Secure home or office environment for laptop hosting',
    'Basic computer literacy and email communication skills',
    'Commitment to maintaining equipment uptime'
  ]

  const bonusQualifications = [
    'Previous client-facing or customer service experience',
    'Excellent written and verbal English communication',
    'Professional demeanor for video conferences',
    'Account management or business development background',
    'Existing freelance platform accounts'
  ]

  const personalityTraits = [
    'Reliable and responsible with commitments',
    'Detail-oriented with good follow-through',
    'Comfortable with technology and remote collaboration',
    'Strong professional ethics and integrity',
    'Self-motivated and proactive'
  ]

  return (
    <section className="section ideal-partner">
      <div className="container">
        <h2 className="section-title">Ideal Partner Profile</h2>
        <p className="section-subtitle">
          We're seeking reliable, trustworthy individuals across the United States who can provide 
          a stable hosting environment for our development team.
        </p>

        <div className="requirements-grid">
          <div className="requirement-card">
            <div className="requirement-icon">✅</div>
            <h3>Essential Requirements</h3>
            <ul className="requirement-list">
              {essentialRequirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>

          <div className="requirement-card">
            <div className="requirement-icon">⭐</div>
            <h3>Bonus Qualifications</h3>
            <ul className="requirement-list">
              {bonusQualifications.map((qual, index) => (
                <li key={index}>{qual}</li>
              ))}
            </ul>
          </div>

          <div className="requirement-card">
            <div className="requirement-icon">💎</div>
            <h3>Ideal Personality Traits</h3>
            <ul className="requirement-list">
              {personalityTraits.map((trait, index) => (
                <li key={index}>{trait}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="perfect-for">
          <p>
            <strong>Perfect For:</strong> Remote workers, homeowners, retirees, stay-at-home parents, 
            students, or anyone with reliable internet looking for flexible passive income. Previous 
            technical experience is <strong>NOT required</strong>—we provide all necessary training and support.
          </p>
        </div>
      </div>
    </section>
  )
}

export default IdealPartner


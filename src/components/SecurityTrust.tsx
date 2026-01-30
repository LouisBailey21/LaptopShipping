import './SecurityTrust.css'

const SecurityTrust = () => {
  const securityFeatures = [
    {
      title: 'Enterprise-Grade Security',
      description: 'All remote access connections use bank-level encryption and industry-standard security protocols. Your home network remains completely separate and protected from our work environment.'
    },
    {
      title: 'Transparent Operations',
      description: 'We maintain complete transparency about our development activities. You\'ll receive regular reports on laptop usage, project details, and income generated through your partnership.'
    },
    {
      title: 'Privacy Protection',
      description: 'We respect your privacy and will never access your personal files, networks, or data. The hosted laptop operates in an isolated environment with restricted access.'
    }
  ]

  const legitimacyPoints = [
    'Clear, documented agreements outlining all responsibilities and compensation',
    'Regular payment schedule with verifiable income tracking',
    'Established team with proven track record of successful projects',
    'No upfront fees or costs required from partners',
    'Open communication channels with direct access to team leadership',
    'References available from existing hosting partners upon request'
  ]

  return (
    <section className="section security-trust">
      <div className="container">
        <h2 className="section-title">Security & Trust: Our Commitment</h2>

        <div className="security-grid">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="security-card">
              <div className="security-icon">
                {index === 0 && '🔒'}
                {index === 1 && '👁️'}
                {index === 2 && '🛡️'}
              </div>
              <h3 className="security-title">{feature.title}</h3>
              <p className="security-description">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="legitimacy-section">
          <div className="security-visual">
            <img 
              src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80" 
              alt="Security and trust" 
              className="security-image"
            />
          </div>
          <h3>What Makes This Legitimate?</h3>
          <p className="legitimacy-intro">
            We understand that remote opportunities can sometimes raise concerns. Here's what sets us 
            apart as a trustworthy partnership:
          </p>
          <ul className="legitimacy-list">
            {legitimacyPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
          <p className="legitimacy-note">
            Our business model is built on long-term partnerships, not short-term transactions. Your 
            success directly contributes to our success, creating aligned incentives for a mutually 
            beneficial relationship.
          </p>
        </div>
      </div>
    </section>
  )
}

export default SecurityTrust


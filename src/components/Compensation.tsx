import './Compensation.css'

const Compensation = () => {
  const tiers = [
    {
      title: 'Laptop Hosting Base',
      percentage: '10%',
      description: 'Earn 10% of all income generated through the laptop you host—your guaranteed baseline passive income'
    },
    {
      title: 'Account Hosting Bonus',
      percentage: '+20%',
      description: 'Additional 20% when you provide your freelance platform account or connect us with a trusted account'
    },
    {
      title: 'Client Interview Bonus',
      percentage: '+20%',
      description: 'Extra 20% for representing our team in client discovery calls and project interviews'
    },
    {
      title: 'Account Management Bonus',
      percentage: '+20%',
      description: 'Another 20% for handling ongoing client communication and relationship management tasks'
    }
  ]

  const scenarios = [
    {
      title: 'Conservative Scenario',
      range: '$1,000 - $2,000/month',
      description: 'Laptop hosting only, basic project volume'
    },
    {
      title: 'Moderate Scenario',
      range: '$3,000 - $5,000/month',
      description: 'Hosting plus account provision or client interaction'
    },
    {
      title: 'Optimized Scenario',
      range: '$6,000 - $8,000+/month',
      description: 'Full participation in all income opportunities'
    }
  ]

  return (
    <section id="compensation" className="section compensation">
      <div className="container">
        <h2 className="section-title">Detailed Compensation Breakdown</h2>
        <p className="section-subtitle">
          We believe in transparent, performance-based compensation that rewards your level of involvement.
        </p>

        <div className="tiers-grid">
          {tiers.map((tier, index) => (
            <div key={index} className="tier-card">
              <div className="tier-header">
                <div className="tier-percentage">{tier.percentage}</div>
                <div className="tier-icon">
                  {index === 0 && '💻'}
                  {index === 1 && '🔑'}
                  {index === 2 && '🎤'}
                  {index === 3 && '🤝'}
                </div>
              </div>
              <h3 className="tier-title">{tier.title}</h3>
              <p className="tier-description">{tier.description}</p>
            </div>
          ))}
        </div>

        <div className="example-calculation">
          <div className="calculation-image">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" 
              alt="Income chart" 
              className="income-chart-image"
            />
          </div>
          <h3>Income Calculation Example</h3>
          <p className="example-intro">
            If our team generates <strong>$10,000</strong> in monthly project revenue through your hosted laptop:
          </p>
          <div className="calculation-steps">
            <div className="calc-step">
              <span className="calc-label">Laptop Hosting Only:</span>
              <span className="calc-amount">$1,000 (10%)</span>
            </div>
            <div className="calc-step">
              <span className="calc-label">+ Account Hosting:</span>
              <span className="calc-amount">$3,000 (30% total)</span>
            </div>
            <div className="calc-step">
              <span className="calc-label">+ Client Interviews:</span>
              <span className="calc-amount">$5,000 (50% total)</span>
            </div>
            <div className="calc-step highlight">
              <span className="calc-label">All Tasks Combined:</span>
              <span className="calc-amount">Up to $5,000+ monthly</span>
            </div>
          </div>
          <p className="example-note">
            As project volume increases, so does your income potential—with top partners earning $8,000 or 
            more in high-volume months.
          </p>
        </div>

        <div className="scenarios-grid">
          {scenarios.map((scenario, index) => (
            <div key={index} className="scenario-card">
              <h4 className="scenario-title">{scenario.title}</h4>
              <div className="scenario-range">{scenario.range}</div>
              <p className="scenario-description">{scenario.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Compensation


import './BonusTasks.css'

const BonusTasks = () => {
  const tasks = [
    {
      title: 'Client Interview Representation',
      description: 'Represent our team in video calls with potential clients. We\'ll provide you with talking points, technical information, and full support. Most interviews last 30-60 minutes.',
      earnings: '+20% of project income',
      details: [
        '30-60 minute video calls',
        '2-4 meetings per month typically',
        'All materials and guidance provided'
      ]
    },
    {
      title: 'Account Management Support',
      description: 'Assist with client communications, project updates, and relationship management. Typically requires 2-4 hours per week of email correspondence and occasional calls.',
      earnings: '+20% of project income',
      details: [
        'Monitor client communications',
        'Coordinate scheduling and updates',
        'Bridge time zone differences'
      ]
    },
    {
      title: 'Account Hosting Provider',
      description: 'Provide your freelance platform account (or a friend\'s account with their permission) for our team to operate under. This helps establish U.S. presence for clients.',
      earnings: '+20% of project income',
      details: [
        'Minimal ongoing effort',
        'We handle all technical work',
        'Additional 20% income share'
      ]
    }
  ]

  return (
    <section className="section bonus-tasks">
      <div className="container">
        <h2 className="section-title">Maximize Your Earnings with Optional Bonus Tasks</h2>
        <p className="section-subtitle">
          While laptop hosting alone provides solid passive income, you can significantly increase your 
          monthly earnings by taking on additional responsibilities.
        </p>

        <div className="tasks-grid">
          {tasks.map((task, index) => (
            <div key={index} className="task-card">
              <div className="task-icon">
                {index === 0 && '📞'}
                {index === 1 && '📧'}
                {index === 2 && '💼'}
              </div>
              <h3 className="task-title">{task.title}</h3>
              <p className="task-description">{task.description}</p>
              <div className="task-earnings">{task.earnings}</div>
              <ul className="task-details">
                {task.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-earnings">
          <h3>Maximum Earning Potential</h3>
          <p>
            By combining all optional tasks with laptop hosting, you can earn up to <strong>50% of all 
            project income</strong>—potentially reaching <strong>$8,000 or more per month</strong> depending 
            on project volume and client rates.
          </p>
        </div>
      </div>
    </section>
  )
}

export default BonusTasks


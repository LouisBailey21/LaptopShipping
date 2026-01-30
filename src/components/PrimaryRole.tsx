import './PrimaryRole.css'

const PrimaryRole = () => {
  const steps = [
    {
      number: '01',
      title: 'Receive the Laptop',
      description: 'We provide a fully configured laptop shipped directly to your address. No technical setup required on your part.'
    },
    {
      number: '02',
      title: 'Connect to Internet',
      description: 'Simply plug the laptop into your stable internet connection and power source in a secure location.'
    },
    {
      number: '03',
      title: 'Enable Remote Access',
      description: 'Our team remotely accesses the laptop to complete technical work. You don\'t touch the keyboard—we handle everything.'
    },
    {
      number: '04',
      title: 'Monitor & Maintain',
      description: 'Ensure the laptop remains connected and secure. We\'ll guide you through any occasional maintenance needs.'
    },
    {
      number: '05',
      title: 'Receive Monthly Payment',
      description: 'Get paid reliably every month for providing this essential infrastructure service.'
    }
  ]

  return (
    <section className="section primary-role">
      <div className="container">
        <h2 className="section-title">Your Primary Role: Simple Laptop Hosting</h2>
        <p className="section-subtitle">
          Your primary responsibility is refreshingly straightforward: host a laptop in your home or 
          office and ensure it maintains a stable internet connection. That's it.
        </p>

        <div className="role-image-container">
          <img 
            src="https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80" 
            alt="Laptop setup at home office" 
            className="role-setup-image"
          />
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-header">
                <div className="step-number">{step.number}</div>
                <div className="step-icon">
                  {index === 0 && '📦'}
                  {index === 1 && '🌐'}
                  {index === 2 && '🔐'}
                  {index === 3 && '✅'}
                  {index === 4 && '💰'}
                </div>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="role-explanation">
          <div className="explanation-icon">💡</div>
          <div className="explanation-content">
            <p>
              You won't be writing code, debugging applications, or managing projects. You won't need 
              technical expertise or programming knowledge. Our development team handles all the actual 
              work remotely—you're simply providing the physical infrastructure that makes their work possible.
            </p>
            <p>
              Think of this role as passive infrastructure management. The laptop runs quietly in the 
              background, requiring minimal attention from you. Most hosts simply place it in a home office, 
              spare room, or quiet corner where it can remain connected and undisturbed. Beyond the initial 
              setup (which we guide you through step-by-step), your ongoing involvement typically requires 
              just a few minutes per week to verify everything remains connected and operational.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PrimaryRole


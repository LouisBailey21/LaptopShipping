import './ApplicationForm.css'

const ApplicationForm = () => {
  return (
    <section id="apply" className="section application-form">
      <div className="container">
        <h2 className="section-title">Ready to Start Your Passive Income Journey?</h2>
        <p className="section-subtitle">
          Take the First Step Today. Join our laptop hosting partner network and start earning.
        </p>

        <div className="form-container">
          <div className="application-form-content">
            <div className="contact-info-box">
              <h3>Contact Information</h3>
              <p className="contact-email">
                <strong>Email:</strong>{' '}
                <a href="mailto:jose.santos31525@gmail.com" className="email-link">
                jose.santos31525@gmail.com
                </a>
              </p>
              <p className="contact-subject">
                <strong>Subject Line:</strong> "Laptop Hosting Partner Inquiry"
              </p>
              <p className="contact-instruction">
                Please email us with the above subject line and include the following information:
              </p>
              <div className="required-info">
                <ul>
                  <li>Full Name</li>
                  <li>Sex (M or F)</li>
                  <li>Age</li>
                  <li>Original Nationality (Country)</li>
                  <li>Address where you live (State, Country)</li>
                  <li>What you can do (Laptop hosting, Account Renting, Handling a call)</li>
                  <li>English Level (A1-C2)</li>
                  <li>WhatsApp Number</li>
                  <li>Discord Username (if applicable)</li>
                  <li>Telegram (TG) Username (if applicable)</li>
                  <li>Best communication and time for us</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="application-info">
            <h3>Application Process</h3>
            <ol>
              <li>Email us at <strong>jose.santos31525@gmail.com</strong> with subject line "Laptop Hosting Partner Inquiry"</li>
              <li>We'll respond within 24-48 hours to schedule a brief introductory call</li>
              <li>After mutual agreement, we'll send setup instructions and partnership documentation</li>
              <li>Complete laptop setup (with our support) and begin earning within days</li>
            </ol>

            <div className="earnings-highlight">
              <div className="earning-item">
                <div className="earning-amount">$1000</div>
                <div className="earning-label">Minimum Monthly<br />Base laptop hosting income</div>
              </div>
              <div className="earning-item">
                <div className="earning-amount">$8000</div>
                <div className="earning-label">Maximum Potential<br />With all bonus tasks</div>
              </div>
              <div className="earning-item">
                <div className="earning-amount">24/7</div>
                <div className="earning-label">Passive Earning<br />Income while you sleep</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ApplicationForm


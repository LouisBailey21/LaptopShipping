import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Contact Us Today</h3>
            <p>Have questions before applying? We're happy to provide additional information and discuss how this opportunity might fit your specific situation.</p>
            <div className="contact-info">
              <p><strong>Email:</strong> <a href="mailto:jose.santos31525@gmail.com">jose.santos31525@gmail.com</a></p>
              <p><strong>Subject Line:</strong> "Laptop Hosting Partner Inquiry"</p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Laptop Hosting Opportunity. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer


import './Partners.css'

const Partners = () => {
  const partners = [
    {
      id: 1,
      name: "Michael Chen",
      title: "Tech Consultant - Indianapolis, Indiana",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      testimonial: "I've been hosting laptops for 6 months now and it's been incredible. Started with just one device and now managing three. The team is professional and payments are always on time. This truly is passive income - my laptops work while I sleep!",
      whatsapp: "+1 765 338 9864"
    },
    {
      id: 2,
      name: "Sofia Rodriguez",
      title: "Digital Marketer - Dallas, Texas",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      testimonial: "What impressed me most is the transparency and support. From day one, everything was clearly explained. I'm earning $900-1200 monthly with minimal effort. The account renting bonuses are fantastic too. Highly recommend this opportunity!",
      whatsapp: "+1 903 619 1906"
    },
    {
      id: 3,
      name: "James Wilson",
      title: "Remote Developer - Austin, Texas",
      avatar: "https://randomuser.me/api/portraits/men/52.jpg",
      testimonial: "As a developer, I was skeptical at first, but the technical setup impressed me. Everything is secure and professional. I'm now earning $3000+ monthly just by keeping my spare laptop running. It's the perfect side income for anyone with reliable internet.",
      whatsapp: "+1 325 313 0928"
    }
  ]

  return (
    <section id="partners" className="section partners">
      <div className="container">
        <h2 className="section-title">Success Stories from Our Partners</h2>
        <p className="section-subtitle">
          Real people, real results. Hear from our successful partners around the world.
        </p>

        <div className="partners-grid">
          {partners.map((partner) => (
            <div key={partner.id} className="partner-card">
              <div className="partner-header">
                <div className="partner-avatar-wrapper">
                  <img src={partner.avatar} alt={partner.name} className="partner-avatar" />
                  <div className="avatar-mask"></div>
                </div>
                <div className="partner-info">
                  <h3 className="partner-name">{partner.name}</h3>
                  <p className="partner-title">{partner.title}</p>
                </div>
              </div>
              
              <div className="partner-testimonial">
                <div className="quote-icon">"</div>
                <p>{partner.testimonial}</p>
              </div>

              <div className="partner-contact">
                <a 
                  href={`https://wa.me/${partner.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-btn"
                >
                  <span className="whatsapp-icon">💬</span>
                  <span className="whatsapp-text">
                    <span className="whatsapp-label">Contact on WhatsApp</span>
                    <span className="whatsapp-number">{partner.whatsapp}</span>
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Partners

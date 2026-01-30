import { useState } from 'react'
import './FAQ.css'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'How much does the laptop cost me?',
      answer: 'Nothing! We provide the laptop or reimburse you for purchasing one according to our specifications. You incur no upfront costs to participate in this opportunity.'
    },
    {
      question: 'What about electricity costs?',
      answer: 'A laptop running 24/7 typically costs $5-10 per month in electricity—minimal compared to your earning potential of $1,000+. Many partners consider this negligible overhead.'
    },
    {
      question: 'How quickly can I start earning?',
      answer: 'After initial setup and verification (typically 3-5 business days), you begin earning immediately as our team starts working through your hosted laptop.'
    },
    {
      question: 'What if my internet goes down?',
      answer: 'Brief outages are normal and expected. We only require reasonable uptime—typically 95% or better. Extended outages should be communicated promptly so we can make alternative arrangements.'
    },
    {
      question: 'Is this legal and compliant?',
      answer: 'Absolutely. This is a legitimate business partnership arrangement. We handle all necessary compliance, taxes, and legal requirements. You\'ll receive proper documentation for tax reporting purposes.'
    },
    {
      question: 'Can I host multiple laptops?',
      answer: 'Yes! Successful partners often expand to hosting 2-3 laptops, multiplying their passive income potential. We\'ll discuss expansion opportunities after your first 90 days.'
    },
    {
      question: 'What about liability?',
      answer: 'We maintain comprehensive insurance and assume all liability for the work performed through your hosted laptop. You\'re simply providing infrastructure.'
    },
    {
      question: 'Can I stop anytime?',
      answer: 'Yes. While we hope for long-term partnerships, you can exit with 30 days notice. We\'ll arrange laptop return and settle any outstanding payments.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section faq">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ


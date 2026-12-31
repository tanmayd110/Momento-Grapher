import { useState } from 'react'
import './ContactUs.css'
import axios from 'axios'
import { BACKEND_BASE_URL } from '../.env'
function ContactUs() {
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    eventDate: ''
  })

   const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async(event) => {
    event.preventDefault()
    setSubmissionMessage('')
    setIsSubmitting(true)

    try {
      const response = await axios.post(
        `${BACKEND_BASE_URL}/api/contact`,
        formData
      );

      setSubmissionMessage(response.data.message);

      setFormData({
        name: "",
        email: "",
        mobile: "",
        eventDate: ""
      });
    } catch {
      setSubmissionMessage("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false)
    }

  }

  return (
    <div className="contact-page">
      <div className="contact-panel">
        <div className="contact-intro">
          <p className="contact-eyebrow">Get in touch</p>
          <h1 id="contact-title">Let&apos;s make it unforgettable.</h1>
          <p>
            Tell us a little about your celebration. We&apos;d love to hear what you&apos;re
            planning.
          </p>
          <div className="contact-social-links" aria-label="Connect with us">
            <a
              className="contact-social-button contact-social-button--instagram"
              href="https://www.instagram.com/the.momentographer/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="contact-social-icon-dot" cx="17.5" cy="6.5" r="0.75" />
              </svg>
              Instagram
            </a>
            <a
              className="contact-social-button contact-social-button--whatsapp"
              href="https://wa.me/919158273800"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9A8.4 8.4 0 1 1 20.5 11.7Z" />
                <path d="M8.5 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.8 1.8c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.3 1.8 1.8.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.2.6-1.9.4-.7-.1-1.6-.5-2.8-1.3-1.5-1-2.5-2.4-2.8-3.3-.3-.9-.1-1.7.3-2.3Z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="contact-name">Full name</label>
            <input
              autoComplete="name"
              id="contact-name"
              name="name"
              placeholder="Your full name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              autoComplete="email"
              id="contact-email"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-mobile">Mobile number</label>
            <input
              autoComplete="tel"
              id="contact-mobile"
              name="mobile"
              placeholder="+91 98765 43210"
              required
              value={formData.mobile}
              onChange={handleChange}
            />
            
          </div>

          <div className="contact-field">
            <label htmlFor="contact-event-date">Event date</label>
            <input
              id="contact-event-date"
              name="eventDate"
              required
              type="date"
              value={formData.eventDate}
              onChange={handleChange}
            />
          </div>

          <button className="contact-submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Sending...' : 'Submit enquiry'}
          </button>
          <p className="contact-delivery-note">
            Your enquiry will be emailed to our team when the contact server is running and configured.
          </p>
          {submissionMessage && (
            <p className="contact-status" role="status">
              {submissionMessage}
            </p>
          )}
        </form>
      </div>

      <footer className="contact-footer">
        <p>The Momento Grapher by Shreyas</p>
        <p>@Copyright reserved</p>
      </footer>
    </div>
  )
}

export default ContactUs

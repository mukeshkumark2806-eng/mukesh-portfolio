import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { siteInfo } from '../data/siteData'
import { Mail, Copy, Check, Send, MapPin, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteInfo.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 4000)
  }

  return (
    <section id="contact" className="section section--contact" data-reveal>
      <div className="contact-env" aria-hidden="true">
        <span className="contact-orb" />
        <span className="contact-ring" />
      </div>

      <div className="container">
        <SectionHeading
          index="09"
          eyebrow="Contact &amp; Connect"
          title="Let's Build Something Impactful."
          subtitle="Open for internships, project collaborations, AI engineering roles, or tech discussions."
        />

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3 className="contact-info-title">
              <Sparkles size={20} className="icon-sparkle" /> Get In Touch
            </h3>
            <p className="contact-info-text">
              Feel free to reach out via email or connect on LinkedIn and GitHub. Whether you have a project idea, an open position, or just want to chat about AI/ML!
            </p>

            <div className="contact-methods">
              <div className="contact-method-item" onClick={handleCopyEmail}>
                <div className="contact-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-method-detail">
                  <span className="method-label">Direct Email</span>
                  <strong className="method-value">{siteInfo.email}</strong>
                </div>
                <button
                  type="button"
                  className="btn-copy-toast"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check size={16} className="icon-check" /> : <Copy size={16} />}
                </button>
              </div>

              <div className="contact-method-item">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-method-detail">
                  <span className="method-label">Location</span>
                  <strong className="method-value">{siteInfo.location}</strong>
                </div>
              </div>
            </div>

            <div className="contact-socials-row">
              <a
                href={siteInfo.github}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline"
              >
                <GithubIcon size={16} /> GitHub
              </a>
              <a
                href={siteInfo.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline"
              >
                <LinkedinIcon size={16} /> LinkedIn
              </a>
            </div>

            {copied && (
              <div className="toast-notification">
                <Check size={14} /> Email copied to clipboard!
              </div>
            )}
          </div>

          <div className="contact-form-card">
            <h3 className="form-card-title">Send a Direct Message</h3>

            {formSubmitted ? (
              <div className="form-success-state">
                <div className="success-icon-box">
                  <Check size={28} />
                </div>
                <h4>Message Received!</h4>
                <p>Thank you for reaching out, {formData.name || 'friend'}. I will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="e.g. alex@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    required
                    rows="4"
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}